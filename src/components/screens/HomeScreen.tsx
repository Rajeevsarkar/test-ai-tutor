import React, { useState } from 'react';
import {
  ArrowUp,
  BookOpen,
  Camera,
  FileText,
  Globe,
  GraduationCap,
  Image as ImageIcon,
  Menu,
  PenLine,
  Plus,
  X,
} from 'lucide-react';
import { FIRST_WEEK_QUICK_CHIPS } from '../../data/mockTutorData';
import { HomeMessage, LanguageLock, PlatformMode } from '../../types/tutor';
import { MicTrigger } from '../MicTrigger';

interface HomeScreenProps {
  platformMode: PlatformMode;
  language: LanguageLock;
  showCoachmark: boolean;
  onDismissCoachmark: () => void;
  onOpenTutorHub: (preferredLang?: LanguageLock) => void;
  onStartVoiceTutor: (options?: {
    topicId?: string;
    initialPrompt?: string;
    preferredLang?: LanguageLock;
    autoListen?: boolean;
  }) => void;
  bookmarkedCount: number;
  sessionsCount: number;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  platformMode,
  language,
  showCoachmark,
  onDismissCoachmark,
  onOpenTutorHub,
  onStartVoiceTutor,
  bookmarkedCount,
  sessionsCount,
}) => {
  const [composerText, setComposerText] = useState('');
  const [messages, setMessages] = useState<HomeMessage[]>([]);
  const [showDrawer, setShowDrawer] = useState(false);
  const [showAttachSheet, setShowAttachSheet] = useState(false);
  const [offerBanner, setOfferBanner] = useState(false);

  const handleSendText = (rawText?: string) => {
    const query = (rawText ?? composerText).trim();
    if (!query) return;

    const lower = query.toLowerCase();
    const isStudyQuery =
      lower.includes('2x') ||
      lower.includes('solve') ||
      lower.includes('gauss') ||
      lower.includes('sn1') ||
      lower.includes('deriv') ||
      lower.includes('physics') ||
      lower.includes('algebra') ||
      lower.includes('tutor');

    const suggestedTopicId = lower.includes('gauss')
      ? 'physics-gauss'
      : lower.includes('sn1')
      ? 'chem-sn1-sn2'
      : lower.includes('deriv')
      ? 'calculus-derivative'
      : 'linear-equations';

    const studentMsg: HomeMessage = {
      id: `m-${Date.now()}`,
      role: 'student',
      text: query,
    };

    const assistantMsg: HomeMessage = {
      id: `a-${Date.now() + 1}`,
      role: 'assistant',
      text: isStudyQuery
        ? 'I can walk through this step by step on the 24×7 Voice Tutor blackboard in EN, Hinglish, or हिंदी.'
        : 'Got it! Ask any CBSE, JEE, or college doubt here — or hold the mic to launch 24×7 Voice Tutor.',
      suggestedTopicId: isStudyQuery ? suggestedTopicId : undefined,
    };

    setMessages((prev) => [...prev, studentMsg, assistantMsg]);
    setComposerText('');
  };

  return (
    <div className="relative flex h-full flex-col bg-[#0b0c0e] text-[#f3f4f6]">
      {/* Top Mobile App Bar */}
      <header className="flex h-13 shrink-0 items-center justify-between px-4">
        <button
          type="button"
          onClick={() => setShowDrawer(true)}
          aria-label="Open navigation menu"
          className="flex h-11 w-11 items-center justify-center rounded-xl text-[#d1d5db] transition-colors hover:bg-white/[0.06] hover:text-white"
        >
          <Menu className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={() => setOfferBanner((prev) => !prev)}
          className="min-h-[34px] rounded-full border border-white/10 bg-[#14171c] px-3.5 py-1 text-xs font-medium text-[#e5e7eb] transition-colors hover:border-[#f5b942]/40 hover:text-[#fde68a]"
        >
          Claim offer
        </button>

        <button
          type="button"
          onClick={() => onOpenTutorHub()}
          aria-label="Student profile and 24×7 Tutor"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-gradient-to-br from-[#2b313e] to-[#161a22] text-xs font-semibold text-[#fde68a] transition-transform active:scale-95"
        >
          AS
        </button>
      </header>

      {/* Non-blocking offer info strip when Claim offer is tapped */}
      {offerBanner && (
        <div className="mx-4 mb-2 flex items-center justify-between gap-2 rounded-xl border border-[#f5b942]/30 bg-[#14171c] px-3 py-2 text-xs text-[#e5e7eb]">
          <span>India Student Pack: 24×7 Voice Tutor included free for 30 days.</span>
          <button
            type="button"
            onClick={() => setOfferBanner(false)}
            aria-label="Close offer notice"
            className="rounded p-1 text-[#9ca3af] hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Center Discovery / Chat Area */}
      <main className="phone-scroll flex-1 overflow-y-auto px-5 pb-4">
        {messages.length === 0 ? (
          <div className="flex h-full flex-col justify-center py-4">
            {/* Brand Emblem + Headline */}
            <div className="flex flex-col items-center text-center">
              <div
                aria-hidden="true"
                className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-[#14171c]"
              >
                <svg viewBox="0 0 36 36" className="h-7 w-7 text-[#f3f4f6]" fill="none">
                  <path
                    d="M18 4.5c3.4 0 6.3 2.1 7.4 5.1 2.9.8 5.1 3.5 5.1 6.7 0 2.6-1.4 4.9-3.5 6.1.3 3.1-1.3 6.2-4.2 7.6-2.8 1.3-6.1.7-8.2-1.3-3.1.9-6.6-.4-8.3-3.2-1.6-2.7-1.2-6 .8-8.3-.9-3.1.4-6.5 3.3-8.1 2.3-1.3 5-1.1 7.1.3C15.5 6.2 16.7 4.5 18 4.5Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  <circle cx="18" cy="18" r="4.2" stroke="#f5b942" strokeWidth="1.8" />
                </svg>
              </div>
              <h1 className="text-balance text-[22px] font-semibold tracking-tight text-white">
                What&apos;s on your mind today?
              </h1>
            </div>

            {/* Subtle Standard Home Actions (matches reference wireframe) */}
            <div className="mt-7 space-y-1">
              <button
                type="button"
                onClick={() => handleSendText('Create a labelled diagram of Gauss’s Law sphere')}
                className="flex min-h-[44px] w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm text-[#cbd5e1] transition-colors hover:bg-[#14171c] hover:text-white"
              >
                <ImageIcon className="h-4 w-4 shrink-0 text-[#9ca3af]" />
                <span>Create an image or sticker</span>
              </button>
              <button
                type="button"
                onClick={() => handleSendText('Write a short CBSE Class 12 revision note on SN1 vs SN2')}
                className="flex min-h-[44px] w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm text-[#cbd5e1] transition-colors hover:bg-[#14171c] hover:text-white"
              >
                <PenLine className="h-4 w-4 shrink-0 text-[#9ca3af]" />
                <span>Write or edit</span>
              </button>
              <button
                type="button"
                onClick={() => handleSendText('Search JEE Main 2026 physics high-weightage chapters')}
                className="flex min-h-[44px] w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm text-[#cbd5e1] transition-colors hover:bg-[#14171c] hover:text-white"
              >
                <Globe className="h-4 w-4 shrink-0 text-[#9ca3af]" />
                <span>Search the web</span>
              </button>
            </div>

            {/* First-week Quick-Entry Student Chips */}
            <div className="mt-7 border-t border-white/[0.07] pt-5">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="text-xs font-medium text-[#9ca3af]">
                  First-week quick entry · 24×7 Tutor
                </span>
                <button
                  type="button"
                  onClick={() => onOpenTutorHub()}
                  className="text-xs font-medium text-[#f5b942] hover:underline"
                >
                  Open Hub
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {FIRST_WEEK_QUICK_CHIPS.map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => {
                      if (chip.targetScreen === 'hub') {
                        onOpenTutorHub(chip.preferredLang);
                      } else {
                        onStartVoiceTutor({
                          topicId: chip.topicId,
                          preferredLang: chip.preferredLang,
                          autoListen: false,
                        });
                      }
                    }}
                    className={`min-h-[38px] rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
                      chip.targetScreen === 'hub'
                        ? 'border-[#f5b942]/45 bg-[#f5b942]/12 text-[#fde68a] hover:bg-[#f5b942]/20'
                        : 'border-white/10 bg-[#14171c] text-[#e5e7eb] hover:border-[#f5b942]/40 hover:text-white'
                    }`}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-3 py-3">
            <div className="flex items-center justify-between border-b border-white/[0.07] pb-2">
              <span className="text-xs text-[#9ca3af]">Quick Chat</span>
              <button
                type="button"
                onClick={() => setMessages([])}
                className="text-xs font-medium text-[#9ca3af] hover:text-white"
              >
                New chat
              </button>
            </div>
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === 'student' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.role === 'student'
                      ? 'bg-[#20242d] text-white'
                      : 'border border-white/[0.07] bg-[#14171c] text-[#e5e7eb]'
                  }`}
                >
                  {msg.text}
                </div>
                {msg.suggestedTopicId && (
                  <button
                    type="button"
                    onClick={() =>
                      onStartVoiceTutor({
                        topicId: msg.suggestedTopicId,
                        preferredLang: language,
                        autoListen: false,
                      })
                    }
                    className="mt-2 inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[#f5b942]/50 bg-[#f5b942]/12 px-3 py-1.5 text-xs font-semibold text-[#fde68a] transition-colors hover:bg-[#f5b942]/20"
                  >
                    <GraduationCap className="h-3.5 w-3.5 text-[#f5b942]" />
                    <span>Open 24×7 Tutor Blackboard</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Bottom Composer Bar */}
      <div className="relative shrink-0 px-3 pb-3 pt-1">
        {/* Attachment "+" Sheet */}
        {showAttachSheet && (
          <div className="absolute bottom-[74px] left-3 right-3 z-30 rounded-2xl border border-white/10 bg-[#14171c] p-2.5 shadow-2xl shadow-black/75">
            <div className="mb-1.5 flex items-center justify-between px-2">
              <span className="text-xs font-medium text-[#9ca3af]">Add study material</span>
              <button
                type="button"
                onClick={() => setShowAttachSheet(false)}
                aria-label="Close attachment sheet"
                className="rounded p-1 text-[#9ca3af] hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowAttachSheet(false);
                  onStartVoiceTutor({ topicId: 'linear-equations', preferredLang: language });
                }}
                className="flex flex-col items-center gap-1.5 rounded-xl border border-white/[0.07] bg-[#0b0c0e] p-2.5 text-center text-[11px] font-medium text-[#e5e7eb] hover:border-[#f5b942]/45"
              >
                <Camera className="h-4 w-4 text-[#f5b942]" />
                <span>Scan NCERT</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAttachSheet(false);
                  onStartVoiceTutor({ topicId: 'physics-gauss', preferredLang: language });
                }}
                className="flex flex-col items-center gap-1.5 rounded-xl border border-white/[0.07] bg-[#0b0c0e] p-2.5 text-center text-[11px] font-medium text-[#e5e7eb] hover:border-[#f5b942]/45"
              >
                <FileText className="h-4 w-4 text-[#f5b942]" />
                <span>Physics PDF</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAttachSheet(false);
                  onOpenTutorHub();
                }}
                className="flex flex-col items-center gap-1.5 rounded-xl border border-white/[0.07] bg-[#0b0c0e] p-2.5 text-center text-[11px] font-medium text-[#e5e7eb] hover:border-[#f5b942]/45"
              >
                <BookOpen className="h-4 w-4 text-[#f5b942]" />
                <span>Study Hub</span>
              </button>
            </div>
          </div>
        )}

        <div className="flex items-center gap-2 rounded-[28px] border border-white/10 bg-[#14171c] p-1.5 pl-2 shadow-lg shadow-black/40">
          <button
            type="button"
            onClick={() => setShowAttachSheet((prev) => !prev)}
            aria-label="Add attachment or scan textbook"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#cbd5e1] transition-colors hover:bg-white/[0.07] hover:text-white"
          >
            <Plus className="h-5 w-5" />
          </button>

          <input
            type="text"
            value={composerText}
            onChange={(e) => setComposerText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleSendText();
              }
            }}
            placeholder="Ask ChatGPT"
            aria-label="Ask ChatGPT"
            className="min-w-0 flex-1 bg-transparent px-1 text-sm text-white placeholder-[#7d8594] focus:outline-none"
          />

          {composerText.trim().length > 0 ? (
            <button
              type="button"
              onClick={() => handleSendText()}
              aria-label="Send message"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f5b942] text-[#0b0c0e] transition-transform active:scale-95"
            >
              <ArrowUp className="h-5 w-5" strokeWidth={2.4} />
            </button>
          ) : (
            <MicTrigger
              platformMode={platformMode}
              isListening={false}
              showCoachmark={showCoachmark}
              onDismissCoachmark={onDismissCoachmark}
              onStartVoice={() =>
                onStartVoiceTutor({
                  topicId: 'linear-equations',
                  preferredLang: language,
                  autoListen: true,
                })
              }
              onOpenTutorHub={() => onOpenTutorHub()}
              onTryHinglishTip={() => onOpenTutorHub('hinglish')}
            />
          )}
        </div>

        {/* Subtle interaction mode helper text right beneath composer */}
        <p className="mt-1.5 text-center text-[11px] text-[#7d8594]">
          {platformMode === 'mobile'
            ? 'Mobile mode · Tap mic to speak · Hold ~450ms for 24×7 Tutor'
            : 'Desktop mode · Click mic to open Voice & 24×7 Tutor dropdown'}
        </p>
      </div>

      {/* Slide-over Navigation Drawer inside phone */}
      {showDrawer && (
        <div className="absolute inset-0 z-50 flex">
          <div className="flex w-[270px] flex-col border-r border-white/10 bg-[#11141a] p-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
              <span className="text-sm font-semibold text-white">ChatGPT India</span>
              <button
                type="button"
                onClick={() => setShowDrawer(false)}
                aria-label="Close drawer"
                className="rounded-lg p-1.5 text-[#9ca3af] hover:bg-white/[0.06] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 space-y-1.5">
              <button
                type="button"
                onClick={() => {
                  setShowDrawer(false);
                  onOpenTutorHub();
                }}
                className="flex w-full items-center justify-between rounded-xl border border-[#f5b942]/45 bg-[#f5b942]/12 px-3 py-2.5 text-left text-sm font-semibold text-[#fde68a]"
              >
                <span className="flex items-center gap-2.5">
                  <GraduationCap className="h-4 w-4 text-[#f5b942]" />
                  <span>24×7 Tutor</span>
                </span>
                <span className="rounded bg-[#f5b942] px-1.5 py-0.5 text-[10px] font-bold text-[#0b0c0e]">
                  NEW
                </span>
              </button>
            </div>

            <div className="mt-5 flex-1">
              <p className="px-2 text-xs font-medium text-[#7d8594]">Recent Study History</p>
              <div className="mt-2 space-y-1 text-xs text-[#cbd5e1]">
                <button
                  type="button"
                  onClick={() => {
                    setShowDrawer(false);
                    onStartVoiceTutor({ topicId: 'linear-equations' });
                  }}
                  className="block w-full truncate rounded-lg px-2.5 py-2 text-left hover:bg-white/[0.06]"
                >
                  Linear Equations: 2x - 5 = 9
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowDrawer(false);
                    onStartVoiceTutor({ topicId: 'physics-gauss' });
                  }}
                  className="block w-full truncate rounded-lg px-2.5 py-2 text-left hover:bg-white/[0.06]"
                >
                  Class 12 Physics · Gauss&apos;s Law
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowDrawer(false);
                    onStartVoiceTutor({ topicId: 'chem-sn1-sn2' });
                  }}
                  className="block w-full truncate rounded-lg px-2.5 py-2 text-left hover:bg-white/[0.06]"
                >
                  Organic Chem · SN1 vs SN2
                </button>
              </div>
            </div>

            <div className="border-t border-white/[0.07] pt-3 text-xs text-[#9ca3af]">
              <p className="font-medium text-white">Aarav Sharma</p>
              <p className="mt-0.5 tabular-nums">
                CBSE Class 12 · {sessionsCount} sessions · {bookmarkedCount} saved
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Close drawer backdrop"
            onClick={() => setShowDrawer(false)}
            className="flex-1 bg-black/60 backdrop-blur-[1px]"
          />
        </div>
      )}
    </div>
  );
};
