import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AudioWaveform, Check, Languages, Type } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { IconMorph, STUDIO_EASE, STUDIO_SPRING } from '../motion/primitives';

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
    }, 1500);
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
      className="interactive-surface relative w-full overflow-hidden rounded-[16px] border"
      style={{
        backgroundColor: 'var(--surface-card)',
        borderColor: 'var(--border-strong)',
        boxShadow: 'var(--shadow-console)',
      }}
    >
      {/* Subtle Sleeve Tint backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <img
          src="./assets/covers/cover-tokyo-rain.jpg"
          alt=""
          className="h-full w-full scale-110 object-cover opacity-[0.11] blur-2xl"
        />
      </div>

      {/* Top control bar */}
      <div
        className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b px-4 py-3"
        style={{
          backgroundColor: 'var(--surface-deep)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <img
            src="./assets/covers/cover-tokyo-rain.jpg"
            alt=""
            aria-hidden="true"
            width={32}
            height={32}
            className="h-8 w-8 shrink-0 rounded-[5px] object-cover"
          />
          <div className="min-w-0">
            <p className="truncate text-[13px] font-medium leading-tight text-[var(--text-primary)]">
              Yoru no Kaze · Aoi Takahashi
            </p>
            <p className="font-mono-tabular truncate text-[11px] text-[var(--text-muted)]">
              {t.lyrics.stage.sourceLabel}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:flex shrink-0 items-center gap-2 sm:gap-1.5">
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowRomanization((v) => !v)}
            aria-pressed={showRomanization}
            className="inline-flex min-h-[40px] sm:min-h-0 sm:h-8 items-center justify-center gap-1.5 rounded-[8px] border px-2.5 text-[12px] font-medium transition-colors cursor-pointer"
            style={{
              backgroundColor: showRomanization ? 'var(--accent-muted)' : 'var(--surface-raised)',
              borderColor: showRomanization ? 'var(--accent)' : 'var(--border-hairline)',
              color: showRomanization ? 'var(--text-primary)' : 'var(--text-secondary)',
            }}
          >
            <Type size={13} strokeWidth={1.5} aria-hidden="true" />
            <span className="truncate">{t.lyrics.stage.romanizeToggle}</span>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowTranslation((v) => !v)}
            aria-pressed={showTranslation}
            className="inline-flex min-h-[40px] sm:min-h-0 sm:h-8 items-center justify-center gap-1.5 rounded-[8px] border px-2.5 text-[12px] font-medium transition-colors cursor-pointer"
            style={{
              backgroundColor: showTranslation ? 'var(--accent-muted)' : 'var(--surface-raised)',
              borderColor: showTranslation ? 'var(--accent)' : 'var(--border-hairline)',
              color: showTranslation ? 'var(--text-primary)' : 'var(--text-secondary)',
            }}
          >
            <Languages size={13} strokeWidth={1.5} aria-hidden="true" />
            <span className="truncate">{t.lyrics.stage.translateToggle}</span>
          </motion.button>
        </div>
      </div>

      {/* Interactive synced lyric lines with gliding active highlight */}
      <div className="relative z-10 flex flex-col gap-1.5 p-3 sm:p-5">
        {lines.map((line, idx) => {
          const isActive = idx === activeLineIdx;
          return (
            <motion.button
              key={line.time}
              type="button"
              whileTap={{ scale: 0.99 }}
              onClick={() => setActiveLineIdx(idx)}
              className="relative flex w-full items-start gap-2.5 sm:gap-3 rounded-[10px] px-3 sm:px-3.5 py-2.5 text-left transition-colors cursor-pointer"
            >
              {isActive && (
                <motion.span
                  layoutId="active-lyric-bg"
                  transition={STUDIO_SPRING}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[10px] border"
                  style={{
                    backgroundColor: 'var(--surface-raised)',
                    borderColor: 'var(--border-strong)',
                  }}
                />
              )}
              <span
                className="font-mono-tabular relative z-10 mt-1 shrink-0 text-[11px] transition-colors"
                style={{ color: isActive ? 'var(--accent)' : 'var(--text-muted)' }}
              >
                {line.time}
              </span>
              <div className="relative z-10 min-w-0 flex-1">
                <p
                  className="text-[16px] sm:text-[19px] leading-snug transition-colors duration-200"
                  style={{
                    fontWeight: isActive ? 600 : 500,
                    color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
                  }}
                >
                  {line.original}
                </p>

                <AnimatePresence initial={false}>
                  {showRomanization && (
                    <motion.p
                      key="rom"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: isActive ? 1 : 0.75, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2, ease: STUDIO_EASE }}
                      className="overflow-hidden text-[12px] sm:text-[13px]"
                      style={{ color: isActive ? 'var(--accent)' : 'var(--text-muted)' }}
                    >
                      <span className="block pt-0.5">{line.romanized}</span>
                    </motion.p>
                  )}
                </AnimatePresence>

                <AnimatePresence initial={false}>
                  {showTranslation && (
                    <motion.p
                      key="tr"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: isActive ? 1 : 0.72, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2, ease: STUDIO_EASE }}
                      className="overflow-hidden text-[12px] sm:text-[13px]"
                      style={{ color: isActive ? 'var(--text-secondary)' : 'var(--text-muted)' }}
                    >
                      <span className="block pt-0.5">{line.translated}</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Interactive Shazam acoustic scanner with concentric ripple rings */}
      <div
        className="relative z-10 flex flex-col min-[420px]:flex-row min-[420px]:items-center justify-between gap-3 border-t px-4 py-3"
        style={{
          backgroundColor: 'var(--surface-deep)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="flex min-w-0 items-center gap-3">
          <div className="relative flex h-7 w-7 shrink-0 items-center justify-center">
            {shazamState === 'listening' && (
              <>
                <span aria-hidden="true" className="shazam-ripple-ring" />
                <span
                  aria-hidden="true"
                  className="shazam-ripple-ring"
                  style={{ animationDelay: '0.45s' }}
                />
              </>
            )}
            <IconMorph iconKey={shazamState}>
              {shazamState === 'matched' ? (
                <Check size={16} strokeWidth={2} style={{ color: 'var(--positive)' }} aria-hidden="true" />
              ) : (
                <AudioWaveform
                  size={16}
                  strokeWidth={1.5}
                  style={{
                    color: shazamState === 'listening' ? 'var(--accent)' : 'var(--text-secondary)',
                  }}
                  aria-hidden="true"
                />
              )}
            </IconMorph>
          </div>
          <div className="min-w-0">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={shazamState}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: STUDIO_EASE }}
                className="text-[12px] font-medium leading-snug text-[var(--text-primary)]"
              >
                {shazamStatusText}
              </motion.p>
            </AnimatePresence>
            <p className="font-mono-tabular mt-0.5 text-[11px] text-[var(--text-muted)]">
              {t.lyrics.stage.shazamDetail}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleShazamScan}
          disabled={shazamState === 'listening'}
          className="studio-btn-secondary inline-flex min-h-[40px] sm:min-h-0 sm:h-8 w-full min-[420px]:w-auto shrink-0 items-center justify-center gap-1.5 rounded-[7px] px-3.5 text-[12px] font-medium disabled:opacity-60 cursor-pointer"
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
