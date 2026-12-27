import { useState } from 'react';
import { AudioWaveform, Languages, Type } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export function SyncedLyricsStage() {
  const { t } = useLanguage();
  const [activeLineIdx, setActiveLineIdx] = useState(1);
  const [showRomanization, setShowRomanization] = useState(true);
  const [showTranslation, setShowTranslation] = useState(true);

  const lines = t.lyrics.stage.lines;

  return (
    <div
      className="w-full overflow-hidden rounded-[16px] border"
      style={{
        backgroundColor: 'var(--surface-card)',
        borderColor: 'var(--border-hairline)',
        boxShadow: 'var(--shadow-console)',
      }}
    >
      {/* Top control bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
        style={{
          backgroundColor: 'var(--surface-deep)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="flex items-center gap-2.5">
          <img
            src="./assets/covers/cover-tokyo-rain.jpg"
            alt=""
            aria-hidden="true"
            width={28}
            height={28}
            className="h-7 w-7 rounded-[4px] object-cover"
          />
          <div>
            <p className="text-[13px] font-medium leading-tight text-[var(--text-primary)]">
              Yoru no Kaze · Aoi Takahashi
            </p>
            <p className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
              {t.lyrics.stage.sourceLabel}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowRomanization((v) => !v)}
            aria-pressed={showRomanization}
            className="inline-flex h-8 items-center gap-1.5 rounded-[8px] border px-2.5 text-[12px] font-medium transition-colors cursor-pointer"
            style={{
              backgroundColor: showRomanization ? 'var(--accent-muted)' : 'var(--surface-raised)',
              borderColor: showRomanization ? 'var(--accent)' : 'var(--border-hairline)',
              color: showRomanization ? 'var(--text-primary)' : 'var(--text-secondary)',
            }}
          >
            <Type size={13} strokeWidth={1.5} aria-hidden="true" />
            <span>{t.lyrics.stage.romanizeToggle}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowTranslation((v) => !v)}
            aria-pressed={showTranslation}
            className="inline-flex h-8 items-center gap-1.5 rounded-[8px] border px-2.5 text-[12px] font-medium transition-colors cursor-pointer"
            style={{
              backgroundColor: showTranslation ? 'var(--accent-muted)' : 'var(--surface-raised)',
              borderColor: showTranslation ? 'var(--accent)' : 'var(--border-hairline)',
              color: showTranslation ? 'var(--text-primary)' : 'var(--text-secondary)',
            }}
          >
            <Languages size={13} strokeWidth={1.5} aria-hidden="true" />
            <span>{t.lyrics.stage.translateToggle}</span>
          </button>
        </div>
      </div>

      {/* Interactive synced lyric lines */}
      <div className="flex flex-col gap-1 p-2.5 sm:p-4">
        {lines.map((line, idx) => {
          const isActive = idx === activeLineIdx;
          return (
            <button
              key={line.time}
              type="button"
              onClick={() => setActiveLineIdx(idx)}
              className={`${idx === 3 ? 'hidden sm:flex' : 'flex'} w-full items-start gap-3 rounded-[10px] border px-3 py-1.5 sm:py-2 text-left transition-colors cursor-pointer`}
              style={{
                backgroundColor: isActive ? 'var(--surface-raised)' : 'transparent',
                borderColor: isActive ? 'var(--border-strong)' : 'transparent',
              }}
            >
              <span
                className="font-mono-tabular mt-1 shrink-0 text-[11px]"
                style={{ color: isActive ? 'var(--accent)' : 'var(--text-muted)' }}
              >
                {line.time}
              </span>
              <div className="min-w-0 flex-1">
                <p
                  className="text-[15px] sm:text-[17px] leading-snug transition-colors"
                  style={{
                    fontWeight: isActive ? 600 : 500,
                    color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
                  }}
                >
                  {line.original}
                </p>
                {showRomanization && (
                  <p
                    className="mt-0.5 text-[12px] sm:text-[13px]"
                    style={{
                      color: isActive ? 'var(--accent)' : 'var(--text-muted)',
                      opacity: isActive ? 1 : 0.75,
                    }}
                  >
                    {line.romanized}
                  </p>
                )}
                {showTranslation && (
                  <p
                    className="mt-0.5 text-[12px] sm:text-[13px]"
                    style={{
                      color: isActive ? 'var(--text-secondary)' : 'var(--text-muted)',
                      opacity: isActive ? 1 : 0.7,
                    }}
                  >
                    {line.translated}
                  </p>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom Shazam recognition strip */}
      <div
        className="flex items-center justify-between gap-2 border-t px-4 py-2.5"
        style={{
          backgroundColor: 'var(--surface-deep)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="flex items-center gap-2">
          <AudioWaveform size={15} strokeWidth={1.5} style={{ color: 'var(--accent)' }} aria-hidden="true" />
          <span className="text-[12px] font-medium text-[var(--text-primary)]">
            {t.lyrics.stage.shazamReady}
          </span>
        </div>
        <span className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
          {t.lyrics.stage.shazamDetail}
        </span>
      </div>
    </div>
  );
}
