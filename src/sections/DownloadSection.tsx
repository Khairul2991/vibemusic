import { ArrowUpRight, Check, Download, Smartphone } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { useLanguage } from '../i18n/LanguageContext';

export function DownloadSection() {
  const { t } = useLanguage();
  const { android, ios } = t.download;

  return (
    <section id="download" aria-labelledby="download-heading" className="viewport-slide">
      <div className="slide-inner">
        <div className="max-w-[68ch]">
          <h2 id="download-heading" className="heading-section">
            {t.download.headline}
          </h2>
          <p className="body-lead mt-2.5">{t.download.subtitle}</p>
        </div>

        {/* Platform distribution panels */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Primary Android APK release panel */}
          <div
            className="flex flex-col justify-between rounded-[16px] border p-5 lg:col-span-7"
            style={{
              backgroundColor: 'var(--surface-card)',
              borderColor: 'var(--border-strong)',
              boxShadow: 'var(--shadow-console)',
            }}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <Smartphone size={18} strokeWidth={1.5} style={{ color: 'var(--accent)' }} aria-hidden="true" />
                  <h3 className="text-[18px] font-medium text-[var(--text-primary)]">{android.title}</h3>
                </div>
                <div className="flex items-center gap-2">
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
                  <span className="font-mono-tabular text-[12px] text-[var(--text-muted)]">
                    {android.requirement}
                  </span>
                </div>
              </div>

              <p className="mt-2.5 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                {android.summary}
              </p>

              <ul className="mt-3.5 hidden sm:flex flex-col gap-1.5">
                {android.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-[13px] text-[var(--text-secondary)]">
                    <Check size={14} strokeWidth={1.75} style={{ color: 'var(--accent)' }} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href={SITE_CONFIG.releasesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="studio-btn-primary inline-flex h-11 items-center gap-2 rounded-[8px] px-4 text-[14px] font-medium"
              >
                <Download size={16} strokeWidth={1.5} aria-hidden="true" />
                <span>{android.cta}</span>
              </a>
              <span className="font-mono-tabular text-[12px] text-[var(--text-muted)]">
                GitHub Releases · {SITE_CONFIG.versionLabel}
              </span>
            </div>
          </div>

          {/* Secondary iOS status panel */}
          <div
            className="flex flex-col justify-between rounded-[16px] border p-5 lg:col-span-5"
            style={{
              backgroundColor: 'var(--surface-card)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[18px] font-medium text-[var(--text-primary)]">{ios.title}</h3>
                <div className="flex items-center gap-2">
                  <span
                    className="rounded-[6px] border px-2 py-0.5 text-[12px] font-medium"
                    style={{
                      backgroundColor: 'var(--surface-raised)',
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {ios.status}
                  </span>
                  <span className="font-mono-tabular text-[12px] text-[var(--text-muted)]">
                    {ios.requirement}
                  </span>
                </div>
              </div>

              <p className="mt-2.5 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                {ios.summary}
              </p>

              <ul className="mt-3.5 hidden sm:flex flex-col gap-1.5">
                {ios.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-[13px] text-[var(--text-muted)]">
                    <Check size={14} strokeWidth={1.5} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4">
              <a
                href={SITE_CONFIG.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="studio-btn-secondary inline-flex h-11 items-center gap-2 rounded-[8px] px-4 text-[14px] font-medium"
              >
                <span>{ios.cta}</span>
                <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Ordered 3-step quick start strip (hidden on very tight mobile if needed, visible sm+) */}
        <div
          className="mt-5 hidden md:block border-t pt-4"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <p className="text-[13px] font-medium text-[var(--text-secondary)]">{t.download.stepsTitle}</p>
          <ol className="mt-3 grid grid-cols-3 gap-6">
            {t.download.steps.map((step, idx) => (
              <li key={step.title} className="flex items-start gap-3">
                <span
                  className="font-mono-tabular mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] border text-[12px] font-medium"
                  style={{
                    backgroundColor: 'var(--surface-raised)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--accent)',
                  }}
                >
                  {idx + 1}
                </span>
                <div>
                  <p className="text-[14px] font-medium text-[var(--text-primary)]">{step.title}</p>
                  <p className="mt-0.5 text-[12px] leading-snug text-[var(--text-muted)]">
                    {step.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
