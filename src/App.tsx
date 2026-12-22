import React, { useEffect, useState } from 'react';
import {
  BookOpenCheck,
  GraduationCap,
  Home,
  LayoutGrid,
  Mic,
  Monitor,
  RotateCcw,
  Smartphone,
} from 'lucide-react';
import { PhoneFrame } from './components/PhoneFrame';
import { WireframeBoard } from './components/WireframeBoard';
import { HomeScreen } from './components/screens/HomeScreen';
import { SummaryScreen } from './components/screens/SummaryScreen';
import { TutorHubScreen } from './components/screens/TutorHubScreen';
import { VoiceTutorScreen } from './components/screens/VoiceTutorScreen';
import { BLACKBOARD_TOPICS, LANGUAGE_META } from './data/mockTutorData';
import {
  AppView,
  ClarityFeedbackOption,
  LanguageLock,
  PlatformMode,
  PrototypeScreen,
  RepeatUsageChoice,
  SessionRecord,
  SpeechPacing,
  TutorModeId,
} from './types/tutor';

const INITIAL_SESSION: SessionRecord = {
  id: 'sess-initial-linear',
  topicId: 'linear-equations',
  topicTitle: 'Linear Equations',
  mode: 'homework',
  language: 'hinglish',
  durationMinutes: 12,
  exchanges: 4,
  equationPrompt: BLACKBOARD_TOPICS['linear-equations'].equationPrompt,
  recapBullets: BLACKBOARD_TOPICS['linear-equations'].recapBullets,
  verification: BLACKBOARD_TOPICS['linear-equations'].verification,
  bookmarked: false,
  repeatChoice: null,
  voiceCheckUtterance: '',
  clarityFeedback: 'clear',
  completedAt: 'Today · 19:30',
};

const SCREEN_NAV_ITEMS: Array<{
  id: PrototypeScreen;
  index: string;
  label: string;
  caption: string;
  icon: React.ReactNode;
}> = [
  {
    id: 'home',
    index: '01',
    label: 'Home & Discovery',
    caption: 'Mic trigger, popover & quick chips',
    icon: <Home className="h-4 w-4" />,
  },
  {
    id: 'hub',
    index: '02',
    label: '24×7 Tutor Hub',
    caption: 'Resume card, 2×2 modes & DPDPA',
    icon: <GraduationCap className="h-4 w-4" />,
  },
  {
    id: 'tutor',
    index: '03',
    label: 'Active Voice Tutor',
    caption: 'Voice orb, blackboard & transcript',
    icon: <Mic className="h-4 w-4" />,
  },
  {
    id: 'summary',
    index: '04',
    label: 'Post-Session Summary',
    caption: 'Study recap, voice check & clarity',
    icon: <BookOpenCheck className="h-4 w-4" />,
  },
];

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('prototype');
  const [platformMode, setPlatformMode] = useState<PlatformMode>('mobile');
  const [detectedPointer, setDetectedPointer] = useState<'touch' | 'mouse'>('mouse');

  const [screen, setScreen] = useState<PrototypeScreen>('home');
  const [language, setLanguage] = useState<LanguageLock>('hinglish');
  const [pacing, setPacing] = useState<SpeechPacing>(1);
  const [quietMode, setQuietMode] = useState<boolean>(false);
  const [showCoachmark, setShowCoachmark] = useState<boolean>(true);

  const [activeTopicId, setActiveTopicId] = useState<string>('linear-equations');
  const [activeMode, setActiveMode] = useState<TutorModeId>('homework');
  const [pendingPrompt, setPendingPrompt] = useState<string | undefined>(undefined);
  const [pendingAutoListen, setPendingAutoListen] = useState<boolean>(false);
  const [tutorLaunchKey, setTutorLaunchKey] = useState<number>(0);

  const [topicProgress, setTopicProgress] = useState<Record<string, number>>({
    'linear-equations': 65,
    'physics-gauss': 52,
    'chem-sn1-sn2': 40,
    'calculus-derivative': 78,
  });

  const [sessionHistory, setSessionHistory] = useState<SessionRecord[]>([INITIAL_SESSION]);
  const [activeSummaryId, setActiveSummaryId] = useState<string>(INITIAL_SESSION.id);

  // Auto-detect coarse touch vs fine mouse pointer on load
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    setDetectedPointer(isCoarse ? 'touch' : 'mouse');
    if (isCoarse) {
      setPlatformMode('mobile');
    }
  }, []);

  const handleOpenTutorHub = (preferredLang?: LanguageLock) => {
    if (preferredLang) {
      setLanguage(preferredLang);
    }
    setScreen('hub');
  };

  const handleLaunchTutor = (options?: {
    topicId?: string;
    mode?: TutorModeId;
    initialPrompt?: string;
    preferredLang?: LanguageLock;
    autoListen?: boolean;
  }) => {
    if (options?.topicId) {
      setActiveTopicId(options.topicId);
    }
    if (options?.mode) {
      setActiveMode(options.mode);
    }
    if (options?.preferredLang) {
      setLanguage(options.preferredLang);
    }
    setPendingPrompt(options?.initialPrompt);
    setPendingAutoListen(Boolean(options?.autoListen));
    setTutorLaunchKey((k) => k + 1);
    setScreen('tutor');
  };

  const handleEndSession = ({
    topicId,
    durationMinutes,
    exchanges,
  }: {
    topicId: string;
    durationMinutes: number;
    exchanges: number;
  }) => {
    const topic = BLACKBOARD_TOPICS[topicId] ?? BLACKBOARD_TOPICS['linear-equations'];
    const newSession: SessionRecord = {
      id: `sess-${Date.now()}`,
      topicId: topic.id,
      topicTitle: topic.shortTitle,
      mode: activeMode,
      language,
      durationMinutes,
      exchanges,
      equationPrompt: topic.equationPrompt,
      recapBullets: topic.recapBullets,
      verification: topic.verification,
      bookmarked: false,
      repeatChoice: null,
      voiceCheckUtterance: '',
      clarityFeedback: null,
      completedAt: 'Just now',
    };

    setSessionHistory((prev) => [newSession, ...prev]);
    setActiveSummaryId(newSession.id);
    setTopicProgress((prev) => ({
      ...prev,
      [topic.id]: Math.min(100, (prev[topic.id] ?? topic.progressPercent) + 15),
    }));
    setPendingPrompt(undefined);
    setPendingAutoListen(false);
    setScreen('summary');
  };

  const handleToggleBookmark = (sessionId: string) => {
    setSessionHistory((prev) =>
      prev.map((s) => (s.id === sessionId ? { ...s, bookmarked: !s.bookmarked } : s))
    );
  };

  const handleUpdateRepeatChoice = (
    sessionId: string,
    choice: RepeatUsageChoice,
    spokenText?: string
  ) => {
    setSessionHistory((prev) =>
      prev.map((s) =>
        s.id === sessionId
          ? {
              ...s,
              repeatChoice: choice,
              voiceCheckUtterance: spokenText ?? s.voiceCheckUtterance,
            }
          : s
      )
    );
  };

  const handleUpdateClarityFeedback = (
    sessionId: string,
    feedback: ClarityFeedbackOption
  ) => {
    setSessionHistory((prev) =>
      prev.map((s) => (s.id === sessionId ? { ...s, clarityFeedback: feedback } : s))
    );
  };

  const currentSummary =
    sessionHistory.find((s) => s.id === activeSummaryId) ?? sessionHistory[0];

  const bookmarkedCount = sessionHistory.filter((s) => s.bookmarked).length;

  return (
    <div className="min-h-dvh bg-[#0b0c0e] text-[#f3f4f6]">
      {/* Top View-Switcher & Platform Mode Bar */}
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0b0c0e]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          {/* Zone 1: Brand Title */}
          <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#f5b942]/40 bg-[#f5b942]/12 text-[#f5b942]">
              <GraduationCap className="h-4 w-4" />
            </span>
            <span className="text-sm font-semibold tracking-tight text-white">
              ChatGPT Mobile India · 24×7 Voice Tutor
            </span>
          </div>

          {/* Zone 2: Primary View Switcher */}
          <nav
            aria-label="Workspace view switcher"
            className="flex items-center rounded-xl border border-white/10 bg-[#14171c] p-0.5"
          >
            <button
              type="button"
              onClick={() => setActiveView('prototype')}
              aria-current={activeView === 'prototype' ? 'page' : undefined}
              className={`inline-flex min-h-[34px] items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                activeView === 'prototype'
                  ? 'bg-[#f5b942] text-[#0b0c0e]'
                  : 'text-[#cbd5e1] hover:text-white'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              <span>Interactive Live Prototype</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveView('wireframe')}
              aria-current={activeView === 'wireframe' ? 'page' : undefined}
              className={`inline-flex min-h-[34px] items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                activeView === 'wireframe'
                  ? 'bg-[#f5b942] text-[#0b0c0e]'
                  : 'text-[#cbd5e1] hover:text-white'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Annotated Wireframe Board</span>
            </button>
          </nav>

          {/* Zone 3: Platform Mode Toggle (Mobile vs Desktop) */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden text-[11px] text-[#9ca3af] md:inline">Platform Mode:</span>
            <div
              role="group"
              aria-label="Platform interaction mode"
              className="inline-flex items-center rounded-xl border border-white/10 bg-[#14171c] p-0.5"
            >
              <button
                type="button"
                onClick={() => setPlatformMode('mobile')}
                aria-pressed={platformMode === 'mobile'}
                className={`inline-flex min-h-[32px] items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                  platformMode === 'mobile'
                    ? 'bg-white text-[#0b0c0e]'
                    : 'text-[#9ca3af] hover:text-white'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
                <span>Mobile</span>
              </button>
              <button
                type="button"
                onClick={() => setPlatformMode('desktop')}
                aria-pressed={platformMode === 'desktop'}
                className={`inline-flex min-h-[32px] items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                  platformMode === 'desktop'
                    ? 'bg-white text-[#0b0c0e]'
                    : 'text-[#9ca3af] hover:text-white'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" />
                <span>Desktop</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      {activeView === 'wireframe' ? (
        <WireframeBoard
          onJumpToScreen={(targetScreen, preferredPlatform) => {
            if (preferredPlatform) {
              setPlatformMode(preferredPlatform);
            }
            setScreen(targetScreen);
            setActiveView('prototype');
          }}
        />
      ) : (
        <main className="bg-dot-grid flex min-h-[calc(100dvh-58px)] flex-col items-center justify-center px-0 py-0 sm:px-6 sm:py-5">
          {/* Compact screen stepper for tablet/small-desktop (< xl) */}
          <div className="mb-3 hidden w-full max-w-[390px] items-center justify-between gap-1 rounded-xl border border-white/[0.08] bg-[#14171c] p-1 sm:flex xl:hidden">
            {SCREEN_NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setScreen(item.id)}
                className={`flex-1 whitespace-nowrap rounded-lg px-2 py-1.5 text-[11px] font-medium transition-colors ${
                  screen === item.id
                    ? 'bg-[#f5b942]/18 text-[#fde68a] ring-1 ring-[#f5b942]/50'
                    : 'text-[#9ca3af] hover:text-white'
                }`}
              >
                {item.index}. {item.label.split(' ')[0]}
              </button>
            ))}
          </div>

          <div className="mx-auto flex w-full max-w-7xl items-center justify-center gap-10">
            {/* Left Reviewer Navigation Rail (xl desktop only) */}
            <aside
              aria-label="Prototype screen navigator"
              className="hidden w-[268px] shrink-0 space-y-4 xl:block"
            >
              <div>
                <p className="text-xs font-medium text-[#f5b942]">4-Screen Prototype Flow</p>
                <p className="mt-1 text-xs leading-relaxed text-[#9ca3af]">
                  Walk through organically inside the phone frame or jump directly to any screen.
                </p>
              </div>

              <div className="space-y-2">
                {SCREEN_NAV_ITEMS.map((item) => {
                  const active = screen === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setScreen(item.id)}
                      className={`flex w-full items-start gap-3 rounded-2xl border p-3 text-left transition-colors ${
                        active
                          ? 'border-[#f5b942]/55 bg-[#14171c] text-white'
                          : 'border-white/[0.07] bg-[#14171c]/55 text-[#cbd5e1] hover:border-white/20 hover:bg-[#14171c]'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                          active
                            ? 'bg-[#f5b942] text-[#0b0c0e]'
                            : 'bg-white/[0.06] text-[#9ca3af]'
                        }`}
                      >
                        {item.icon}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold">
                          <span className="font-mono text-[#f5b942]">{item.index}.</span>{' '}
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#9ca3af]">{item.caption}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Centered 390×844 Phone Frame */}
            <PhoneFrame>
              {screen === 'home' && (
                <HomeScreen
                  platformMode={platformMode}
                  language={language}
                  showCoachmark={showCoachmark}
                  onDismissCoachmark={() => setShowCoachmark(false)}
                  onOpenTutorHub={handleOpenTutorHub}
                  onStartVoiceTutor={handleLaunchTutor}
                  bookmarkedCount={bookmarkedCount}
                  sessionsCount={sessionHistory.length}
                />
              )}

              {screen === 'hub' && (
                <TutorHubScreen
                  language={language}
                  onChangeLanguage={setLanguage}
                  activeTopicId={activeTopicId}
                  topicProgress={topicProgress}
                  sessionHistory={sessionHistory}
                  onBackHome={() => setScreen('home')}
                  onLaunchTutor={handleLaunchTutor}
                />
              )}

              {screen === 'tutor' && (
                <VoiceTutorScreen
                  key={tutorLaunchKey}
                  topicId={activeTopicId}
                  mode={activeMode}
                  language={language}
                  pacing={pacing}
                  quietMode={quietMode}
                  initialPrompt={pendingPrompt}
                  autoListen={pendingAutoListen}
                  onChangeLanguage={setLanguage}
                  onChangePacing={setPacing}
                  onToggleQuietMode={setQuietMode}
                  onChangeTopic={setActiveTopicId}
                  onBackHub={() => setScreen('hub')}
                  onEndSession={handleEndSession}
                />
              )}

              {screen === 'summary' && (
                <SummaryScreen
                  session={currentSummary}
                  language={language}
                  onToggleBookmark={handleToggleBookmark}
                  onUpdateRepeatChoice={handleUpdateRepeatChoice}
                  onUpdateClarityFeedback={handleUpdateClarityFeedback}
                  onStartPracticeQuiz={() =>
                    handleLaunchTutor({
                      topicId: 'calculus-derivative',
                      mode: 'practice',
                      autoListen: false,
                    })
                  }
                  onGoToHub={() => setScreen('hub')}
                />
              )}
            </PhoneFrame>

            {/* Right Reviewer Testing Guide Panel (xl desktop only) */}
            <aside
              aria-label="Interaction testing guide"
              className="hidden w-[268px] shrink-0 space-y-4 xl:block"
            >
              <div className="rounded-2xl border border-white/[0.08] bg-[#14171c] p-4">
                <h2 className="text-xs font-semibold text-white">Platform Trigger Behavior</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#9ca3af]">
                  {platformMode === 'mobile'
                    ? 'Mobile mode is active: quick-tap the mic to jump into voice listening; press and hold for ~450ms (mouse or touch) to fill the gold radial ring and open the 24×7 Tutor popover.'
                    : 'Desktop mode is active: single-click the mic button on Home to immediately open the Voice & 24×7 Tutor dropdown.'}
                </p>
                <p className="mt-2.5 border-t border-white/[0.07] pt-2.5 text-[11px] text-[#7d8594]">
                  Detected device pointer:{' '}
                  <span className="font-mono text-[#cbd5e1]">{detectedPointer}</span>
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#14171c] p-4 space-y-2.5">
                <h2 className="text-xs font-semibold text-white">Active Voice State</h2>
                <dl className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between">
                    <dt className="text-[#9ca3af]">Language Lock</dt>
                    <dd className="font-mono text-[#f5b942]">
                      {LANGUAGE_META[language].label} ({LANGUAGE_META[language].bcp47})
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-[#9ca3af]">Speech Pacing</dt>
                    <dd className="font-mono tabular-nums text-white">
                      {pacing === 1 ? '1.0×' : `${pacing}×`}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between">
                    <dt className="text-[#9ca3af]">Quiet / Library</dt>
                    <dd className="font-medium text-white">{quietMode ? 'Muted (ON)' : 'Audio ON'}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => {
                    setShowCoachmark(true);
                    setPlatformMode('mobile');
                    setScreen('home');
                  }}
                  className="mt-2 inline-flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-[#0b0c0e] px-3 py-1.5 text-[11px] font-medium text-[#cbd5e1] transition-colors hover:border-[#f5b942]/45 hover:text-[#fde68a]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Replay First-Time Coachmark</span>
                </button>
              </div>
            </aside>
          </div>
        </main>
      )}
    </div>
  );
}
