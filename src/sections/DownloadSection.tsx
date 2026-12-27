import { ArrowUpRight, Check, Compass, Download, Home, Library, Play, Search, Smartphone } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { useLanguage } from '../i18n/LanguageContext';
import { VibeLogoMark } from '../components/VibeLogoMark';

export function DownloadSection() {
  const { t } = useLanguage();
  const { android, ios, phonePreview } = t.download;
  const tracks = t.hero.player.tracks;

  return (
    <section
      id="download"
      aria-labelledby="download-heading"
      className="viewport-slide slide-canvas-lit"
    >
      <div className="slide-inner">
        <div className="max-w-[66ch]">
          <h2 id="download-heading" className="heading-section">
            {t.download.headline}
          </h2>
          <p className="body-lead mt-2">{t.download.subtitle}</p>
        </div>

        {/* Full-viewport 12-col release showcase */}
        <div className="mt-5 sm:mt-6 grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-12">
          {/* Left 7 cols: Android APK release + live-coded VibeMusic mobile app shell preview */}
          <div
            className="grid grid-cols-1 gap-5 rounded-[16px] border p-5 sm:p-6 md:grid-cols-12 lg:col-span-7"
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
                  {android.requirement} · GitHub Releases {SITE_CONFIG.versionLabel}
                </p>

                <p className="mt-3 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                  {android.summary}
                </p>

                <ul className="mt-4 hidden sm:flex flex-col gap-2">
                  {android.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-[13px] text-[var(--text-secondary)]">
                      <Check size={14} strokeWidth={1.75} style={{ color: 'var(--accent)' }} aria-hidden="true" />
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
                  className="studio-btn-primary inline-flex h-11 items-center gap-2 rounded-[8px] px-5 text-[14px] font-medium"
                >
                  <Download size={16} strokeWidth={1.5} aria-hidden="true" />
                  <span>{android.cta}</span>
                </a>
              </div>
            </div>

            {/* Right inside Android showcase: Compact VibeMusic App Shell Preview */}
            <div className="hidden md:flex items-center justify-center md:col-span-5">
              <div
                aria-hidden="true"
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
                    OPUS 160K
                  </span>
                </div>

                {/* Speed Dial sleeves */}
                <div className="p-2.5">
                  <p className="text-[10px] font-medium text-[var(--text-secondary)]">
                    {phonePreview.speedDial}
                  </p>
                  <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                    {tracks.map((tr) => (
                      <img
                        key={tr.title}
                        src={tr.cover}
                        alt=""
                        width={60}
                        height={60}
                        className="aspect-square w-full rounded-[5px] object-cover"
                      />
                    ))}
                  </div>

                  {/* Quick picks rows */}
                  <p className="mt-2.5 text-[10px] font-medium text-[var(--text-secondary)]">
                    {phonePreview.quickPicks}
                  </p>
                  <div className="mt-1.5 flex flex-col gap-1">
                    {tracks.slice(0, 2).map((tr, idx) => (
                      <div
                        key={tr.title}
                        className="flex items-center justify-between rounded-[6px] px-1.5 py-1"
                        style={{
                          backgroundColor: idx === 0 ? 'var(--surface-raised)' : 'transparent',
                        }}
                      >
                        <div className="flex min-w-0 items-center gap-1.5">
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{
                              backgroundColor: idx === 0 ? 'var(--accent)' : 'var(--border-strong)',
                            }}
                          />
                          <span className="truncate text-[10px] font-medium text-[var(--text-primary)]">
                            {tr.title}
                          </span>
                        </div>
                        <span className="font-mono-tabular text-[9px] text-[var(--text-muted)]">
                          03:54
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Docked MiniPlayer with 2px sky-blue telemetry rail */}
                <div
                  className="relative flex items-center justify-between border-t px-2.5 py-2"
                  style={{
                    backgroundColor: 'var(--surface-card)',
                    borderColor: 'var(--border-hairline)',
                  }}
                >
                  <div
                    className="absolute left-0 top-0 h-[2px] w-[58%]"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[10px] font-medium text-[var(--text-primary)]">
                      {tracks[0].title}
                    </p>
                    <p className="truncate text-[9px] text-[var(--text-muted)]">{tracks[0].artist}</p>
                  </div>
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

          {/* Right 5 cols: iOS status + 3-step vertical Quick Start timeline */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            {/* iOS panel */}
            <div
              className="rounded-[16px] border p-5"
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
                  className="studio-btn-secondary inline-flex h-10 items-center gap-2 rounded-[8px] px-3.5 text-[13px] font-medium"
                >
                  <span>{ios.cta}</span>
                  <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Vertical 3-step Quick Start card */}
            <div
              className="hidden sm:block rounded-[16px] border p-5"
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
          </div>
        </div>
      </div>
    </section>
  );
}
