import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ChevronRight,
  Mic,
  MicOff,
  Pause,
  Pencil,
  Play,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  BLACKBOARD_TOPICS,
  LANGUAGE_META,
  SAMPLE_STUDENT_PROMPTS,
  generateMockTutorResponse,
} from '../../data/mockTutorData';
import { useVoiceLoop } from '../../hooks/useVoiceLoop';
import {
  LanguageLock,
  SpeechPacing,
  TutorModeId,
  VoiceOrbState,
} from '../../types/tutor';
import { LanguageLockBar } from '../LanguageLockBar';

interface VoiceTutorScreenProps {
  topicId: string;
  mode: TutorModeId;
  language: LanguageLock;
  pacing: SpeechPacing;
  quietMode: boolean;
  initialPrompt?: string;
  autoListen?: boolean;
  onChangeLanguage: (lang: LanguageLock) => void;
  onChangePacing: (pacing: SpeechPacing) => void;
  onToggleQuietMode: (next: boolean) => void;
  onChangeTopic: (topicId: string) => void;
  onBackHub: () => void;
  onEndSession: (summary: {
    topicId: string;
    durationMinutes: number;
    exchanges: number;
  }) => void;
}

const PACING_OPTIONS: SpeechPacing[] = [0.75, 1, 1.25];

export const VoiceTutorScreen: React.FC<VoiceTutorScreenProps> = ({
  topicId,
  mode,
  language,
  pacing,
  quietMode,
  initialPrompt,
  autoListen = false,
  onChangeLanguage,
  onChangePacing,
  onToggleQuietMode,
  onChangeTopic,
  onBackHub,
  onEndSession,
}) => {
  const topic = BLACKBOARD_TOPICS[topicId] ?? BLACKBOARD_TOPICS['linear-equations'];

  const [transcript, setTranscript] = useState<string>(
    initialPrompt ??
      'How did you get 14? Does the minus 5 become plus on the other side?'
  );
  const [tutorReply, setTutorReply] = useState<string>(
    language === 'hi'
      ? 'दोनों तरफ 5 जोड़ने पर बाईं ओर का -5 कट जाता है और 2x = 14 मिलता है। फिर 2 से भाग दें तो x = 7 आता है।'
      : language === 'hinglish'
      ? 'Dono sides par +5 add karne se -5 cancel ho jata hai aur 2x = 14 milta hai. Ab 2 se divide karo to x = 7.'
      : 'Adding 5 to both sides cancels -5 on the left, giving 2x = 14. Dividing by 2 gives x = 7.'
  );
  const [visibleSteps, setVisibleSteps] = useState<number>(2);
  const [isThinking, setIsThinking] = useState<boolean>(false);
  const [exchanges, setExchanges] = useState<number>(4);
  const [showSamples, setShowSamples] = useState<boolean>(false);

  const sessionStartRef = useRef<number>(Date.now());
  const handledInitialRef = useRef<boolean>(false);
  const thinkingTimerRef = useRef<number | null>(null);

  const runTutorTurn = useCallback(
    (studentUtterance: string, activeLang: LanguageLock, currentTopic: string) => {
      const cleaned = studentUtterance.trim();
      if (!cleaned) return;

      setIsThinking(true);
      setExchanges((prev) => prev + 1);

      if (thinkingTimerRef.current !== null) {
        window.clearTimeout(thinkingTimerRef.current);
      }

      thinkingTimerRef.current = window.setTimeout(() => {
        const response = generateMockTutorResponse(cleaned, activeLang, currentTopic);
        setIsThinking(false);
        setTutorReply(response.replyText);
        setVisibleSteps(response.revealStepCount);
        if (response.nextTopicId !== currentTopic) {
          onChangeTopic(response.nextTopicId);
        }
        voiceLoopRef.current?.speakText(response.replyText, activeLang);
      }, 420);
    },
    [onChangeTopic]
  );

  const voiceLoop = useVoiceLoop({
    language,
    pacing,
    quietMode,
    onLiveTranscript: (combined) => {
      setTranscript(combined);
    },
    onFinalTranscript: (finalText) => {
      setTranscript(finalText);
      runTutorTurn(finalText, language, topicId);
    },
  });

  const voiceLoopRef = useRef(voiceLoop);
  voiceLoopRef.current = voiceLoop;

  // Cleanup timer
  useEffect(() => {
    return () => {
      if (thinkingTimerRef.current !== null) {
        window.clearTimeout(thinkingTimerRef.current);
      }
    };
  }, []);

  // Handle initial prompt or autoListen on mount
  useEffect(() => {
    if (handledInitialRef.current) return;
    handledInitialRef.current = true;

    if (initialPrompt && initialPrompt.trim()) {
      setTranscript(initialPrompt);
      runTutorTurn(initialPrompt, language, topicId);
    } else if (autoListen) {
      voiceLoopRef.current.startListening();
    }
  }, [autoListen, initialPrompt, language, runTutorTurn, topicId]);

  const orbState: VoiceOrbState = voiceLoop.isListening
    ? 'listening'
    : isThinking
    ? 'thinking'
    : voiceLoop.isSpeaking
    ? 'speaking'
    : 'idle';

  const handleOrbPress = () => {
    if (voiceLoop.isListening) {
      voiceLoop.stopListening();
    } else if (voiceLoop.isSpeaking) {
      voiceLoop.stopSpeaking();
    } else {
      voiceLoop.startListening();
    }
  };

  const handleManualSubmit = () => {
    voiceLoop.stopListening();
    runTutorTurn(transcript, language, topicId);
  };

  const handleSamplePromptClick = (utterance: string, preferredLang: LanguageLock, nextTopicId: string) => {
    voiceLoop.stopListening();
    voiceLoop.clearFallbackNotice();
    if (preferredLang !== language) {
      onChangeLanguage(preferredLang);
    }
    setTranscript(utterance);
    onChangeTopic(nextTopicId);
    runTutorTurn(utterance, preferredLang, nextTopicId);
  };

  const handleEnd = () => {
    voiceLoop.stopListening();
    voiceLoop.stopSpeaking();
    const elapsedMin = Math.max(1, Math.round((Date.now() - sessionStartRef.current) / 60000));
    onEndSession({
      topicId,
      durationMinutes: elapsedMin < 2 ? 12 : elapsedMin,
      exchanges,
    });
  };

  const eqBars = [14, 24, 34, 20, 38, 28, 16];

  return (
    <div className="flex h-full flex-col bg-[#0b0c0e] text-[#f3f4f6]">
      {/* Compact Header with inline Language Lock */}
      <header className="flex shrink-0 items-center justify-between gap-2 border-b border-white/[0.06] px-2.5 py-2">
        <div className="flex min-w-0 items-center gap-1">
          <button
            type="button"
            onClick={() => {
              voiceLoop.stopListening();
              voiceLoop.stopSpeaking();
              onBackHub();
            }}
            aria-label="Back to 24×7 Tutor Hub"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#d1d5db] hover:bg-white/[0.06] hover:text-white"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="min-w-0">
            <h1 className="truncate text-sm font-semibold text-white">
              24×7 Tutor · {topic.shortTitle}
            </h1>
            <p className="truncate text-[11px] text-[#9ca3af] capitalize">
              {mode.replace('-', ' ')} · {LANGUAGE_META[language].bcp47}
            </p>
          </div>
        </div>
        <LanguageLockBar language={language} onChange={onChangeLanguage} compact />
      </header>

      {/* Scrollable Main Tutor Workspace */}
      <main className="phone-scroll flex-1 space-y-3 overflow-y-auto px-4 py-3">
        {/* 1. Glowing Animated Voice Orb */}
        <section className="flex flex-col items-center py-1">
          <div className="relative flex h-[112px] w-full items-center justify-center">
            {/* Left & Right Reactive Waveform Bars */}
            <div aria-hidden="true" className="mr-4 flex items-center gap-1">
              {eqBars.map((h, i) => (
                <span
                  key={`l-${i}`}
                  style={{
                    height: `${h}px`,
                    animationDelay: `${i * 90}ms`,
                  }}
                  className={`w-0.5 rounded-full transition-colors ${
                    orbState === 'listening'
                      ? 'animate-eq-wave bg-[#f5b942]'
                      : orbState === 'speaking'
                      ? 'animate-eq-wave bg-[#e2e8f0]'
                      : 'bg-white/20'
                  }`}
                />
              ))}
            </div>

            {/* Interactive Orb Core */}
            <button
              type="button"
              onClick={handleOrbPress}
              aria-label={
                orbState === 'listening'
                  ? 'Stop listening'
                  : orbState === 'speaking'
                  ? 'Interrupt tutor speech'
                  : 'Tap to start speaking'
              }
              className="group relative flex h-[86px] w-[86px] items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b942]"
            >
              {/* Concentric Ripple Rings */}
              {(orbState === 'listening' || orbState === 'speaking') && (
                <>
                  <span
                    aria-hidden="true"
                    className={`animate-orb-ring absolute inset-0 rounded-full border ${
                      orbState === 'listening'
                        ? 'border-[#f5b942]/70'
                        : 'border-white/50'
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    style={{ animationDelay: '0.6s' }}
                    className={`animate-orb-ring absolute inset-0 rounded-full border ${
                      orbState === 'listening'
                        ? 'border-[#f5b942]/45'
                        : 'border-white/30'
                    }`}
                  />
                </>
              )}

              {/* Outer Halo Glow */}
              <span
                aria-hidden="true"
                className={`absolute -inset-2 rounded-full blur-xl transition-opacity duration-300 ${
                  orbState === 'listening'
                    ? 'bg-[#f5b942]/35 opacity-100'
                    : orbState === 'speaking'
                    ? 'bg-sky-200/30 opacity-95'
                    : 'bg-white/15 opacity-70 group-hover:opacity-100'
                }`}
              />

              {/* Sphere Surface */}
              <span
                aria-hidden="true"
                className={`animate-orb-breathe relative flex h-[74px] w-[74px] items-center justify-center rounded-full border shadow-inner transition-all duration-200 ${
                  orbState === 'listening'
                    ? 'border-[#fde68a]/80 bg-gradient-to-br from-[#fef3c7] via-[#f5b942] to-[#9a6a12]'
                    : orbState === 'thinking'
                    ? 'border-[#f5b942]/60 bg-gradient-to-br from-[#e2e8f0] via-[#94a3b8] to-[#334155]'
                    : 'border-white/60 bg-gradient-to-br from-white via-[#d6dde8] to-[#5d687b]'
                }`}
              >
                <span className="h-4 w-4 rounded-full bg-white/55 blur-[4px]" />
              </span>
            </button>

            {/* Right Reactive Waveform Bars */}
            <div aria-hidden="true" className="ml-4 flex items-center gap-1">
              {[...eqBars].reverse().map((h, i) => (
                <span
                  key={`r-${i}`}
                  style={{
                    height: `${h}px`,
                    animationDelay: `${i * 110}ms`,
                  }}
                  className={`w-0.5 rounded-full transition-colors ${
                    orbState === 'listening'
                      ? 'animate-eq-wave bg-[#f5b942]'
                      : orbState === 'speaking'
                      ? 'animate-eq-wave bg-[#e2e8f0]'
                      : 'bg-white/20'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Explicit text state readout (accessible, never hue-only) */}
          <p className="mt-1 text-center text-xs font-medium text-[#cbd5e1]">
            {orbState === 'listening'
              ? LANGUAGE_META[language].listeningHint
              : orbState === 'thinking'
              ? 'Working out the steps...'
              : orbState === 'speaking'
              ? `Speaking (${pacing}×) · Tap orb to interrupt`
              : quietMode
              ? 'Quiet / Library Mode · Audio muted (tap orb to speak)'
              : 'Tap orb to ask a doubt by voice'}
          </p>
        </section>

        {/* 2. Math / Concept Blackboard */}
        <section
          aria-label="Interactive math and concept blackboard"
          className="rounded-2xl border border-white/12 bg-[#14171c] p-3"
        >
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#e5e7eb]">
              Blackboard: {topic.shortTitle}
            </span>
            <button
              type="button"
              onClick={() =>
                setVisibleSteps((prev) => (prev >= topic.steps.length ? 1 : prev + 1))
              }
              className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-medium text-[#f5b942] hover:bg-[#f5b942]/10"
            >
              <span>
                {visibleSteps >= topic.steps.length
                  ? 'Replay steps'
                  : `Next step (${visibleSteps}/${topic.steps.length})`}
              </span>
              <ChevronRight className="h-3 w-3" />
            </button>
          </div>

          {/* Inner Chalk Slate Surface */}
          <div className="relative rounded-xl border border-white/10 bg-[#101318] p-3.5 font-mono text-[12.5px] leading-relaxed text-[#f1f5f9]">
            <p className="italic text-[#fde68a]">{topic.equationPrompt}</p>
            <div className="mt-2.5 space-y-1.5">
              {topic.steps.slice(0, visibleSteps).map((step, idx) => (
                <p key={idx} className="text-[#e2e8f0]">
                  {step}
                </p>
              ))}
            </div>
            {visibleSteps >= topic.steps.length && (
              <p className="mt-2.5 border-t border-white/[0.08] pt-2 text-[11.5px] text-emerald-300">
                {topic.verification}
              </p>
            )}
            {/* Subtle chalk ledge accent */}
            <div className="mt-3 flex justify-end">
              <span aria-hidden="true" className="h-1 w-8 rounded-full bg-white/25" />
            </div>
          </div>

          {/* Live Tutor Explanation Readout (vital in Quiet / Library Mode) */}
          <div className="mt-2.5 flex items-start justify-between gap-2 rounded-xl bg-[#0b0c0e]/90 px-3 py-2">
            <p className="text-xs leading-relaxed text-[#cbd5e1]">{tutorReply}</p>
            {!quietMode && (
              <button
                type="button"
                onClick={() => voiceLoop.speakText(tutorReply, language)}
                aria-label="Replay spoken explanation"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#f5b942] hover:bg-[#f5b942]/12"
              >
                <Volume2 className="h-4 w-4" />
              </button>
            )}
          </div>
        </section>

        {/* 3. Live Editable Transcript Box */}
        <section aria-label="Live editable transcript" className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="live-transcript-box"
              className="flex items-center gap-1.5 text-xs font-medium text-[#cbd5e1]"
            >
              <span>Live Transcript (Tap to edit)</span>
              <Pencil className="h-3 w-3 text-[#9ca3af]" />
            </label>
            <button
              type="button"
              onClick={() => setShowSamples((prev) => !prev)}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-[#f5b942] hover:underline"
            >
              <Sparkles className="h-3 w-3" />
              <span>{showSamples ? 'Hide samples' : 'Sample doubts'}</span>
            </button>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#14171c] p-2.5 focus-within:border-[#f5b942]/55">
            <textarea
              id="live-transcript-box"
              rows={2}
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleManualSubmit();
                }
              }}
              placeholder="Speak or type your doubt here..."
              className="w-full resize-none bg-transparent text-xs leading-relaxed text-white placeholder-[#7d8594] focus:outline-none"
            />
            <div className="mt-1.5 flex items-center justify-between border-t border-white/[0.06] pt-1.5">
              <span className="text-[11px] text-[#7d8594]">
                {voiceLoop.interimTranscript
                  ? 'Capturing live speech...'
                  : 'Edit any misheard Hindi/accent word, then send'}
              </span>
              <button
                type="button"
                onClick={handleManualSubmit}
                className="inline-flex min-h-[30px] items-center gap-1 rounded-lg bg-[#f5b942] px-2.5 py-1 text-[11px] font-semibold text-[#0b0c0e] transition-colors hover:bg-[#f7c966]"
              >
                <Send className="h-3 w-3" />
                <span>Ask Tutor</span>
              </button>
            </div>
          </div>
        </section>

        {/* Non-blocking SpeechRecognition Fallback + Clickable Sample Student Prompts */}
        {(voiceLoop.fallbackNotice || !voiceLoop.isSupported || showSamples) && (
          <section className="rounded-xl border border-[#f5b942]/30 bg-[#14171c] p-3">
            {voiceLoop.fallbackNotice && (
              <div className="mb-2.5 flex items-start gap-2 text-[11px] leading-relaxed text-[#fde68a]">
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#f5b942]" />
                <span>{voiceLoop.fallbackNotice}</span>
              </div>
            )}
            <p className="mb-2 text-[11px] font-medium text-[#9ca3af]">
              Try a sample Indian student prompt (tests live blackboard + voice reply):
            </p>
            <div className="flex flex-wrap gap-1.5">
              {SAMPLE_STUDENT_PROMPTS.map((sp) => (
                <button
                  key={sp.id}
                  type="button"
                  onClick={() =>
                    handleSamplePromptClick(sp.utterance, sp.language, sp.topicId)
                  }
                  className="rounded-lg border border-white/10 bg-[#0b0c0e] px-2.5 py-1.5 text-left text-[11px] font-medium text-[#e5e7eb] transition-colors hover:border-[#f5b942]/50 hover:text-[#fde68a]"
                >
                  {sp.label}
                </button>
              ))}
            </div>
          </section>
        )}

        {/* 4. Quiet / Library Mode Toggle */}
        <section className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#14171c] px-3.5 py-2.5">
          <div className="flex items-center gap-2.5">
            <VolumeX className="h-4 w-4 text-[#cbd5e1]" />
            <div>
              <p className="text-xs font-medium text-white">Quiet / Library Mode</p>
              <p className="text-[10.5px] text-[#9ca3af]">
                {quietMode ? 'Voice replies muted · Reading only' : 'Mutes spoken tutor audio instantly'}
              </p>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={quietMode}
            aria-label="Toggle Quiet or Library Mode"
            onClick={() => onToggleQuietMode(!quietMode)}
            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b942] ${
              quietMode ? 'bg-[#f5b942]' : 'bg-[#2a303c]'
            }`}
          >
            <span
              className={`inline-block h-4.5 w-4.5 transform rounded-full bg-white shadow transition-transform ${
                quietMode ? 'translate-x-[22px]' : 'translate-x-[3px]'
              }`}
            />
          </button>
        </section>

        {/* 5. Speech Pacing Chips */}
        <section className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-[#cbd5e1]">Speech Pacing:</span>
          <div className="flex items-center gap-1.5" role="group" aria-label="Speech pacing speed">
            {PACING_OPTIONS.map((rate) => {
              const active = pacing === rate;
              return (
                <button
                  key={rate}
                  type="button"
                  onClick={() => onChangePacing(rate)}
                  aria-pressed={active}
                  className={`min-h-[34px] rounded-lg border px-2.5 py-1 font-mono text-xs tabular-nums transition-colors ${
                    active
                      ? 'border-[#f5b942] bg-[#f5b942]/18 font-semibold text-[#fde68a]'
                      : 'border-white/10 bg-[#14171c] text-[#9ca3af] hover:text-white'
                  }`}
                >
                  {rate === 1 ? '1.0×' : `${rate}×`}
                </button>
              );
            })}
          </div>
        </section>
      </main>

      {/* Bottom Active Session Control Bar */}
      <footer className="flex shrink-0 items-center justify-between border-t border-white/[0.07] bg-[#0b0c0e] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              voiceLoop.isListening ? voiceLoop.stopListening() : voiceLoop.startListening()
            }
            aria-label={voiceLoop.isListening ? 'Stop microphone' : 'Start microphone'}
            className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${
              voiceLoop.isListening
                ? 'border-[#f5b942] bg-[#f5b942] text-[#0b0c0e]'
                : 'border-white/10 bg-[#14171c] text-[#e5e7eb] hover:border-white/25'
            }`}
          >
            {voiceLoop.isListening ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => {
              if (voiceLoop.isSpeaking) {
                voiceLoop.togglePauseSpeaking();
              } else if (!quietMode) {
                voiceLoop.speakText(tutorReply, language);
              }
            }}
            disabled={quietMode}
            aria-label={
              voiceLoop.isSpeaking && !voiceLoop.isPaused
                ? 'Pause tutor speech'
                : 'Play or resume tutor speech'
            }
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#14171c] text-[#e5e7eb] transition-colors hover:border-white/25 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {voiceLoop.isSpeaking && !voiceLoop.isPaused ? (
              <Pause className="h-4 w-4" />
            ) : (
              <Play className="h-4 w-4" />
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={handleEnd}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/12 bg-[#14171c] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#f5b942]/50 hover:bg-[#1c212b]"
        >
          <span>End Session</span>
          <X className="h-3.5 w-3.5" />
        </button>
      </footer>
    </div>
  );
};
