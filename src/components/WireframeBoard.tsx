import React, { useState } from 'react';
import {
  ArrowRight,
  GraduationCap,
  Layers,
  Lock,
  Mic,
  ShieldCheck,
  VolumeX,
} from 'lucide-react';
import { MILESTONE_2_BARRIERS } from '../data/mockTutorData';
import { PlatformMode, PrototypeScreen } from '../types/tutor';

interface WireframeBoardProps {
  onJumpToScreen: (screen: PrototypeScreen, preferredPlatform?: PlatformMode) => void;
}

interface CalloutItem {
  num: number;
  title: string;
  detail: string;
  screen: PrototypeScreen;
  platformHint?: PlatformMode;
}

const BOARD_A_CALLOUTS: CalloutItem[] = [
  {
    num: 1,
    title: 'Long-Press Trigger (Mobile)',
    detail:
      'Holding the mic for ~450ms animates a radial gold hold ring with haptic feedback and opens the popover menu; a single quick tap starts instant voice.',
    screen: 'home',
    platformHint: 'mobile',
  },
  {
    num: 2,
    title: 'Web Click Dropdown (Desktop)',
    detail:
      'In Desktop mode, a single click on the mic immediately reveals the dropdown with Start Voice and 24×7 Tutor (NEW).',
    screen: 'home',
    platformHint: 'desktop',
  },
  {
    num: 3,
    title: '24×7 Tutor Discovery',
    detail:
      'Warm gold (#f5b942) accent surface + NEW badge plus a one-time "Hold mic for 24×7 Tutor" coachmark solves low discovery among students.',
    screen: 'home',
  },
  {
    num: 4,
    title: 'Persistent Language Lock',
    detail:
      'EN | Hinglish | हिंदी locks SpeechRecognition to en-IN / hi-IN so replies never drift back to English after Hindi or Hinglish doubts.',
    screen: 'hub',
  },
  {
    num: 5,
    title: 'Inline DPDPA 2023 Strip',
    detail:
      'Non-blocking privacy strip inside the Tutor Hub directly addresses the 16.7% student privacy anxiety without interrupting flow with a modal.',
    screen: 'hub',
  },
  {
    num: 6,
    title: '2×2 Learning Modes & Resume Card',
    detail:
      'Maps directly to top Indian student study jobs: Concept (56.7%), Homework (43.3%), Mock Test (40%), and rapid Practice flashcards.',
    screen: 'hub',
  },
];

const BOARD_B_CALLOUTS: CalloutItem[] = [
  {
    num: 1,
    title: 'Glowing Voice Orb',
    detail:
      'Reactive audio orb signals listening, thinking, and speaking states; tapping interrupts tutor playback immediately.',
    screen: 'tutor',
  },
  {
    num: 2,
    title: 'Math & Concept Blackboard',
    detail:
      'Visual step-by-step chalkboard defaulting to "Linear equations: 2x - 5 = 9; solve for x" grounds spoken doubts in readable equations.',
    screen: 'tutor',
  },
  {
    num: 3,
    title: 'Editable Live Transcript',
    detail:
      'Fixes the 26.7% accuracy barrier by streaming interim + final STT into an editable box so students can correct accent or Hinglish slips.',
    screen: 'tutor',
  },
  {
    num: 4,
    title: 'Quiet / Library Mode',
    detail:
      'Addresses the 23.3% public embarrassment barrier by muting speechSynthesis immediately while keeping blackboard steps and text captions visible.',
    screen: 'tutor',
  },
  {
    num: 5,
    title: 'Speech Pacing Chips',
    detail:
      'Addresses the 10% lack-of-control barrier with 0.75× | 1.0× | 1.25× speed controls wired directly to speechSynthesis.rate.',
    screen: 'tutor',
  },
  {
    num: 6,
    title: 'Automated Study Recap',
    detail:
      'Generates instant key takeaways with verification checks, one-tap Study Hub bookmarking, and downloadable revision notes.',
    screen: 'summary',
  },
  {
    num: 7,
    title: '1-Question Voice Check',
    detail:
      'Measures repeat voice intent (Definitely will / Maybe, if quiet / Prefer typing) plus a one-tap voice reply prompt.',
    screen: 'summary',
  },
  {
    num: 8,
    title: 'Voice Clarity & Accent Feedback',
    detail:
      'Captures Clear, Accent miss, or Language switch issue signals right after each session to close the Indian accent accuracy loop.',
    screen: 'summary',
  },
  {
    num: 9,
    title: 'Actionable Next Step',
    detail:
      'Warm gold primary CTA transitions students straight into a Practice Quiz or back to the 24×7 Study Hub with updated progress.',
    screen: 'summary',
  },
];

export const WireframeBoard: React.FC<WireframeBoardProps> = ({ onJumpToScreen }) => {
  const [boardTab, setBoardTab] = useState<'interactive' | 'reference'>('interactive');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <div className="bg-dot-grid min-h-[calc(100dvh-60px)] bg-[#0b0c0e] px-4 py-8 text-[#f3f4f6] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-10">
        {/* Header & Board Sub-View Switcher */}
        <section className="flex flex-col gap-5 border-b border-white/[0.08] pb-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#f5b942]">
              Milestone 2 Research Synthesis · Milestone 3 Wireframe Spec · Target: Indian Students (18–22 CBSE / College)
            </p>
            <h1 className="mt-2 text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl">
              ChatGPT Mobile India — 24×7 Voice Tutor Annotated Wireframe Board
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#9ca3af]">
              Every interaction below maps directly to student voice adoption barriers uncovered in Milestone 2. Click any barrier card or wireframe callout to jump straight into that live screen.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Wireframe board display mode"
            className="inline-flex shrink-0 self-start rounded-xl border border-white/10 bg-[#14171c] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={boardTab === 'interactive'}
              onClick={() => setBoardTab('interactive')}
              className={`min-h-[38px] whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                boardTab === 'interactive'
                  ? 'bg-[#f5b942] text-[#0b0c0e]'
                  : 'text-[#cbd5e1] hover:text-white'
              }`}
            >
              Interactive Callout Board
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={boardTab === 'reference'}
              onClick={() => setBoardTab('reference')}
              className={`min-h-[38px] whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                boardTab === 'reference'
                  ? 'bg-[#f5b942] text-[#0b0c0e]'
                  : 'text-[#cbd5e1] hover:text-white'
              }`}
            >
              Milestone 3 Concept Sheets
            </button>
          </div>
        </section>

        {/* Section 1: Milestone 2 Research Barriers Matrix */}
        <section aria-labelledby="m2-barriers-heading" className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="m2-barriers-heading" className="text-lg font-semibold text-white">
              01. Milestone 2 Student Barriers Mapped to Product Solutions
            </h2>
            <span className="text-xs text-[#9ca3af]">
              5 core adoption blockers · Indian college &amp; Class 12 survey
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
            {MILESTONE_2_BARRIERS.map((barrier) => (
              <article
                key={barrier.id}
                className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#14171c] p-4 transition-colors hover:border-[#f5b942]/45"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-2xl font-semibold tabular-nums text-[#f5b942]">
                      {barrier.percentage}
                    </span>
                    <span className="text-[11px] text-[#9ca3af]">barrier share</span>
                  </div>

                  {/* Proportional severity bar */}
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#242934]">
                    <div
                      className="h-full rounded-full bg-[#f5b942]"
                      style={{ width: `${Math.min(100, barrier.numericValue)}%` }}
                    />
                  </div>

                  <h3 className="mt-3 text-sm font-semibold text-white">{barrier.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#9ca3af]">
                    {barrier.studentContext}
                  </p>

                  <div className="mt-3 border-t border-white/[0.07] pt-3">
                    <p className="text-[11px] font-medium text-[#fde68a]">Wireframe Fix</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#cbd5e1]">
                      {barrier.designFix}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onJumpToScreen(barrier.targetScreen)}
                  className="mt-4 inline-flex min-h-[36px] items-center justify-between rounded-xl border border-white/10 bg-[#0b0c0e] px-3 py-1.5 text-[11px] font-medium text-[#e5e7eb] transition-colors hover:border-[#f5b942]/50 hover:text-[#fde68a]"
                >
                  <span className="truncate">{barrier.targetScreenLabel}</span>
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5 shrink-0 text-[#f5b942]" />
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* Section 2: Interactive Callout Wireframe Boards OR Original Concept Art */}
        {boardTab === 'interactive' ? (
          <div className="space-y-10">
            {/* Board A: Discovery & 24x7 Tutor Hub (Screens 1 & 2) */}
            <section className="rounded-3xl border border-white/[0.08] bg-[#14171c]/90 p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] pb-4">
                <div>
                  <h2 className="text-lg font-semibold text-white">
                    02. Discovery &amp; 24×7 Tutor Hub (Screens 1 &amp; 2)
                  </h2>
                  <p className="mt-0.5 text-xs text-[#9ca3af]">
                    Mobile long-press &amp; Desktop dropdown entry · Persistent Language Lock · DPDPA 2023 banner
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onJumpToScreen('home', 'mobile')}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-white/10 bg-[#0b0c0e] px-3 py-1.5 text-xs font-medium text-[#e5e7eb] hover:border-[#f5b942]/50 hover:text-[#fde68a]"
                  >
                    <span>Test Screen 1</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#f5b942]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onJumpToScreen('hub')}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[#f5b942]/45 bg-[#f5b942]/12 px-3 py-1.5 text-xs font-medium text-[#fde68a] hover:bg-[#f5b942]/20"
                  >
                    <span>Test Screen 2</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#f5b942]" />
                  </button>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Schematic Mini-Frames for Screen 1 & Screen 2 */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
                  {/* Wireframe Card: Screen 1 */}
                  <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b0c0e] p-4">
                    <div>
                      <div className="flex items-center justify-between text-[11px] text-[#9ca3af]">
                        <span className="font-semibold text-white">Screen 1 · Home &amp; Discovery</span>
                        <span className="font-mono">390×844</span>
                      </div>
                      <div className="mt-4 rounded-xl border border-dashed border-white/10 p-3 text-center">
                        <p className="text-xs font-semibold text-white">What&apos;s on your mind today?</p>
                        <p className="mt-1 text-[11px] text-[#7d8594]">
                          Quick actions + First-week student chips
                        </p>
                      </div>
                    </div>

                    {/* Popover Schematic */}
                    <div className="mt-4 space-y-2">
                      <div className="rounded-xl border border-[#f5b942]/40 bg-[#14171c] p-2.5 text-xs">
                        <div className="flex items-center justify-between text-[#cbd5e1]">
                          <span>Start Voice</span>
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#f5b942] font-mono text-[10px] font-bold text-[#0b0c0e]">
                            2
                          </span>
                        </div>
                        <div className="mt-1.5 flex items-center justify-between rounded-lg border border-[#f5b942]/50 bg-[#f5b942]/15 px-2 py-1.5 text-[#fde68a]">
                          <span className="flex items-center gap-1.5 font-semibold">
                            <GraduationCap className="h-3.5 w-3.5 text-[#f5b942]" />
                            24×7 Tutor
                          </span>
                          <span className="flex items-center gap-1">
                            <span className="rounded bg-[#f5b942] px-1 py-0.5 text-[9px] font-bold text-[#0b0c0e]">
                              NEW
                            </span>
                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#f5b942] font-mono text-[10px] font-bold text-[#0b0c0e]">
                              3
                            </span>
                          </span>
                        </div>
                        <p className="mt-1.5 text-[10px] text-[#9ca3af]">
                          Quick Voice Tip: Try Hinglish or Hindi
                        </p>
                      </div>

                      <div className="flex items-center justify-between rounded-full border border-white/10 bg-[#14171c] px-3 py-2 text-xs text-[#7d8594]">
                        <span>+ Ask ChatGPT</span>
                        <span className="flex items-center gap-1.5">
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#f5b942] font-mono text-[10px] font-bold text-[#0b0c0e]">
                            1
                          </span>
                          <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#f5b942] bg-[#f3f4f6] text-[#0b0c0e]">
                            <Mic className="h-3.5 w-3.5" />
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Wireframe Card: Screen 2 */}
                  <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b0c0e] p-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-[11px] text-[#9ca3af]">
                        <span className="font-semibold text-white">Screen 2 · 24×7 Tutor Hub</span>
                        <span className="font-mono">390×844</span>
                      </div>

                      {/* Language lock schematic */}
                      <div className="flex items-center justify-between rounded-xl border border-[#f5b942]/35 bg-[#14171c] px-2.5 py-2 text-[11px]">
                        <span className="text-[#fde68a]">EN | Hinglish | हिंदी</span>
                        <span className="flex items-center gap-1 text-[#f5b942]">
                          <Lock className="h-3 w-3" />
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#f5b942] font-mono text-[10px] font-bold text-[#0b0c0e]">
                            4
                          </span>
                        </span>
                      </div>

                      {/* Resume card schematic */}
                      <div className="rounded-xl border border-white/10 bg-[#14171c] p-2.5 text-[11px]">
                        <p className="font-semibold text-white">Linear Equations: 2x - 5 = 9</p>
                        <div className="mt-1.5 h-1.5 w-full rounded-full bg-[#242934]">
                          <div className="h-full w-[65%] rounded-full bg-[#f5b942]" />
                        </div>
                      </div>

                      {/* 2x2 grid schematic */}
                      <div className="relative grid grid-cols-2 gap-1.5 text-[10px] text-[#cbd5e1]">
                        <div className="rounded-lg border border-white/10 bg-[#14171c] p-2">Mock Test</div>
                        <div className="rounded-lg border border-white/10 bg-[#14171c] p-2">Homework</div>
                        <div className="rounded-lg border border-white/10 bg-[#14171c] p-2">Concept</div>
                        <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#14171c] p-2">
                          <span>Practice</span>
                          <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#f5b942] font-mono text-[9px] font-bold text-[#0b0c0e]">
                            6
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* DPDPA strip schematic */}
                    <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#14171c] px-2.5 py-2 text-[10px] text-[#cbd5e1]">
                      <span className="flex items-center gap-1.5">
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#f5b942]" />
                        DPDPA 2023 Secure · Inline
                      </span>
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f5b942] font-mono text-[10px] font-bold text-[#0b0c0e]">
                        5
                      </span>
                    </div>
                  </div>
                </div>

                {/* Numbered Interaction Callouts 1-6 */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-6">
                  {BOARD_A_CALLOUTS.map((item) => (
                    <button
                      key={item.num}
                      type="button"
                      onClick={() => onJumpToScreen(item.screen, item.platformHint)}
                      className="flex flex-col items-start rounded-2xl border border-white/[0.08] bg-[#0b0c0e] p-3.5 text-left transition-colors hover:border-[#f5b942]/50"
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="flex items-center gap-2">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#f5b942] font-mono text-xs font-bold text-[#0b0c0e]">
                            {item.num}
                          </span>
                          <span className="text-xs font-semibold text-white">{item.title}</span>
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#7d8594]" />
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#9ca3af]">{item.detail}</p>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Board B: Active Voice Tutor & Post-Session Summary (Screens 3 & 4) */}
            <section className="rounded-3xl border border-white/[0.08] bg-[#14171c]/90 p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] pb-4">
                <div>
                  <h2 className="text-lg font-semibold text-white">
                    03. Active Voice Tutor &amp; Post-Session Summary (Screens 3 &amp; 4)
                  </h2>
                  <p className="mt-0.5 text-xs text-[#9ca3af]">
                    Live blackboard &amp; editable STT · Quiet / Library Mode · Pacing control · Study recap &amp; repeat-usage check
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onJumpToScreen('tutor')}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-white/10 bg-[#0b0c0e] px-3 py-1.5 text-xs font-medium text-[#e5e7eb] hover:border-[#f5b942]/50 hover:text-[#fde68a]"
                  >
                    <span>Test Screen 3</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#f5b942]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onJumpToScreen('summary')}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[#f5b942]/45 bg-[#f5b942]/12 px-3 py-1.5 text-xs font-medium text-[#fde68a] hover:bg-[#f5b942]/20"
                  >
                    <span>Test Screen 4</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#f5b942]" />
                  </button>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Schematic Mini-Frames for Screen 3 & Screen 4 */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
                  {/* Wireframe Card: Screen 3 */}
                  <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b0c0e] p-4">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between text-[11px] text-[#9ca3af]">
                        <span className="font-semibold text-white">Screen 3 · Voice Tutor</span>
                        <span className="font-mono">390×844</span>
                      </div>

                      <div className="flex items-center justify-center gap-2 py-2">
                        <div className="h-12 w-12 rounded-full border border-white/40 bg-gradient-to-br from-white via-[#cbd5e1] to-[#475569] shadow-[0_0_24px_rgba(255,255,255,0.22)]" />
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#f5b942] font-mono text-[10px] font-bold text-[#0b0c0e]">
                          1
                        </span>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-[#14171c] p-2.5 font-mono text-[10px] text-[#e2e8f0]">
                        <div className="flex items-center justify-between">
                          <span className="text-[#fde68a]">2x - 5 = 9; solve for x</span>
                          <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#f5b942] font-bold text-[#0b0c0e]">
                            2
                          </span>
                        </div>
                        <p className="mt-1 text-[#9ca3af]">Step 1: 2x = 14 → x = 7</p>
                      </div>

                      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#14171c] px-2.5 py-2 text-[10px] text-[#cbd5e1]">
                        <span>Live Transcript (Editable)</span>
                        <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#f5b942] font-mono font-bold text-[#0b0c0e]">
                          3
                        </span>
                      </div>

                      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#14171c] px-2.5 py-1.5 text-[10px] text-[#cbd5e1]">
                        <span className="flex items-center gap-1.5">
                          <VolumeX className="h-3 w-3" />
                          Quiet / Library Mode
                        </span>
                        <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#f5b942] font-mono font-bold text-[#0b0c0e]">
                          4
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-[10px] text-[#9ca3af]">
                        <span>Pacing: 0.75× | 1.0× | 1.25×</span>
                        <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#f5b942] font-mono font-bold text-[#0b0c0e]">
                          5
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Wireframe Card: Screen 4 */}
                  <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b0c0e] p-4">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between text-[11px] text-[#9ca3af]">
                        <span className="font-semibold text-white">Screen 4 · Summary</span>
                        <span className="font-mono">390×844</span>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-[#14171c] p-2.5 text-[10px]">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-white">Study Recap</span>
                          <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#f5b942] font-mono font-bold text-[#0b0c0e]">
                            6
                          </span>
                        </div>
                        <p className="mt-1 text-[#9ca3af]">2x - 5 = 9 → x = 7 · Bookmark &amp; Notes</p>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-[#14171c] p-2.5 text-[10px]">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-white">1-Question Voice Check</span>
                          <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#f5b942] font-mono font-bold text-[#0b0c0e]">
                            7
                          </span>
                        </div>
                        <p className="mt-1 text-[#9ca3af]">Repeat intent + tap &amp; say feedback</p>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-[#14171c] p-2.5 text-[10px]">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-white">Voice Clarity Feedback</span>
                          <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#f5b942] font-mono font-bold text-[#0b0c0e]">
                            8
                          </span>
                        </div>
                        <p className="mt-1 text-[#9ca3af]">Clear / Accent miss / Language switch</p>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between rounded-xl bg-[#f5b942] px-2.5 py-2 text-[10px] font-bold text-[#0b0c0e]">
                      <span>Start Practice Quiz</span>
                      <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#0b0c0e] font-mono text-[#f5b942]">
                        9
                      </span>
                    </div>
                  </div>
                </div>

                {/* Numbered Interaction Callouts 1-9 */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:col-span-7">
                  {BOARD_B_CALLOUTS.map((item) => (
                    <button
                      key={item.num}
                      type="button"
                      onClick={() => onJumpToScreen(item.screen)}
                      className="flex flex-col items-start rounded-2xl border border-white/[0.08] bg-[#0b0c0e] p-3 text-left transition-colors hover:border-[#f5b942]/50"
                    >
                      <div className="flex w-full items-center justify-between gap-1.5">
                        <span className="flex items-center gap-2">
                          <span className="flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-full bg-[#f5b942] font-mono text-[11px] font-bold text-[#0b0c0e]">
                            {item.num}
                          </span>
                          <span className="text-xs font-semibold text-white">{item.title}</span>
                        </span>
                      </div>
                      <p className="mt-2 text-[11.5px] leading-relaxed text-[#9ca3af]">
                        {item.detail}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </section>
          </div>
        ) : (
          /* Attached Milestone 3 Concept Reference Sheets */
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {[
              {
                id: 'sheet-1',
                title: 'Milestone 3 Sheet A · Home Discovery & 24×7 Tutor Hub',
                src: '/assets/aistudio/Gemini_Generated_Image_b4b6235072aff99d_cf73ebea.png',
                screen: 'home' as PrototypeScreen,
              },
              {
                id: 'sheet-2',
                title: 'Milestone 3 Sheet B · Active Voice Tutor & Post-Session Summary',
                src: '/assets/aistudio/Gemini_Generated_Image_b4b6235072aff99d__1__24ac3475.png',
                screen: 'tutor' as PrototypeScreen,
              },
            ].map((sheet) => (
              <figure
                key={sheet.id}
                className="overflow-hidden rounded-3xl border border-white/10 bg-[#14171c]"
              >
                <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-3.5">
                  <figcaption className="text-sm font-semibold text-white">{sheet.title}</figcaption>
                  <button
                    type="button"
                    onClick={() => onJumpToScreen(sheet.screen)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#f5b942] hover:underline"
                  >
                    <span>Open live</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                {!failedImages[sheet.id] ? (
                  <img
                    src={sheet.src}
                    alt={sheet.title}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [sheet.id]: true,
                      }))
                    }
                    className="w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-video flex-col items-center justify-center gap-2 bg-[#0b0c0e] p-6 text-center">
                    <Layers className="h-8 w-8 text-[#f5b942]" />
                    <p className="text-sm font-medium text-white">{sheet.title}</p>
                    <p className="text-xs text-[#9ca3af]">
                      Switch to the Interactive Callout Board tab above to inspect every wireframe callout.
                    </p>
                  </div>
                )}
              </figure>
            ))}
          </section>
        )}
      </div>
    </div>
  );
};
