import React from 'react';
import { Wifi, Signal, BatteryFull } from 'lucide-react';

interface PhoneFrameProps {
  children: React.ReactNode;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({ children }) => {
  return (
    <div className="relative mx-auto flex w-full max-w-[390px] flex-col sm:w-[390px]">
      {/* Outer titanium phone shell on tablet/desktop; flush full-bleed feel on narrow mobile */}
      <div className="relative flex h-[calc(100dvh-64px)] w-full flex-col overflow-hidden bg-[#0b0c0e] sm:h-[844px] sm:max-h-[calc(100dvh-104px)] sm:rounded-[44px] sm:border-[6px] sm:border-[#242830] sm:shadow-[0_28px_80px_rgba(0,0,0,0.75),0_0_0_1px_rgba(255,255,255,0.08)]">
        {/* Realistic iOS/Android Status Bar inside 390x844 frame */}
        <div className="relative z-20 flex h-10 shrink-0 items-center justify-between bg-[#0b0c0e] px-6 pt-1 text-[12px] font-semibold tracking-tight text-[#e5e7eb] select-none">
          <span className="font-mono tabular-nums">19:30</span>
          {/* Subtle Dynamic Island notch */}
          <div
            aria-hidden="true"
            className="hidden h-5 w-24 rounded-full bg-[#15181e] ring-1 ring-white/[0.06] sm:block"
          />
          <div className="flex items-center gap-1.5 text-[#d1d5db]">
            <Signal className="h-3.5 w-3.5" />
            <Wifi className="h-3.5 w-3.5" />
            <BatteryFull className="h-4 w-4" />
          </div>
        </div>

        {/* Screen Content */}
        <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden bg-[#0b0c0e]">
          {children}
        </div>

        {/* Bottom Home Indicator Bar */}
        <div className="hidden h-5 shrink-0 items-center justify-center bg-[#0b0c0e] sm:flex">
          <div aria-hidden="true" className="h-1 w-32 rounded-full bg-white/20" />
        </div>
      </div>
    </div>
  );
};
