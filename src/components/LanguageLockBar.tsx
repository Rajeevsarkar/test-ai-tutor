import React, { useState } from 'react';
import { Lock } from 'lucide-react';
import { LANGUAGE_META } from '../data/mockTutorData';
import { LanguageLock } from '../types/tutor';

interface LanguageLockBarProps {
  language: LanguageLock;
  onChange: (lang: LanguageLock) => void;
  compact?: boolean;
}

const LANGUAGES: LanguageLock[] = ['en', 'hinglish', 'hi'];

export const LanguageLockBar: React.FC<LanguageLockBarProps> = ({
  language,
  onChange,
  compact = false,
}) => {
  const [showInfo, setShowInfo] = useState(false);

  if (compact) {
    return (
      <div
        role="group"
        aria-label="Persistent language lock"
        className="inline-flex items-center rounded-lg border border-white/10 bg-[#14171c] p-0.5"
      >
        {LANGUAGES.map((lang) => {
          const active = language === lang;
          return (
            <button
              key={lang}
              type="button"
              onClick={() => onChange(lang)}
              aria-pressed={active}
              className={`whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
                active
                  ? 'bg-[#f5b942]/20 text-[#f5b942] ring-1 ring-[#f5b942]/60'
                  : 'text-[#9ca3af] hover:text-[#e5e7eb]'
              }`}
            >
              {LANGUAGE_META[lang].label}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <div
          role="group"
          aria-label="Persistent language lock selector"
          className="inline-flex items-center rounded-xl border border-white/10 bg-[#14171c] p-1"
        >
          {LANGUAGES.map((lang) => {
            const active = language === lang;
            return (
              <button
                key={lang}
                type="button"
                onClick={() => onChange(lang)}
                aria-pressed={active}
                className={`min-h-[34px] whitespace-nowrap rounded-lg px-3 py-1 text-xs font-medium transition-colors ${
                  active
                    ? 'border border-[#f5b942]/70 bg-[#f5b942]/15 text-[#fde68a]'
                    : 'border border-transparent text-[#9ca3af] hover:text-[#e5e7eb]'
                }`}
              >
                {LANGUAGE_META[lang].label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setShowInfo((prev) => !prev)}
          aria-expanded={showInfo}
          className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap rounded-lg px-2 py-1 text-xs font-medium text-[#f5b942] transition-colors hover:bg-[#f5b942]/10"
        >
          <Lock className="h-3.5 w-3.5 shrink-0" />
          <span>Language Lock</span>
        </button>
      </div>

      {showInfo && (
        <p className="rounded-lg border border-[#f5b942]/25 bg-[#14171c] px-3 py-2 text-[11px] leading-relaxed text-[#cbd5e1]">
          {LANGUAGE_META[language].lockDescription} Speech recognition stays locked to{' '}
          <span className="font-mono text-[#f5b942]">{LANGUAGE_META[language].bcp47}</span>.
        </p>
      )}
    </div>
  );
};
