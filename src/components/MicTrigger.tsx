import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AudioLines, GraduationCap, Mic, Sparkles, X } from 'lucide-react';
import { PlatformMode } from '../types/tutor';

interface MicTriggerProps {
  platformMode: PlatformMode;
  isListening: boolean;
  showCoachmark: boolean;
  onDismissCoachmark: () => void;
  onStartVoice: () => void;
  onOpenTutorHub: () => void;
  onTryHinglishTip: () => void;
  forceMenuOpen?: boolean;
  onMenuOpenChange?: (open: boolean) => void;
}

const LONG_PRESS_DURATION_MS = 450;

export const MicTrigger: React.FC<MicTriggerProps> = ({
  platformMode,
  isListening,
  showCoachmark,
  onDismissCoachmark,
  onStartVoice,
  onOpenTutorHub,
  onTryHinglishTip,
  forceMenuOpen,
  onMenuOpenChange,
}) => {
  const [internalMenuOpen, setInternalMenuOpen] = useState(false);
  const [isHolding, setIsHolding] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const pressStartRef = useRef<number>(0);
  const longPressTriggeredRef = useRef<boolean>(false);

  const menuOpen = forceMenuOpen ?? internalMenuOpen;

  const setMenuOpen = useCallback(
    (next: boolean) => {
      setInternalMenuOpen(next);
      onMenuOpenChange?.(next);
    },
    [onMenuOpenChange]
  );

  const cancelHold = useCallback(() => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setIsHolding(false);
    setHoldProgress(0);
  }, []);

  // Close popover when clicking outside or pressing Escape
  useEffect(() => {
    if (!menuOpen) return;
    const handlePointerDownOutside = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    document.addEventListener('pointerdown', handlePointerDownOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDownOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen, setMenuOpen]);

  useEffect(() => {
    return () => cancelHold();
  }, [cancelHold]);

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (platformMode === 'desktop') {
      return;
    }
    if (e.button !== 0 && e.pointerType === 'mouse') {
      return;
    }
    e.preventDefault();
    longPressTriggeredRef.current = false;
    setIsHolding(true);
    pressStartRef.current = performance.now();

    const animateRing = (now: number) => {
      const elapsed = now - pressStartRef.current;
      const ratio = Math.min(1, elapsed / LONG_PRESS_DURATION_MS);
      setHoldProgress(ratio);
      if (ratio < 1) {
        rafRef.current = window.requestAnimationFrame(animateRing);
      }
    };
    rafRef.current = window.requestAnimationFrame(animateRing);

    holdTimerRef.current = window.setTimeout(() => {
      longPressTriggeredRef.current = true;
      setIsHolding(false);
      setHoldProgress(1);
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate(35);
      }
      onDismissCoachmark();
      setMenuOpen(true);
      window.setTimeout(() => setHoldProgress(0), 160);
    }, LONG_PRESS_DURATION_MS);
  };

  const handlePointerUp = () => {
    if (platformMode === 'desktop') return;
    const wasHolding = isHolding;
    const didTriggerLongPress = longPressTriggeredRef.current;
    cancelHold();

    if (wasHolding && !didTriggerLongPress) {
      // Quick tap in Mobile mode starts voice listening immediately
      setMenuOpen(false);
      onStartVoice();
    }
  };

  const handlePointerLeaveOrCancel = () => {
    if (platformMode === 'desktop') return;
    if (!longPressTriggeredRef.current) {
      cancelHold();
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (platformMode === 'desktop') {
      e.preventDefault();
      setMenuOpen(!menuOpen);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (platformMode === 'desktop') {
        setMenuOpen(!menuOpen);
      } else {
        onStartVoice();
      }
    }
  };

  const radius = 21;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - holdProgress);

  return (
    <div ref={containerRef} className="relative flex items-center justify-center">
      {/* One-time subtle coachmark in Mobile mode */}
      {platformMode === 'mobile' && showCoachmark && !menuOpen && !isListening && (
        <div
          role="status"
          className="absolute bottom-[56px] right-0 z-30 flex items-center gap-2 whitespace-nowrap rounded-xl border border-[#f5b942]/45 bg-[#1b1f27] px-3 py-1.5 text-xs font-medium text-[#fde68a] shadow-lg shadow-black/50"
        >
          <span>Hold mic for 24×7 Tutor</span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDismissCoachmark();
            }}
            aria-label="Dismiss coachmark"
            className="rounded p-0.5 text-[#f5b942]/80 hover:bg-white/10 hover:text-[#fde68a] transition-colors"
          >
            <X className="h-3.5 w-3.5" />
          </button>
          <span
            aria-hidden="true"
            className="absolute -bottom-1.5 right-4 h-3 w-3 rotate-45 border-b border-r border-[#f5b942]/45 bg-[#1b1f27]"
          />
        </div>
      )}

      {/* Platform-aware Popover / Dropdown Menu */}
      {menuOpen && (
        <div
          role="menu"
          aria-label="Voice and 24×7 Tutor options"
          className="absolute bottom-[56px] right-0 z-40 w-[264px] overflow-hidden rounded-2xl border border-[#f5b942]/30 bg-[#14171c]/98 p-2 shadow-2xl shadow-black/80 backdrop-blur-md"
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setMenuOpen(false);
              onStartVoice();
            }}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-[#f3f4f6] transition-colors hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b942]"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-[#e5e7eb]">
              <AudioLines className="h-4 w-4" />
            </span>
            <span className="flex-1">Start Voice</span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setMenuOpen(false);
              onDismissCoachmark();
              onOpenTutorHub();
            }}
            className="mt-1 flex w-full items-center gap-3 rounded-xl border border-[#f5b942]/50 bg-[#f5b942]/[0.13] px-3 py-2.5 text-left text-sm font-semibold text-[#fef3c7] transition-colors hover:bg-[#f5b942]/[0.2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b942]"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f5b942]/20 text-[#f5b942]">
              <GraduationCap className="h-4 w-4" />
            </span>
            <span className="flex-1 whitespace-nowrap">24×7 Tutor</span>
            <span className="shrink-0 rounded-md bg-[#f5b942] px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-[#0b0c0e]">
              NEW
            </span>
          </button>

          <div className="mt-2 border-t border-white/[0.07] pt-2">
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setMenuOpen(false);
                onDismissCoachmark();
                onTryHinglishTip();
              }}
              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[11px] text-[#a1a8b5] transition-colors hover:bg-white/[0.05] hover:text-[#e5e7eb]"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#f5b942]" />
              <span className="truncate">
                <strong className="font-medium text-[#e5e7eb]">Quick Voice Tip:</strong> Try Hinglish or Hindi
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Main 44x44px Mic Button with Radial Hold Ring */}
      <button
        type="button"
        aria-label={
          platformMode === 'mobile'
            ? 'Tap to start voice, hold for 24×7 Tutor menu'
            : 'Open voice and 24×7 Tutor menu'
        }
        aria-expanded={menuOpen}
        aria-haspopup="menu"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerLeaveOrCancel}
        onPointerCancel={handlePointerLeaveOrCancel}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        onContextMenu={(e) => e.preventDefault()}
        className={`relative flex h-11 w-11 shrink-0 select-none items-center justify-center rounded-full transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5b942] ${
          isHolding
            ? 'scale-110 bg-[#f5b942] text-[#0b0c0e]'
            : isListening
            ? 'bg-[#f5b942] text-[#0b0c0e] shadow-[0_0_20px_rgba(245,185,66,0.45)]'
            : menuOpen
            ? 'bg-[#f5b942]/20 text-[#f5b942] ring-1 ring-[#f5b942]/60'
            : 'bg-[#f3f4f6] text-[#0b0c0e] hover:bg-white'
        }`}
      >
        {/* Radial SVG hold progress ring (~450ms) */}
        {platformMode === 'mobile' && (isHolding || holdProgress > 0) && (
          <svg
            aria-hidden="true"
            viewBox="0 0 48 48"
            className="pointer-events-none absolute -inset-1.5 h-[56px] w-[56px] -rotate-90"
          >
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="rgba(245,185,66,0.22)"
              strokeWidth="3"
            />
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="#f5b942"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
            />
          </svg>
        )}

        <Mic className="h-[18px] w-[18px]" strokeWidth={2.2} />
      </button>
    </div>
  );
};
