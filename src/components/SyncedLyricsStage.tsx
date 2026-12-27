import { useEffect, useRef, useState } from 'react';
import { AudioWaveform, Check, Languages, Type } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export function SyncedLyricsStage() {
  const { t } = useLanguage();
  const [activeLineIdx, setActiveLineIdx] = useState(1);
  const [showRomanization, setShowRomanization] = useState(true);
  const [showTranslation, setShowTranslation] = useState(true);
  const [shazamState, setShazamState] = useState<'idle' | 'listening' | 'matched'>('idle');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleShazamScan = () => {
    if (shazamState === 'listening') return;
    setShazamState('listening');
    timerRef.current = window.setTimeout(() => {
      setShazamState('matched');
      setActiveLineIdx(0);
    }, 1400);
  };

  const lines = t.lyrics.stage.lines;
  const shazamStatusText =
    shazamState === 'listening'
      ? t.lyrics.stage.shazamListening
      : shazamState === 'matched'
        ? t.lyrics.stage.shazamMatched
        : t.lyrics.stage.shazamIdle;

  return (
    <div
      className="relative w-full overflow-hidden rounded-[16px] border"
      style={{
        backgroundColor: 'var(--surface-card)',
        borderColor: 'var(--border-strong)',
        boxShadow: 'var(--shadow-console)',
      }}
    >
      {/* Subtle Sleeve Tint backdrop strictly inside the lyrics stage (matching VibeMusic player mode) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <img
          src="./assets/covers/cover-tokyo-rain.jpg"
          alt=""
          className="h-full w-full scale-110 object-cover opacity-[0.11] blur-2xl"
        />
      </div>

      {/* Top control bar */}
      <div
        className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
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
            width={32}
            height={32}
            className="h-8 w-8 rounded-[5px] object-cover"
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
      <div className="relative z-10 flex flex-col gap-1.5 p-3 sm:p-5">
        {lines.map((line, idx) => {
          const isActive = idx === activeLineIdx;
          return (
            <button
              key={line.time}
              type="button"
              onClick={() => setActiveLineIdx(idx)}
              className={`${idx === 3 ? 'hidden sm:flex' : 'flex'} w-full items-start gap-3 rounded-[10px] border px-3.5 py-2 sm:py-2.5 text-left transition-colors cursor-pointer`}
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
                  className="text-[16px] sm:text-[19px] leading-snug transition-colors"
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
                      opacity: isActive ? 1 : 0.72,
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

      {/* Interactive Shazam acoustic fingerprint bar */}
      <div
        className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t px-4 py-3"
        style={{
          backgroundColor: 'var(--surface-deep)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          {shazamState === 'matched' ? (
            <Check size={15} strokeWidth={1.75} style={{ color: 'var(--positive)' }} aria-hidden="true" />
          ) : (
            <AudioWaveform
              size={15}
              strokeWidth={1.5}
              style={{ color: shazamState === 'listening' ? 'var(--accent)' : 'var(--text-secondary)' }}
              aria-hidden="true"
            />
          )}
          <div className="min-w-0">
            <p className="truncate text-[12px] font-medium text-[var(--text-primary)]">
              {shazamStatusText}
            </p>
            <p className="font-mono-tabular hidden sm:block text-[11px] text-[var(--text-muted)]">
              {t.lyrics.stage.shazamDetail}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleShazamScan}
          disabled={shazamState === 'listening'}
          className="studio-btn-secondary inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[7px] px-3 text-[12px] font-medium disabled:opacity-60 cursor-pointer"
        >
          <span>
            {shazamState === 'listening'
              ? t.lyrics.stage.shazamButtonListening
              : t.lyrics.stage.shazamButtonIdle}
          </span>
        </button>
      </div>
    </div>
  );
}
