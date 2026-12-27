import { useEffect, useState } from 'react';
import { Disc3, Pause, Play, SkipBack, SkipForward, SlidersHorizontal, Volume2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

function formatTime(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function HeroPlayerDeck() {
  const { t } = useLanguage();
  const tracks = t.hero.player.tracks;
  const [trackIdx, setTrackIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(84);

  const track = tracks[trackIdx] ?? tracks[0];
  const nextTrack = tracks[(trackIdx + 1) % tracks.length];
  const progressPct = Math.min(100, (elapsed / track.durationSec) * 100);

  useEffect(() => {
    if (!isPlaying) return;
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
  }, [isPlaying, track.durationSec, tracks.length]);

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
      className="w-full max-w-[496px] overflow-hidden rounded-[16px] border"
      style={{
        backgroundColor: 'var(--surface-card)',
        borderColor: 'var(--border-strong)',
        boxShadow: 'var(--shadow-console)',
      }}
    >
      {/* Top hardware status rail */}
      <div
        className="flex items-center justify-between border-b px-4 py-2.5"
        style={{
          backgroundColor: 'var(--surface-deep)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: isPlaying ? 'var(--accent)' : 'var(--text-muted)' }}
          />
          <span className="text-[12px] font-medium text-[var(--text-secondary)]">
            {t.hero.player.nowPlaying}
          </span>
        </div>
        <span className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
          {t.hero.player.sampleTag}
        </span>
      </div>

      {/* Main sleeve & playback controls */}
      <div className="p-4 sm:p-5">
        <div className="flex items-center gap-4">
          <div
            className="relative h-[88px] w-[88px] sm:h-[124px] sm:w-[124px] shrink-0 overflow-hidden rounded-[10px] border"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--surface-raised)',
            }}
          >
            <img
              src={track.cover}
              alt={track.coverAlt}
              width={124}
              height={124}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-[18px] sm:text-[20px] font-medium leading-snug text-[var(--text-primary)]">
              {track.title}
            </p>
            <p className="mt-0.5 truncate text-[14px] text-[var(--text-secondary)]">
              {track.artist}
            </p>
            <p className="mt-0.5 truncate text-[12px] text-[var(--text-muted)]">{track.album}</p>

            {/* Codec telemetry readout */}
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
                className="h-full rounded-full"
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
        <div className="mt-2.5 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-[var(--text-muted)]">
            <SlidersHorizontal size={15} strokeWidth={1.5} aria-hidden="true" />
            <span className="font-mono-tabular text-[11px]">{t.hero.player.eqTag}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={t.hero.player.prevLabel}
              className="flex h-10 w-10 items-center justify-center rounded-lg transition-colors hover:bg-[var(--surface-raised)] cursor-pointer"
              style={{ color: 'var(--text-secondary)' }}
            >
              <SkipBack size={18} strokeWidth={1.5} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? t.hero.player.pauseLabel : t.hero.player.playLabel}
              className="studio-btn-primary flex h-11 w-11 items-center justify-center rounded-full cursor-pointer"
            >
              {isPlaying ? (
                <Pause size={18} strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Play size={18} strokeWidth={1.75} className="translate-x-[1px]" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label={t.hero.player.nextLabel}
              className="flex h-10 w-10 items-center justify-center rounded-lg transition-colors hover:bg-[var(--surface-raised)] cursor-pointer"
              style={{ color: 'var(--text-secondary)' }}
            >
              <SkipForward size={18} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center gap-1.5 text-[var(--text-muted)]">
            <Volume2 size={15} strokeWidth={1.5} aria-hidden="true" />
            <span className="font-mono-tabular text-[11px]">{t.hero.player.volumeTag}</span>
          </div>
        </div>

        {/* Clickable 3-track studio sleeve shelf (desktop & tablet) */}
        <div
          className="mt-4 hidden sm:grid grid-cols-3 gap-2 border-t pt-3.5"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          {tracks.map((item, idx) => {
            const selected = idx === trackIdx;
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => handleSelectTrack(idx)}
                className="flex items-center gap-2 rounded-[8px] border p-1.5 text-left transition-colors cursor-pointer"
                style={{
                  backgroundColor: selected ? 'var(--surface-raised)' : 'transparent',
                  borderColor: selected ? 'var(--accent)' : 'var(--border-hairline)',
                }}
              >
                <img
                  src={item.cover}
                  alt=""
                  aria-hidden="true"
                  width={28}
                  height={28}
                  className="h-7 w-7 shrink-0 rounded-[4px] object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-medium text-[var(--text-primary)]">
                    {item.title}
                  </p>
                  <p className="font-mono-tabular truncate text-[10px] text-[var(--text-muted)]">
                    {formatTime(item.durationSec)}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Signature docked MiniPlayer bar with 2px sky-blue telemetry rail along top hairline */}
      <div
        className="relative border-t px-4 py-2.5"
        style={{
          backgroundColor: 'var(--surface-deep)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div
          aria-hidden="true"
          className="absolute left-0 top-0 h-[2px] transition-all"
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
          <button
            type="button"
            onClick={handleNext}
            className="font-mono-tabular shrink-0 rounded-[6px] border px-2 py-1 text-[11px] transition-colors hover:bg-[var(--surface-raised)] cursor-pointer"
            style={{
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-secondary)',
            }}
          >
            {formatTime(nextTrack.durationSec)}
          </button>
        </div>
      </div>
    </div>
  );
}
