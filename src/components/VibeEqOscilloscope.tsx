import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { EqPresetCopy } from '../i18n/types';
import { STUDIO_EASE, STUDIO_SPRING } from '../motion/primitives';

const BAND_KEYS = ['deepBass', 'bass', 'vocals', 'clarity', 'treble'] as const;

const PRESET_CURVES: Record<EqPresetCopy['id'], number[]> = {
  studio: [2.2, 0.6, -0.4, 1.8, 2.6],
  warmBass: [5.4, 3.1, -0.8, 0.4, 1.0],
  vocal: [-1.4, 0.8, 3.6, 2.8, 0.6],
  flat: [0, 0, 0, 0, 0],
};

function formatDb(val: number): string {
  const rounded = Math.round(val * 10) / 10;
  if (rounded === 0) return '0.0 dB';
  return `${rounded > 0 ? '+' : ''}${rounded.toFixed(1)} dB`;
}

interface VibeEqOscilloscopeProps {
  isActive: boolean;
}

export function VibeEqOscilloscope({ isActive }: VibeEqOscilloscopeProps) {
  const { t } = useLanguage();
  const [activePreset, setActivePreset] = useState<EqPresetCopy['id'] | 'custom'>('studio');
  const [gains, setGains] = useState<number[]>(PRESET_CURVES.studio);
  const [loudness, setLoudness] = useState<'quiet' | 'balanced' | 'loud' | 'aggressive'>('balanced');
  const [gapless, setGapless] = useState(true);
  const [crossfadeSec, setCrossfadeSec] = useState(4);

  const selectPreset = (presetId: EqPresetCopy['id']) => {
    setActivePreset(presetId);
    setGains([...PRESET_CURVES[presetId]]);
  };

  const handleBandChange = (index: number, value: number) => {
    setActivePreset('custom');
    setGains((prev) => prev.map((g, i) => (i === index ? value : g)));
  };

  const preampDb = useMemo(() => {
    const peak = Math.max(...gains, 0);
    return peak > 0 ? -Math.round(peak * 0.65 * 10) / 10 : 0;
  }, [gains]);

  const { curvePath, areaPath, points, spectrumBars } = useMemo(() => {
    const width = 560;
    const height = 168;
    const padX = 32;
    const padY = 18;
    const usableW = width - padX * 2;
    const usableH = height - padY * 2;
    const midY = padY + usableH / 2;

    const pts = gains.map((db, idx) => {
      const x = padX + (idx / (gains.length - 1)) * usableW;
      const y = midY - (db / 8) * (usableH / 2);
      return { x, y, db };
    });

    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const cx = (p0.x + p1.x) / 2;
      d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
    }

    const area = `${d} L ${pts[pts.length - 1].x} ${height - padY} L ${pts[0].x} ${height - padY} Z`;

    const loudnessBoost =
      loudness === 'quiet' ? -6 : loudness === 'balanced' ? 0 : loudness === 'loud' ? 8 : 14;

    const bars = Array.from({ length: 24 }, (_, i) => {
      const ratio = i / 23;
      const scaled = ratio * (gains.length - 1);
      const lowIdx = Math.floor(scaled);
      const highIdx = Math.min(gains.length - 1, lowIdx + 1);
      const frac = scaled - lowIdx;
      const interpGain = gains[lowIdx] * (1 - frac) + gains[highIdx] * frac;
      const baseHeight = 28 + Math.sin(i * 0.68 + 0.5) * 16 + Math.cos(i * 0.37) * 9 + loudnessBoost;
      const barH = Math.max(10, Math.min(usableH - 8, baseHeight + interpGain * 5.6));
      return {
        x: padX + ratio * (usableW - 10),
        h: barH,
        y: height - padY - barH,
        delayMs: (i % 8) * 140,
      };
    });

    return { curvePath: d, areaPath: area, points: pts, spectrumBars: bars };
  }, [gains, loudness]);

  const activePresetCopy = t.audio.eq.presets.find((p) => p.id === activePreset);

  return (
    <div
      className="interactive-surface w-full overflow-hidden rounded-[16px] border"
      style={{
        backgroundColor: 'var(--surface-card)',
        borderColor: 'var(--border-strong)',
        boxShadow: 'var(--shadow-console)',
      }}
    >
      {/* Top studio rack header */}
      <div
        className="flex flex-wrap items-center justify-between gap-2.5 border-b px-4 sm:px-5 py-3"
        style={{
          backgroundColor: 'var(--surface-deep)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="min-w-0">
          <p className="text-[14px] font-medium text-[var(--text-primary)]">{t.audio.eq.title}</p>
          <p className="text-[12px] text-[var(--text-muted)]">
            {activePresetCopy ? activePresetCopy.summary : t.audio.eq.subtitle}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span
            className="font-mono-tabular rounded-[6px] border px-2 py-1 text-[11px]"
            style={{
              backgroundColor: 'var(--surface-raised)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-secondary)',
            }}
          >
            {t.audio.eq.balanceLabel} {formatDb(preampDb)}
          </span>
          <motion.button
            type="button"
            whileTap={{ scale: 0.93 }}
            onClick={() => selectPreset('flat')}
            aria-label={t.audio.eq.resetLabel}
            className="group flex min-h-[36px] sm:min-h-0 sm:h-7 items-center gap-1 rounded-[6px] border px-2.5 sm:px-2 text-[12px] transition-colors hover:bg-[var(--surface-raised)] cursor-pointer"
            style={{
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-secondary)',
            }}
          >
            <RotateCcw
              size={13}
              strokeWidth={1.5}
              className="transition-transform duration-300 group-hover:-rotate-45"
              aria-hidden="true"
            />
            <span>{t.audio.eq.resetLabel}</span>
          </motion.button>
        </div>
      </div>

      {/* Preset row with shared-element gliding pill (2x2 grid on mobile, inline flex on sm+) */}
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-1.5 px-4 sm:px-5 pt-3">
        {t.audio.eq.presets.map((preset) => {
          const isSelected = activePreset === preset.id;
          return (
            <motion.button
              key={preset.id}
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => selectPreset(preset.id)}
              aria-pressed={isSelected}
              className="relative flex min-h-[40px] sm:min-h-0 sm:h-8 items-center justify-center rounded-[8px] border px-3 text-[12px] font-medium transition-colors cursor-pointer"
              style={{
                backgroundColor: 'var(--surface-raised)',
                borderColor: 'var(--border-hairline)',
                color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
              }}
            >
              {isSelected && (
                <motion.span
                  layoutId="eq-preset-pill"
                  transition={STUDIO_SPRING}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[-1px] rounded-[8px] border"
                  style={{
                    backgroundColor: 'var(--accent-muted)',
                    borderColor: 'var(--accent)',
                  }}
                />
              )}
              <span className="relative z-10">{preset.label}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Wide oscilloscope canvas with morphing SVG curve + breathing 24-band spectrum */}
      <div className="px-4 sm:px-5 pt-3">
        <div
          className="overflow-hidden rounded-[10px] border"
          style={{
            backgroundColor: 'var(--surface-deep)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <svg
            viewBox="0 0 560 168"
            className="block h-[120px] sm:h-[168px] w-full"
            role="img"
            aria-label={`${t.audio.eq.title} sound curve`}
          >
            {/* Horizontal reference gridlines */}
            {[28, 84, 140].map((y, idx) => (
              <line
                key={y}
                x1="24"
                y1={y}
                x2="536"
                y2={y}
                stroke="var(--border-hairline)"
                strokeWidth="1"
                strokeDasharray={idx === 1 ? undefined : '3 4'}
              />
            ))}

            {/* Vertical frequency guides */}
            {points.map((pt, idx) => (
              <line
                key={`v-${idx}`}
                x1={pt.x}
                y1="18"
                x2={pt.x}
                y2="150"
                stroke="var(--border-hairline)"
                strokeWidth="1"
                strokeDasharray="2 4"
              />
            ))}

            {/* 24-band breathing spectrum meter bars anchored cleanly to the bottom baseline */}
            {spectrumBars.map((bar, idx) => (
              <rect
                key={idx}
                x={bar.x}
                y={bar.y}
                width="10"
                height={bar.h}
                rx="2"
                fill="var(--surface-raised)"
                className={isActive ? 'spectrum-bar-live' : 'spectrum-bar-paused'}
                style={{
                  animationDelay: `${bar.delayMs}ms`,
                  transition: 'y 280ms var(--ease-studio), height 280ms var(--ease-studio)',
                }}
              />
            ))}

            {/* Quiet translucent fill morphing under EQ curve */}
            <motion.path
              initial={false}
              animate={{ d: areaPath }}
              transition={STUDIO_SPRING}
              fill="var(--accent-muted)"
            />

            {/* Crisp 2.2px sky-blue morphing curve */}
            <motion.path
              initial={false}
              animate={{ d: curvePath }}
              transition={STUDIO_SPRING}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            {/* Smoothly gliding equalizer band nodes */}
            {points.map((pt, idx) => (
              <motion.circle
                key={BAND_KEYS[idx]}
                initial={false}
                animate={{ cx: pt.x, cy: pt.y }}
                transition={STUDIO_SPRING}
                r="4.8"
                fill="var(--surface-card)"
                stroke="var(--accent)"
                strokeWidth="2.2"
              />
            ))}
          </svg>
        </div>
      </div>

      {/* 5-band sliders: thumb-friendly full-width rows on mobile, 5-col console on sm+ */}
      <div className="flex flex-col gap-2 px-4 py-3.5 sm:hidden">
        {t.audio.eq.bandLabels.map((bandName, idx) => (
          <div key={BAND_KEYS[idx]} className="flex items-center gap-3">
            <span className="w-[74px] shrink-0 text-[12px] font-medium text-[var(--text-secondary)]">
              {bandName}
            </span>
            <input
              type="range"
              min={-6}
              max={6}
              step={0.2}
              value={gains[idx]}
              onChange={(e) => handleBandChange(idx, Number(e.target.value))}
              aria-label={bandName}
              className="studio-slider h-8 flex-1"
            />
            <span className="font-mono-tabular w-[52px] shrink-0 text-right text-[12px] font-medium text-[var(--text-primary)]">
              {formatDb(gains[idx])}
            </span>
          </div>
        ))}
      </div>

      <div className="hidden sm:grid grid-cols-5 gap-2.5 px-5 py-3.5">
        {t.audio.eq.bandLabels.map((bandName, idx) => (
          <div key={BAND_KEYS[idx]} className="flex flex-col items-center gap-1.5">
            <span className="font-mono-tabular text-[11px] font-medium text-[var(--text-primary)]">
              {formatDb(gains[idx]).replace(' dB', '')}
            </span>
            <input
              type="range"
              min={-6}
              max={6}
              step={0.2}
              value={gains[idx]}
              onChange={(e) => handleBandChange(idx, Number(e.target.value))}
              aria-label={bandName}
              className="studio-slider h-5 w-full"
            />
            <span className="text-center text-[11px] text-[var(--text-muted)]">{bandName}</span>
          </div>
        ))}
      </div>

      {/* Bottom rack strip: gliding Loudness selector + Gapless & Crossfade */}
      <div
        className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-3 border-t px-4 sm:px-5 py-3.5 sm:py-3"
        style={{
          backgroundColor: 'var(--surface-deep)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2">
          <span className="text-[11px] text-[var(--text-muted)]">{t.audio.eq.loudnessLabel}</span>
          <div
            className="grid grid-cols-4 sm:flex items-center rounded-[7px] border p-0.5"
            style={{
              backgroundColor: 'var(--surface-card)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            {t.audio.eq.loudnessProfiles.map((prof) => {
              const active = loudness === prof.id;
              return (
                <button
                  key={prof.id}
                  type="button"
                  onClick={() => setLoudness(prof.id)}
                  aria-pressed={active}
                  className="relative flex min-h-[34px] sm:min-h-0 items-center justify-center rounded-[5px] px-2 sm:px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer"
                  style={{
                    color: active ? 'var(--text-primary)' : 'var(--text-muted)',
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="loudness-profile-pill"
                      transition={STUDIO_SPRING}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-[5px]"
                      style={{ backgroundColor: 'var(--surface-raised)' }}
                    />
                  )}
                  <span className="relative z-10 truncate">{prof.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:flex items-center gap-2 sm:gap-3">
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => setGapless((g) => !g)}
            aria-pressed={gapless}
            className="inline-flex min-h-[38px] sm:min-h-0 sm:h-7 items-center justify-center gap-1.5 rounded-[6px] border px-2.5 text-[11px] font-medium transition-colors cursor-pointer"
            style={{
              backgroundColor: gapless ? 'var(--accent-muted)' : 'var(--surface-card)',
              borderColor: gapless ? 'var(--accent)' : 'var(--border-hairline)',
              color: gapless ? 'var(--text-primary)' : 'var(--text-muted)',
            }}
          >
            <motion.span
              aria-hidden="true"
              animate={{ scale: gapless ? 1 : 0.75 }}
              transition={STUDIO_SPRING}
              className="h-1.5 w-1.5 shrink-0 rounded-full"
              style={{ backgroundColor: gapless ? 'var(--accent)' : 'var(--text-muted)' }}
            />
            <span className="truncate">{t.audio.eq.gaplessLabel}</span>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => setCrossfadeSec((s) => (s >= 12 ? 2 : s + 2))}
            className="font-mono-tabular inline-flex min-h-[38px] sm:min-h-0 sm:h-7 items-center justify-center gap-1.5 rounded-[6px] border px-2.5 text-[11px] transition-colors hover:bg-[var(--surface-raised)] cursor-pointer"
            style={{
              backgroundColor: 'var(--surface-card)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-secondary)',
            }}
          >
            <span className="truncate">{t.audio.eq.crossfadeLabel}</span>
            <span className="inline-flex min-w-[26px] shrink-0 justify-end overflow-hidden" style={{ color: 'var(--accent)' }}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={crossfadeSec}
                  initial={{ y: 6, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -6, opacity: 0 }}
                  transition={{ duration: 0.14, ease: STUDIO_EASE }}
                >
                  {crossfadeSec}
                  {t.audio.eq.crossfadeUnit}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.button>
        </div>
      </div>
    </div>
  );
}
