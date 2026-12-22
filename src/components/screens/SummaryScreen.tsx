import React, { useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  Check,
  Download,
  Mic,
  X,
} from 'lucide-react';
import { useVoiceLoop } from '../../hooks/useVoiceLoop';
import {
  ClarityFeedbackOption,
  LanguageLock,
  RepeatUsageChoice,
  SessionRecord,
} from '../../types/tutor';

interface SummaryScreenProps {
  session: SessionRecord;
  language: LanguageLock;
  onToggleBookmark: (sessionId: string) => void;
  onUpdateRepeatChoice: (sessionId: string, choice: RepeatUsageChoice, spokenText?: string) => void;
  onUpdateClarityFeedback: (sessionId: string, feedback: ClarityFeedbackOption) => void;
  onStartPracticeQuiz: () => void;
  onGoToHub: () => void;
}

const REPEAT_OPTIONS: Array<{ id: Exclude<RepeatUsageChoice, null>; label: string }> = [
  { id: 'definitely', label: 'Definitely will' },
  { id: 'maybe-quiet', label: 'Maybe, if quiet' },
  { id: 'prefer-typing', label: 'Prefer typing' },
];

const CLARITY_OPTIONS: Array<{ id: ClarityFeedbackOption; label: string }> = [
  { id: 'clear', label: 'Clear' },
  { id: 'accent-miss', label: 'Accent miss' },
  { id: 'language-switch', label: 'Language switch issue' },
];

export const SummaryScreen: React.FC<SummaryScreenProps> = ({
  session,
  language,
  onToggleBookmark,
  onUpdateRepeatChoice,
  onUpdateClarityFeedback,
  onStartPracticeQuiz,
  onGoToHub,
}) => {
  const [downloadConfirm, setDownloadConfirm] = useState(false);

  const voiceCheckLoop = useVoiceLoop({
    language,
    pacing: 1,
    quietMode: true,
    onFinalTranscript: (spoken) => {
      onUpdateRepeatChoice(session.id, 'definitely', spoken);
    },
  });

  const handleDownloadNotes = () => {
    const content = [
      `ChatGPT Mobile India — 24x7 Voice Tutor Study Recap`,
      `Topic: ${session.topicTitle}`,
      `Equation / Focus: ${session.equationPrompt}`,
      `Duration: ${session.durationMinutes}m · ${session.exchanges} exchanges`,
      ``,
      `Key Takeaways:`,
      ...session.recapBullets.map((b) => `- ${b}`),
      ``,
      `${session.verification}`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${session.topicId}-study-recap.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloadConfirm(true);
    window.setTimeout(() => setDownloadConfirm(false), 2200);
  };

  const handleQuickVoiceCheckTap = () => {
    if (voiceCheckLoop.isListening) {
      voiceCheckLoop.stopListening();
      return;
    }
    if (!voiceCheckLoop.isSupported || voiceCheckLoop.fallbackNotice) {
      // Graceful non-blocking capture if SpeechRecognition is blocked
      onUpdateRepeatChoice(session.id, 'definitely', 'Helpful! Will use again for CBSE prep.');
      return;
    }
    voiceCheckLoop.startListening();
  };

  return (
    <div className="flex h-full flex-col bg-[#0b0c0e] text-[#f3f4f6]">
      {/* Header */}
      <header className="flex shrink-0 items-center justify-between border-b border-white/[0.07] px-4 py-3">
        <div className="w-8" aria-hidden="true" />
        <div className="text-center">
          <h1 className="text-sm font-semibold text-white">Session Summary · 24×7 Tutor</h1>
          <p className="mt-0.5 text-[11px] text-[#9ca3af] tabular-nums">
            <span>{session.durationMinutes}m session</span>
            <span aria-hidden="true"> · </span>
            <span>{session.exchanges} exchanges</span>
          </p>
        </div>
        <button
          type="button"
          onClick={onGoToHub}
          aria-label="Close summary and return to Study Hub"
          className="flex h-9 w-9 items-center justify-center rounded-xl text-[#9ca3af] hover:bg-white/[0.06] hover:text-white"
        >
          <X className="h-4.5 w-4.5" />
        </button>
      </header>

      {/* Main Scrollable Recap & Feedback Cards */}
      <main className="phone-scroll flex-1 space-y-3 overflow-y-auto px-4 py-3.5">
        {/* Card 1: Auto-Generated Study Recap */}
        <section className="rounded-2xl border border-white/[0.09] bg-[#14171c] p-3.5">
          <h2 className="text-xs font-semibold text-[#e5e7eb]">Study Recap</h2>
          <p className="mt-1.5 font-mono text-xs font-medium text-[#fde68a]">
            {session.topicId === 'linear-equations'
              ? 'Linear Equations: 2x - 5 = 9 → x = 7'
              : session.equationPrompt}
          </p>

          <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#cbd5e1]">
            {session.recapBullets.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#f5b942]" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="mt-3.5 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onToggleBookmark(session.id)}
              className={`inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                session.bookmarked
                  ? 'border-[#f5b942]/60 bg-[#f5b942]/15 text-[#fde68a]'
                  : 'border-white/10 bg-[#0b0c0e] text-[#cbd5e1] hover:border-white/25'
              }`}
            >
              {session.bookmarked ? (
                <BookmarkCheck className="h-3.5 w-3.5 text-[#f5b942]" />
              ) : (
                <Bookmark className="h-3.5 w-3.5" />
              )}
              <span className="truncate">
                {session.bookmarked ? 'Saved to Hub' : 'Bookmark to Hub'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleDownloadNotes}
              className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-[#0b0c0e] px-2.5 py-1.5 text-[11px] font-medium text-[#cbd5e1] transition-colors hover:border-white/25 hover:text-white"
            >
              {downloadConfirm ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Download className="h-3.5 w-3.5" />
              )}
              <span className="truncate">{downloadConfirm ? 'Downloaded' : 'Download Notes'}</span>
            </button>
          </div>
        </section>

        {/* Card 2: 1-Question Voice Check (drives repeat usage) */}
        <section className="rounded-2xl border border-white/[0.09] bg-[#14171c] p-3.5">
          <h2 className="text-xs font-semibold text-white">1-Question Voice Check</h2>
          <p className="mt-1 text-xs text-[#9ca3af]">
            How likely are you to use Voice Tutor for your next doubt?
          </p>

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {REPEAT_OPTIONS.map((opt) => {
              const selected = session.repeatChoice === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onUpdateRepeatChoice(session.id, opt.id)}
                  aria-pressed={selected}
                  className={`min-h-[34px] rounded-xl border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    selected
                      ? 'border-[#f5b942] bg-[#f5b942]/18 text-[#fde68a]'
                      : 'border-white/10 bg-[#0b0c0e] text-[#cbd5e1] hover:border-white/25'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleQuickVoiceCheckTap}
            className="mt-2.5 flex min-h-[38px] w-full items-center justify-between rounded-xl border border-white/[0.08] bg-[#0b0c0e] px-3 py-1.5 text-left text-xs text-[#9ca3af] transition-colors hover:border-[#f5b942]/45 hover:text-[#e5e7eb]"
          >
            <span className="truncate">
              {voiceCheckLoop.isListening
                ? 'Listening... say "Helpful!"'
                : session.voiceCheckUtterance
                ? `Captured: "${session.voiceCheckUtterance}"`
                : 'Or tap & say: "Helpful!"'}
            </span>
            <Mic
              className={`ml-2 h-3.5 w-3.5 shrink-0 ${
                voiceCheckLoop.isListening ? 'text-[#f5b942]' : 'text-[#9ca3af]'
              }`}
            />
          </button>
        </section>

        {/* Card 3: Voice Clarity & Accent Feedback */}
        <section className="rounded-2xl border border-white/[0.09] bg-[#14171c] p-3.5">
          <h2 className="text-xs font-semibold text-white">Voice Clarity &amp; Accent Feedback</h2>
          <p className="mt-1 text-xs text-[#9ca3af]">How was the voice interaction?</p>

          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {CLARITY_OPTIONS.map((opt) => {
              const selected = session.clarityFeedback === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onUpdateClarityFeedback(session.id, opt.id)}
                  aria-pressed={selected}
                  className={`inline-flex min-h-[34px] items-center gap-1 rounded-xl border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    selected
                      ? 'border-[#f5b942] bg-[#f5b942]/18 text-[#fde68a]'
                      : 'border-white/10 bg-[#0b0c0e] text-[#cbd5e1] hover:border-white/25'
                  }`}
                >
                  {selected && <Check className="h-3 w-3 text-[#f5b942]" />}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>

          {session.clarityFeedback && (
            <p className="mt-2 text-[11px] text-emerald-300">
              Saved — helps tune Indian English &amp; Hinglish voice accuracy.
            </p>
          )}
        </section>
      </main>

      {/* Bottom Actionable Next Steps */}
      <footer className="shrink-0 space-y-2 border-t border-white/[0.07] bg-[#0b0c0e] px-4 py-3">
        <button
          type="button"
          onClick={onStartPracticeQuiz}
          className="flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#f5b942] px-4 py-2.5 text-sm font-semibold text-[#0b0c0e] transition-colors hover:bg-[#f7c966]"
        >
          Start Practice Quiz (Voice or Text)
        </button>
        <button
          type="button"
          onClick={onGoToHub}
          className="flex min-h-[42px] w-full items-center justify-center rounded-xl border border-white/10 bg-[#14171c] px-4 py-2 text-xs font-semibold text-[#e5e7eb] transition-colors hover:border-white/25 hover:text-white"
        >
          Go to Study Hub
        </button>
      </footer>
    </div>
  );
};
