import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Compass, Download, Home, Library, Play, Search, Smartphone } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { useLanguage } from '../i18n/LanguageContext';
import { LiveEqBars, RevealBlock, STUDIO_EASE, STUDIO_SPRING } from '../motion/primitives';
import { VibeLogoMark } from '../components/VibeLogoMark';

interface DownloadSectionProps {
  isActive: boolean;
}

export function DownloadSection({ isActive }: DownloadSectionProps) {
  const { t } = useLanguage();
  const { android, ios, phonePreview } = t.download;
  const tracks = t.hero.player.tracks;
  const [previewTrackIdx, setPreviewTrackIdx] = useState(0);
  const activePreviewTrack = tracks[previewTrackIdx] ?? tracks[0];

  return (
    <section
      id="download"
      aria-labelledby="download-heading"
      className="viewport-slide slide-canvas-lit"
    >
      <div className="slide-inner">
        <RevealBlock isActive={isActive} delay={0.02} yOffset={16} className="max-w-[66ch]">
          <h2 id="download-heading" className="heading-section">
            {t.download.headline}
          </h2>
          <p className="body-lead mt-2">{t.download.subtitle}</p>
        </RevealBlock>

        {/* Full-viewport 12-col release showcase */}
        <div className="mt-5 sm:mt-6 grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
          {/* Left 7 cols: Android APK release + interactive VibeMusic Phone Shell preview */}
          <RevealBlock isActive={isActive} delay={0.09} yOffset={20} className="lg:col-span-7">
            <div
              className="interactive-surface grid h-full grid-cols-1 gap-5 rounded-[16px] border p-5 sm:p-6 md:grid-cols-12"
              style={{
                backgroundColor: 'var(--surface-card)',
                borderColor: 'var(--border-strong)',
                boxShadow: 'var(--shadow-console)',
              }}
            >
              {/* Android release info */}
              <div className="flex flex-col justify-between md:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Smartphone size={18} strokeWidth={1.5} style={{ color: 'var(--accent)' }} aria-hidden="true" />
                      <h3 className="text-[19px] font-medium text-[var(--text-primary)]">{android.title}</h3>
                    </div>
                    <span
                      className="inline-flex items-center gap-1.5 rounded-[6px] px-2 py-0.5 text-[12px] font-medium"
                      style={{
                        backgroundColor: 'var(--positive-muted)',
                        color: 'var(--positive)',
                      }}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
                      {android.status}
                    </span>
                  </div>

                  <p className="font-mono-tabular mt-1.5 text-[12px] text-[var(--text-muted)]">
                    {android.requirement} · {android.releaseMeta}
                  </p>

                  <p className="mt-3 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                    {android.summary}
                  </p>

                  <ul className="mt-4 flex flex-col gap-2">
                    {android.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[13px] text-[var(--text-secondary)]">
                        <Check size={14} strokeWidth={1.75} className="mt-0.5 shrink-0" style={{ color: 'var(--accent)' }} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5">
                  <a
                    href={SITE_CONFIG.releasesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="studio-btn-primary inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-[8px] px-5 text-[14px] font-medium"
                  >
                    <Download size={16} strokeWidth={1.5} className="icon-nudge-down" aria-hidden="true" />
                    <span>{android.cta}</span>
                  </a>
                </div>
              </div>

              {/* Interactive VibeMusic App Shell Preview */}
              <div className="hidden md:flex items-center justify-center md:col-span-5">
                <div
                  className="w-full max-w-[228px] overflow-hidden rounded-[18px] border"
                  style={{
                    backgroundColor: 'var(--surface-base)',
                    borderColor: 'var(--border-strong)',
                    boxShadow: 'var(--shadow-soft)',
                  }}
                >
                  {/* App Top Bar */}
                  <div
                    className="flex items-center justify-between border-b px-3 py-2"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <div className="flex items-center gap-1.5">
                      <VibeLogoMark size={14} className="text-[var(--text-primary)]" />
                      <span className="text-[11px] font-semibold text-[var(--text-primary)]">
                        {phonePreview.homeTitle}
                      </span>
                    </div>
                    <span className="font-mono-tabular text-[9px] text-[var(--text-muted)]">
                      {phonePreview.badgeText}
                    </span>
                  </div>

                  {/* Clickable Speed Dial sleeves */}
                  <div className="p-2.5">
                    <p className="text-[10px] font-medium text-[var(--text-secondary)]">
                      {phonePreview.speedDial}
                    </p>
                    <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                      {tracks.map((tr, idx) => {
                        const selected = idx === previewTrackIdx;
                        return (
                          <motion.button
                            key={tr.title}
                            type="button"
                            whileTap={{ scale: 0.93 }}
                            onClick={() => setPreviewTrackIdx(idx)}
                            aria-label={tr.title}
                            className="relative overflow-hidden rounded-[6px] border p-0 cursor-pointer"
                            style={{
                              borderColor: selected ? 'var(--accent)' : 'var(--border-hairline)',
                            }}
                          >
                            <img
                              src={tr.cover}
                              alt=""
                              width={60}
                              height={60}
                              className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-105"
                            />
                          </motion.button>
                        );
                      })}
                    </div>

                    {/* Quick picks rows */}
                    <p className="mt-2.5 text-[10px] font-medium text-[var(--text-secondary)]">
                      {phonePreview.quickPicks}
                    </p>
                    <div className="mt-1.5 flex flex-col gap-1">
                      {tracks.slice(0, 2).map((tr, idx) => {
                        const active = idx === previewTrackIdx;
                        return (
                          <button
                            key={tr.title}
                            type="button"
                            onClick={() => setPreviewTrackIdx(idx)}
                            className="relative flex items-center justify-between rounded-[6px] px-1.5 py-1 text-left cursor-pointer"
                          >
                            {active && (
                              <motion.span
                                layoutId="phone-quickpick-active"
                                transition={STUDIO_SPRING}
                                aria-hidden="true"
                                className="absolute inset-0 rounded-[6px]"
                                style={{ backgroundColor: 'var(--surface-raised)' }}
                              />
                            )}
                            <div className="relative z-10 flex min-w-0 items-center gap-1.5">
                              {active ? (
                                <LiveEqBars active={isActive} size="sm" />
                              ) : (
                                <span
                                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                                  style={{ backgroundColor: 'var(--border-strong)' }}
                                />
                              )}
                              <span className="truncate text-[10px] font-medium text-[var(--text-primary)]">
                                {tr.title}
                              </span>
                            </div>
                            <span className="font-mono-tabular relative z-10 text-[9px] text-[var(--text-muted)]">
                              03:54
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Docked MiniPlayer with animated track swap */}
                  <div
                    className="relative flex items-center justify-between border-t px-2.5 py-2"
                    style={{
                      backgroundColor: 'var(--surface-card)',
                      borderColor: 'var(--border-hairline)',
                    }}
                  >
                    <motion.div
                      animate={{ width: previewTrackIdx === 0 ? '58%' : previewTrackIdx === 1 ? '34%' : '76%' }}
                      transition={STUDIO_SPRING}
                      className="absolute left-0 top-0 h-[2px]"
                      style={{ backgroundColor: 'var(--accent)' }}
                    />
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={activePreviewTrack.title}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18, ease: STUDIO_EASE }}
                        className="min-w-0"
                      >
                        <p className="truncate text-[10px] font-medium text-[var(--text-primary)]">
                          {activePreviewTrack.title}
                        </p>
                        <p className="truncate text-[9px] text-[var(--text-muted)]">
                          {activePreviewTrack.artist}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                    <Play size={11} strokeWidth={1.75} className="shrink-0 text-[var(--text-primary)]" />
                  </div>

                  {/* 4-tab docked bottom console */}
                  <div
                    className="grid grid-cols-4 border-t py-1.5"
                    style={{
                      backgroundColor: 'var(--surface-deep)',
                      borderColor: 'var(--border-hairline)',
                    }}
                  >
                    {[Home, Compass, Search, Library].map((Icon, idx) => (
                      <div key={idx} className="flex flex-col items-center gap-0.5">
                        <Icon
                          size={11}
                          strokeWidth={1.5}
                          style={{ color: idx === 0 ? 'var(--accent)' : 'var(--text-muted)' }}
                        />
                        <span
                          className="text-[8px]"
                          style={{ color: idx === 0 ? 'var(--text-primary)' : 'var(--text-muted)' }}
                        >
                          {phonePreview.tabs[idx]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </RevealBlock>

          {/* Right 5 cols: iOS status + 3-step install timeline */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <RevealBlock isActive={isActive} delay={0.14} yOffset={18}>
              <div
                className="interactive-surface rounded-[16px] border p-5"
                style={{
                  backgroundColor: 'var(--surface-card)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[17px] font-medium text-[var(--text-primary)]">{ios.title}</h3>
                  <div className="flex items-center gap-2">
                    <span
                      className="rounded-[6px] border px-2 py-0.5 text-[11px] font-medium"
                      style={{
                        backgroundColor: 'var(--surface-raised)',
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {ios.status}
                    </span>
                    <span className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
                      {ios.requirement}
                    </span>
                  </div>
                </div>

                <p className="mt-2 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                  {ios.summary}
                </p>

                <div className="mt-3.5">
                  <a
                    href={SITE_CONFIG.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="studio-btn-secondary inline-flex min-h-[42px] sm:min-h-0 sm:h-10 w-full sm:w-auto items-center justify-center gap-2 rounded-[8px] px-3.5 text-[13px] font-medium"
                  >
                    <span>{ios.cta}</span>
                    <ArrowUpRight size={14} strokeWidth={1.5} className="icon-nudge-up-right" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </RevealBlock>

            <RevealBlock isActive={isActive} delay={0.2} yOffset={16}>
              <div
                className="rounded-[16px] border p-4 sm:p-5"
                style={{
                  backgroundColor: 'var(--surface-deep)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                <p className="text-[13px] font-medium text-[var(--text-primary)]">
                  {t.download.stepsTitle}
                </p>
                <ol className="mt-3 flex flex-col gap-3">
                  {t.download.steps.map((step, idx) => (
                    <li key={step.title} className="flex items-start gap-3">
                      <span
                        className="font-mono-tabular mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] border text-[12px] font-medium"
                        style={{
                          backgroundColor: 'var(--surface-card)',
                          borderColor: 'var(--border-hairline)',
                          color: 'var(--accent)',
                        }}
                      >
                        {idx + 1}
                      </span>
                      <div>
                        <p className="text-[13px] font-medium text-[var(--text-primary)]">
                          {step.title}
                        </p>
                        <p className="mt-0.5 text-[12px] leading-snug text-[var(--text-muted)]">
                          {step.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
