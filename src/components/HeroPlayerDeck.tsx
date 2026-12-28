import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Disc3, Pause, Play, SkipBack, SkipForward, SlidersHorizontal, Volume2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { IconMorph, LiveEqBars, STUDIO_EASE, STUDIO_SPRING } from '../motion/primitives';

function formatTime(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

interface HeroPlayerDeckProps {
  isActive: boolean;
}

export function HeroPlayerDeck({ isActive }: HeroPlayerDeckProps) {
  const { t } = useLanguage();
  const tracks = t.hero.player.tracks;
  const [trackIdx, setTrackIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(84);

  const track = tracks[trackIdx] ?? tracks[0];
  const nextTrack = tracks[(trackIdx + 1) % tracks.length];
  const progressPct = Math.min(100, (elapsed / track.durationSec) * 100);
  const activelyPlaying = isPlaying && isActive;

  useEffect(() => {
    if (!activelyPlaying) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setElapsed((prev) => {
        if (prev + 1 >= track.durationSec) {
          setTrackIdx((idx) => (idx + 1) % tracks.length);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [activelyPlaying, track.durationSec, tracks.length]);

  const handleSelectTrack = (idx: number) => {
    setTrackIdx(idx);
    setElapsed(24);
  };

  const handlePrev = () => {
    setTrackIdx((idx) => (idx - 1 + tracks.length) % tracks.length);
    setElapsed(18);
  };

  const handleNext = () => {
    setTrackIdx((idx) => (idx + 1) % tracks.length);
    setElapsed(12);
  };

  return (
    <div
      className="interactive-surface w-full max-w-[496px] overflow-hidden rounded-[16px] border"
      style={{
        backgroundColor: 'var(--surface-card)',
        borderColor: 'var(--border-strong)',
        boxShadow: 'var(--shadow-console)',
      }}
    >
      {/* Top status rail with live equalizer bars */}
      <div
        className="flex items-center justify-between border-b px-4 py-2.5"
        style={{
          backgroundColor: 'var(--surface-deep)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="flex items-center gap-2.5">
          <LiveEqBars active={activelyPlaying} />
          <span className="text-[12px] font-medium text-[var(--text-secondary)]">
            {t.hero.player.nowPlaying}
          </span>
        </div>
        <span className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
          {t.hero.player.sampleTag}
        </span>
      </div>

      {/* Main sleeve & playback controls */}
      <div className="p-3.5 sm:p-5">
        <div className="flex items-center gap-3 sm:gap-4">
          <div
            className="relative h-[76px] w-[76px] sm:h-[124px] sm:w-[124px] shrink-0 overflow-hidden rounded-[10px] border"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--surface-raised)',
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={track.cover}
                src={track.cover}
                alt={track.coverAlt}
                width={124}
                height={124}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.32, ease: STUDIO_EASE }}
                className="h-full w-full object-cover"
              />
            </AnimatePresence>
          </div>

          <div className="min-w-0 flex-1">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${track.title}-${track.qualityLabel}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: STUDIO_EASE }}
              >
                <p className="truncate text-[18px] sm:text-[20px] font-medium leading-snug text-[var(--text-primary)]">
                  {track.title}
                </p>
                <p className="mt-0.5 truncate text-[14px] text-[var(--text-secondary)]">
                  {track.artist}
                </p>
                <p className="mt-0.5 truncate text-[12px] text-[var(--text-muted)]">
                  {track.album}
                </p>

                <div
                  className="font-mono-tabular mt-3 inline-flex items-center gap-1.5 rounded-[4px] border px-2 py-0.5 text-[11px]"
                  style={{
                    backgroundColor: 'var(--surface-raised)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <Disc3 size={12} strokeWidth={1.5} aria-hidden="true" />
                  <span>{track.qualityLabel}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Precision scrubber */}
        <div className="mt-4">
          <div className="relative flex items-center">
            <div
              className="pointer-events-none absolute left-0 right-0 h-[3px] overflow-hidden rounded-full"
              style={{ backgroundColor: 'var(--border-strong)' }}
            >
              <div
                className="h-full rounded-full transition-[width] duration-300 ease-out"
                style={{
                  width: `${progressPct}%`,
                  backgroundColor: 'var(--accent)',
                }}
              />
            </div>
            <input
              type="range"
              min={0}
              max={track.durationSec}
              value={elapsed}
              onChange={(e) => setElapsed(Number(e.target.value))}
              aria-label={t.hero.player.scrubLabel}
              className="studio-slider relative z-10 h-5 w-full"
            />
          </div>
          <div className="font-mono-tabular mt-1 flex items-center justify-between text-[11px] text-[var(--text-muted)]">
            <span>{formatTime(elapsed)}</span>
            <span>{formatTime(track.durationSec)}</span>
          </div>
        </div>

        {/* Tactile transport row */}
        <div className="mt-2.5 flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-1.5 text-[var(--text-muted)]">
            <SlidersHorizontal size={15} strokeWidth={1.5} className="shrink-0" aria-hidden="true" />
            <span className="font-mono-tabular hidden min-[400px]:inline truncate text-[11px]">
              {t.hero.player.eqTag}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={handlePrev}
              aria-label={t.hero.player.prevLabel}
              className="flex h-11 w-11 items-center justify-center rounded-lg transition-colors hover:bg-[var(--surface-raised)] cursor-pointer"
              style={{ color: 'var(--text-secondary)' }}
            >
              <SkipBack size={18} strokeWidth={1.5} aria-hidden="true" />
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? t.hero.player.pauseLabel : t.hero.player.playLabel}
              className="studio-btn-primary flex h-11 w-11 items-center justify-center rounded-full cursor-pointer"
            >
              <IconMorph iconKey={isPlaying ? 'pause' : 'play'}>
                {isPlaying ? (
                  <Pause size={18} strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <Play size={18} strokeWidth={1.75} className="translate-x-[1px]" aria-hidden="true" />
                )}
              </IconMorph>
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={handleNext}
              aria-label={t.hero.player.nextLabel}
              className="flex h-11 w-11 items-center justify-center rounded-lg transition-colors hover:bg-[var(--surface-raised)] cursor-pointer"
              style={{ color: 'var(--text-secondary)' }}
            >
              <SkipForward size={18} strokeWidth={1.5} aria-hidden="true" />
            </motion.button>
          </div>

          <div className="flex min-w-0 items-center gap-1.5 text-[var(--text-muted)]">
            <Volume2 size={15} strokeWidth={1.5} className="shrink-0" aria-hidden="true" />
            <span className="font-mono-tabular hidden min-[400px]:inline truncate text-[11px]">
              {t.hero.player.volumeTag}
            </span>
          </div>
        </div>

        {/* Clickable 3-track studio sleeve shelf with gliding active outline */}
        <div
          className="mt-3.5 sm:mt-4 grid grid-cols-3 gap-1.5 sm:gap-2 border-t pt-3 sm:pt-3.5"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          {tracks.map((item, idx) => {
            const selected = idx === trackIdx;
            return (
              <motion.button
                key={item.title}
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => handleSelectTrack(idx)}
                className="relative flex min-h-[44px] sm:min-h-0 items-center gap-1.5 sm:gap-2 rounded-[8px] border p-1.5 text-left transition-colors hover:bg-[var(--surface-raised)] cursor-pointer"
                style={{
                  borderColor: 'var(--border-hairline)',
                }}
              >
                {selected && (
                  <motion.span
                    layoutId="hero-track-active"
                    transition={STUDIO_SPRING}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[8px] border"
                    style={{
                      backgroundColor: 'var(--surface-raised)',
                      borderColor: 'var(--accent)',
                    }}
                  />
                )}
                <img
                  src={item.cover}
                  alt=""
                  aria-hidden="true"
                  width={28}
                  height={28}
                  className="relative z-10 h-6 w-6 sm:h-7 sm:w-7 shrink-0 rounded-[4px] object-cover"
                />
                <div className="relative z-10 min-w-0">
                  <p className="truncate text-[11px] font-medium text-[var(--text-primary)]">
                    {item.title}
                  </p>
                  <p className="font-mono-tabular hidden sm:block truncate text-[10px] text-[var(--text-muted)]">
                    {formatTime(item.durationSec)}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Signature docked MiniPlayer bar with 2px sky-blue telemetry rail */}
      <div
        className="relative border-t px-4 py-2.5"
        style={{
          backgroundColor: 'var(--surface-deep)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div
          aria-hidden="true"
          className="absolute left-0 top-0 h-[2px] transition-[width] duration-300 ease-out"
          style={{
            width: `${progressPct}%`,
            backgroundColor: 'var(--accent)',
          }}
        />
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <img
              src={nextTrack.cover}
              alt=""
              aria-hidden="true"
              width={30}
              height={30}
              className="h-7.5 w-7.5 shrink-0 rounded-[4px] object-cover"
            />
            <div className="min-w-0">
              <p className="truncate text-[12px] font-medium text-[var(--text-primary)]">
                {nextTrack.title}
              </p>
              <p className="truncate text-[11px] text-[var(--text-muted)]">
                {t.hero.player.upNext} · {nextTrack.artist}
              </p>
            </div>
          </div>
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={handleNext}
            className="font-mono-tabular shrink-0 rounded-[6px] border px-2 py-1 text-[11px] transition-colors hover:bg-[var(--surface-raised)] cursor-pointer"
            style={{
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-secondary)',
            }}
          >
            {formatTime(nextTrack.durationSec)}
          </motion.button>
        </div>
      </div>
    </div>
  );
}
