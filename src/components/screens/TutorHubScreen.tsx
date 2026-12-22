import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowUp,
  Bookmark,
  BookOpen,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  History,
  Lightbulb,
  Mic,
  ShieldCheck,
  X,
  Zap,
} from 'lucide-react';
import { BLACKBOARD_TOPICS, TUTOR_MODES } from '../../data/mockTutorData';
import { LanguageLock, SessionRecord, TutorModeId } from '../../types/tutor';
import { LanguageLockBar } from '../LanguageLockBar';

interface TutorHubScreenProps {
  language: LanguageLock;
  onChangeLanguage: (lang: LanguageLock) => void;
  activeTopicId: string;
  topicProgress: Record<string, number>;
  sessionHistory: SessionRecord[];
  onBackHome: () => void;
  onLaunchTutor: (options: {
    topicId: string;
    mode?: TutorModeId;
    initialPrompt?: string;
    autoListen?: boolean;
  }) => void;
}

const MODE_ICON_MAP: Record<TutorModeId, React.ReactNode> = {
  'mock-test': <ClipboardCheck className="h-4 w-4 text-[#f5b942]" />,
  homework: <BookOpen className="h-4 w-4 text-[#f5b942]" />,
  concept: <Lightbulb className="h-4 w-4 text-[#f5b942]" />,
  practice: <Zap className="h-4 w-4 text-[#f5b942]" />,
};

export const TutorHubScreen: React.FC<TutorHubScreenProps> = ({
  language,
  onChangeLanguage,
  activeTopicId,
  topicProgress,
  sessionHistory,
  onBackHome,
  onLaunchTutor,
}) => {
  const [askInput, setAskInput] = useState('');
  const [privacyExpanded, setPrivacyExpanded] = useState(false);
  const [showProgressPanel, setShowProgressPanel] = useState(false);

  const resumeTopic = BLACKBOARD_TOPICS[activeTopicId] ?? BLACKBOARD_TOPICS['linear-equations'];
  const progressValue = topicProgress[resumeTopic.id] ?? resumeTopic.progressPercent;
  const bookmarkedSessions = sessionHistory.filter((s) => s.bookmarked);

  const handleSubmitDoubt = () => {
    const trimmed = askInput.trim();
    if (!trimmed) return;
    setAskInput('');
    onLaunchTutor({
      topicId: resumeTopic.id,
      mode: 'homework',
      initialPrompt: trimmed,
      autoListen: false,
    });
  };

  return (
    <div className="relative flex h-full flex-col bg-[#0b0c0e] text-[#f3f4f6]">
      {/* Top Bar */}
      <header className="flex h-13 shrink-0 items-center justify-between border-b border-white/[0.06] px-3">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onBackHome}
            aria-label="Back to Home"
            className="flex h-11 w-11 items-center justify-center rounded-xl text-[#d1d5db] transition-colors hover:bg-white/[0.06] hover:text-white"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-base font-semibold tracking-tight text-white">24×7 Tutor</h1>
        </div>

        <button
          type="button"
          onClick={() => setShowProgressPanel((prev) => !prev)}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#f5b942]/45 bg-[#f5b942]/12 px-3 py-1 text-xs font-medium text-[#fde68a] transition-colors hover:bg-[#f5b942]/20"
        >
          <History className="h-3.5 w-3.5 text-[#f5b942]" />
          <span className="whitespace-nowrap">Learning progress</span>
        </button>
      </header>

      {/* Scrollable Hub Body */}
      <main className="phone-scroll flex-1 space-y-4 overflow-y-auto px-4 py-3.5">
        {/* Persistent Language Lock */}
        <LanguageLockBar language={language} onChange={onChangeLanguage} />

        {/* Collapsible Progress Panel (when Learning progress button is clicked) */}
        {showProgressPanel && (
          <section className="rounded-2xl border border-[#f5b942]/35 bg-[#14171c] p-3.5">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold text-[#fde68a]">Weekly Study Progress</h2>
              <button
                type="button"
                onClick={() => setShowProgressPanel(false)}
                aria-label="Close learning progress"
                className="rounded p-1 text-[#9ca3af] hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="mt-2.5 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-[#0b0c0e] p-2">
                <p className="font-mono text-base font-semibold tabular-nums text-white">5d</p>
                <p className="text-[10px] text-[#9ca3af]">Voice streak</p>
              </div>
              <div className="rounded-xl bg-[#0b0c0e] p-2">
                <p className="font-mono text-base font-semibold tabular-nums text-[#f5b942]">
                  {sessionHistory.length}
                </p>
                <p className="text-[10px] text-[#9ca3af]">Sessions</p>
              </div>
              <div className="rounded-xl bg-[#0b0c0e] p-2">
                <p className="font-mono text-base font-semibold tabular-nums text-white">
                  {bookmarkedSessions.length}
                </p>
                <p className="text-[10px] text-[#9ca3af]">Saved notes</p>
              </div>
            </div>
            {bookmarkedSessions.length > 0 && (
              <div className="mt-3 space-y-1.5 border-t border-white/[0.07] pt-2.5">
                <p className="text-[11px] font-medium text-[#9ca3af]">Bookmarked Recaps</p>
                {bookmarkedSessions.slice(0, 2).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onLaunchTutor({ topicId: item.topicId, mode: item.mode })}
                    className="flex w-full items-center justify-between rounded-lg bg-[#0b0c0e] px-2.5 py-2 text-left text-xs text-[#e5e7eb] hover:bg-white/[0.06]"
                  >
                    <span className="flex items-center gap-1.5 truncate">
                      <Bookmark className="h-3.5 w-3.5 shrink-0 text-[#f5b942]" />
                      <span className="truncate">{item.topicTitle}</span>
                    </span>
                    <span className="ml-2 shrink-0 text-[10px] text-[#9ca3af]">Resume</span>
                  </button>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Learn Where You Left Resume Card */}
        <section aria-labelledby="resume-heading" className="space-y-2">
          <h2 id="resume-heading" className="text-sm font-semibold text-[#e5e7eb]">
            Learn where you left
          </h2>
          <div className="rounded-2xl border border-white/[0.09] bg-[#14171c] p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-[15px] font-semibold text-white">
                  {resumeTopic.shortTitle === 'Linear Equations'
                    ? 'Linear Equations: 2x - 5 = 9'
                    : resumeTopic.shortTitle}
                </p>
                <p className="mt-1 text-xs text-[#9ca3af] tabular-nums">
                  <span>{progressValue}% completed</span>
                  <span aria-hidden="true"> · </span>
                  <span>{resumeTopic.classTag}</span>
                </p>
              </div>
            </div>

            {/* Warm Gold Progress Bar */}
            <div
              role="progressbar"
              aria-valuenow={progressValue}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Lesson completion progress"
              className="mt-3.5 h-2 w-full overflow-hidden rounded-full bg-[#242934]"
            >
              <div
                className="h-full rounded-full bg-[#f5b942] transition-all duration-300"
                style={{ width: `${progressValue}%` }}
              />
            </div>

            <button
              type="button"
              onClick={() =>
                onLaunchTutor({
                  topicId: resumeTopic.id,
                  mode: resumeTopic.mode,
                  autoListen: false,
                })
              }
              className="mt-4 flex min-h-[44px] w-full items-center justify-center rounded-xl border border-white/10 bg-[#232833] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#f5b942]/50 hover:bg-[#2a303d]"
            >
              Resume Tutor Session
            </button>
          </div>
        </section>

        {/* 2x2 Mode Grid */}
        <section aria-label="Study modes" className="grid grid-cols-2 gap-2.5">
          {TUTOR_MODES.map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() =>
                onLaunchTutor({
                  topicId: mode.defaultTopicId,
                  mode: mode.id,
                  autoListen: false,
                })
              }
              className="group flex min-h-[98px] flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#14171c] p-3.5 text-left transition-colors hover:border-[#f5b942]/45 hover:bg-[#191d24]"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#f5b942]/12">
                  {MODE_ICON_MAP[mode.id]}
                </span>
                <span className="text-sm font-semibold text-white group-hover:text-[#fde68a]">
                  {mode.title}
                </span>
              </div>
              <p className="mt-2 text-xs leading-snug text-[#9ca3af]">{mode.subtitle}</p>
            </button>
          ))}
        </section>

        {/* Inline DPDPA 2023 Privacy Strip (non-blocking) */}
        <section
          aria-label="DPDPA 2023 Privacy Notice"
          className="rounded-2xl border border-white/[0.08] bg-[#14171c] px-3.5 py-3"
        >
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#f5b942]" />
            <div className="min-w-0 flex-1">
              <p className="text-xs leading-relaxed text-[#cbd5e1]">
                <strong className="font-semibold text-white">DPDPA 2023 Secure</strong> · Your voice
                data is private, encrypted, and never shared.
              </p>
              {privacyExpanded && (
                <ul className="mt-2 space-y-1 border-t border-white/[0.07] pt-2 text-[11px] text-[#9ca3af]">
                  <li>• Explicit consent under India&apos;s DPDPA 2023; revoke anytime.</li>
                  <li>• Audio buffers are processed for doubt solving and never sold.</li>
                  <li>• Quiet / Library Mode disables mic &amp; speaker instantly.</li>
                </ul>
              )}
            </div>
            <button
              type="button"
              onClick={() => setPrivacyExpanded((prev) => !prev)}
              aria-expanded={privacyExpanded}
              aria-label="Toggle DPDPA 2023 privacy details"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[#9ca3af] hover:bg-white/[0.06] hover:text-white"
            >
              {privacyExpanded ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
          </div>
        </section>
      </main>

      {/* Bottom Ask 24x7 Tutor Composer */}
      <div className="shrink-0 border-t border-white/[0.06] bg-[#0b0c0e] px-3.5 py-3">
        <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#14171c] p-1.5 pl-3.5">
          <input
            type="text"
            value={askInput}
            onChange={(e) => setAskInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleSubmitDoubt();
              }
            }}
            placeholder="Ask 24×7 Tutor"
            aria-label="Ask 24×7 Tutor"
            className="min-w-0 flex-1 bg-transparent text-sm text-white placeholder-[#7d8594] focus:outline-none"
          />
          {askInput.trim().length > 0 ? (
            <button
              type="button"
              onClick={handleSubmitDoubt}
              aria-label="Ask tutor"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f5b942] text-[#0b0c0e]"
            >
              <ArrowUp className="h-4 w-4" strokeWidth={2.4} />
            </button>
          ) : (
            <button
              type="button"
              onClick={() =>
                onLaunchTutor({
                  topicId: resumeTopic.id,
                  mode: resumeTopic.mode,
                  autoListen: true,
                })
              }
              aria-label="Start voice tutor session"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f5b942]/18 text-[#f5b942] transition-colors hover:bg-[#f5b942] hover:text-[#0b0c0e]"
            >
              <Mic className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
