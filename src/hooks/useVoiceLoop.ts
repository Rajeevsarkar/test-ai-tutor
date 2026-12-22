import { useCallback, useEffect, useRef, useState } from 'react';
import { LANGUAGE_META } from '../data/mockTutorData';
import { LanguageLock, SpeechPacing } from '../types/tutor';

interface BrowserSpeechRecognitionAlternative {
  transcript: string;
  confidence: number;
}

interface BrowserSpeechRecognitionResult {
  isFinal: boolean;
  length: number;
  [index: number]: BrowserSpeechRecognitionAlternative;
}

interface BrowserSpeechRecognitionResultList {
  length: number;
  [index: number]: BrowserSpeechRecognitionResult;
}

interface BrowserSpeechRecognitionEvent extends Event {
  resultIndex: number;
  results: BrowserSpeechRecognitionResultList;
}

interface BrowserSpeechRecognitionErrorEvent extends Event {
  error: string;
  message?: string;
}

interface BrowserSpeechRecognition extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onstart: ((this: BrowserSpeechRecognition, ev: Event) => void) | null;
  onresult: ((this: BrowserSpeechRecognition, ev: BrowserSpeechRecognitionEvent) => void) | null;
  onerror: ((this: BrowserSpeechRecognition, ev: BrowserSpeechRecognitionErrorEvent) => void) | null;
  onend: ((this: BrowserSpeechRecognition, ev: Event) => void) | null;
}

type SpeechRecognitionConstructor = new () => BrowserSpeechRecognition;

declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  }
}

interface UseVoiceLoopOptions {
  language: LanguageLock;
  pacing: SpeechPacing;
  quietMode: boolean;
  onFinalTranscript?: (text: string) => void;
  onLiveTranscript?: (combined: string, interim: string) => void;
}

export interface UseVoiceLoopReturn {
  isSupported: boolean;
  isListening: boolean;
  isSpeaking: boolean;
  isPaused: boolean;
  interimTranscript: string;
  fallbackNotice: string | null;
  activeRecognitionLang: 'en-IN' | 'hi-IN';
  startListening: () => void;
  stopListening: () => void;
  speakText: (text: string, overrideLang?: LanguageLock) => void;
  stopSpeaking: () => void;
  togglePauseSpeaking: () => void;
  clearFallbackNotice: () => void;
}

export function useVoiceLoop({
  language,
  pacing,
  quietMode,
  onFinalTranscript,
  onLiveTranscript,
}: UseVoiceLoopOptions): UseVoiceLoopReturn {
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const finalBufferRef = useRef<string>('');
  const latestCallbacksRef = useRef({ onFinalTranscript, onLiveTranscript });

  const [isSupported, setIsSupported] = useState<boolean>(true);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [interimTranscript, setInterimTranscript] = useState<string>('');
  const [fallbackNotice, setFallbackNotice] = useState<string | null>(null);

  const activeRecognitionLang = LANGUAGE_META[language].bcp47;

  useEffect(() => {
    latestCallbacksRef.current = { onFinalTranscript, onLiveTranscript };
  }, [onFinalTranscript, onLiveTranscript]);

  useEffect(() => {
    const SpeechRec =
      typeof window !== 'undefined'
        ? window.SpeechRecognition || window.webkitSpeechRecognition
        : undefined;
    if (!SpeechRec) {
      setIsSupported(false);
      setFallbackNotice(
        'Browser SpeechRecognition is unavailable here — tap any sample CBSE/college doubt below to test the live blackboard & tutor flow.'
      );
    }
  }, []);

  const stopSpeaking = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setIsPaused(false);
  }, []);

  // Immediately mute spoken TTS if Quiet / Library Mode is switched ON
  useEffect(() => {
    if (quietMode) {
      stopSpeaking();
    }
  }, [quietMode, stopSpeaking]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors if already ended
      }
    }
    setIsListening(false);
    setInterimTranscript('');
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // Ignore abort cleanup error
        }
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const startListening = useCallback(() => {
    if (typeof window === 'undefined') return;
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRec) {
      setIsSupported(false);
      setFallbackNotice(
        'SpeechRecognition is not supported in this browser — use a sample doubt below or edit the transcript box directly.'
      );
      return;
    }

    // Stop any current tutor playback before listening so mic does not hear speaker
    stopSpeaking();

    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {
        // Ignore
      }
    }

    try {
      const recognition = new SpeechRec();
      recognition.lang = activeRecognitionLang;
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      finalBufferRef.current = '';

      recognition.onstart = () => {
        setIsListening(true);
        setFallbackNotice(null);
        setInterimTranscript('');
      };

      recognition.onresult = (event: BrowserSpeechRecognitionEvent) => {
        let interim = '';
        let newlyFinalized = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i];
          const text = result[0]?.transcript ?? '';
          if (result.isFinal) {
            newlyFinalized += text;
          } else {
            interim += text;
          }
        }

        if (newlyFinalized) {
          finalBufferRef.current = `${finalBufferRef.current} ${newlyFinalized}`.trim();
        }

        const combined = `${finalBufferRef.current} ${interim}`.trim();
        setInterimTranscript(interim);
        latestCallbacksRef.current.onLiveTranscript?.(combined, interim);
      };

      recognition.onerror = (event: BrowserSpeechRecognitionErrorEvent) => {
        setIsListening(false);
        setInterimTranscript('');
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setFallbackNotice(
            'Mic permission was blocked by the browser or preview frame. You can still type in the transcript box or click a sample student prompt below.'
          );
        } else if (event.error === 'no-speech') {
          setFallbackNotice(
            'No speech detected — tap the orb to try again, or pick a sample doubt below.'
          );
        } else if (event.error === 'audio-capture') {
          setFallbackNotice(
            'No microphone input detected — click any sample student prompt below to test the full voice tutor loop.'
          );
        } else if (event.error !== 'aborted') {
          setFallbackNotice(
            `Voice capture paused (${event.error}). Try a sample prompt below or edit the transcript directly.`
          );
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        setInterimTranscript('');
        const captured = finalBufferRef.current.trim();
        if (captured) {
          latestCallbacksRef.current.onFinalTranscript?.(captured);
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setIsListening(false);
      setFallbackNotice(
        'Could not start browser microphone capture — use the clickable sample doubts below to run the tutor.'
      );
    }
  }, [activeRecognitionLang, stopSpeaking]);

  const speakText = useCallback(
    (text: string, overrideLang?: LanguageLock) => {
      if (quietMode || typeof window === 'undefined' || !('speechSynthesis' in window)) {
        setIsSpeaking(false);
        setIsPaused(false);
        return;
      }

      const targetLang = LANGUAGE_META[overrideLang ?? language].bcp47;
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = targetLang;
      utterance.rate = pacing;
      utterance.pitch = 1;

      const voices = window.speechSynthesis.getVoices();
      const exactVoice = voices.find((v) =>
        v.lang.toLowerCase().replace('_', '-').startsWith(targetLang.toLowerCase())
      );
      const baseLangPrefix = targetLang.split('-')[0].toLowerCase();
      const fallbackVoice = voices.find((v) =>
        v.lang.toLowerCase().startsWith(baseLangPrefix)
      );
      if (exactVoice || fallbackVoice) {
        utterance.voice = exactVoice ?? fallbackVoice ?? null;
      }

      utterance.onstart = () => {
        setIsSpeaking(true);
        setIsPaused(false);
      };
      utterance.onend = () => {
        setIsSpeaking(false);
        setIsPaused(false);
      };
      utterance.onerror = () => {
        setIsSpeaking(false);
        setIsPaused(false);
      };

      window.speechSynthesis.speak(utterance);
    },
    [language, pacing, quietMode]
  );

  const togglePauseSpeaking = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (!isSpeaking) return;

    if (window.speechSynthesis.paused || isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
    } else {
      window.speechSynthesis.pause();
      setIsPaused(true);
    }
  }, [isPaused, isSpeaking]);

  const clearFallbackNotice = useCallback(() => {
    setFallbackNotice(null);
  }, []);

  return {
    isSupported,
    isListening,
    isSpeaking,
    isPaused,
    interimTranscript,
    fallbackNotice,
    activeRecognitionLang,
    startListening,
    stopListening,
    speakText,
    stopSpeaking,
    togglePauseSpeaking,
    clearFallbackNotice,
  };
}
