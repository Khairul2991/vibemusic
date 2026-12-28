import { useLanguage } from '../i18n/LanguageContext';
import { RevealBlock } from '../motion/primitives';
import { SyncedLyricsStage } from '../components/SyncedLyricsStage';

const SUPPORTED_SCRIPTS = [
  '日本語',
  '한국어',
  '中文',
  'العربية',
  'ไทย',
  'हिन्दी',
  'Кириллица',
] as const;

interface LyricsDiscoverySectionProps {
  isActive: boolean;
}

export function LyricsDiscoverySection({ isActive }: LyricsDiscoverySectionProps) {
  const { t } = useLanguage();

  return (
    <section
      id="lyrics"
      aria-labelledby="lyrics-heading"
      className="viewport-slide slide-canvas-lit"
    >
      {/* Full-height edge-to-edge 50/50 split on desktop; stacked with clean rhythm on mobile */}
      <div className="slide-inner-split grid-cols-1 lg:grid-cols-2">
        {/* Left half on desktop (below explanation on mobile): recessed Lyrics & Shazam stage */}
        <div
          className="order-2 lg:order-1 flex items-center justify-center border-t lg:border-t-0 lg:border-r px-4 sm:px-8 lg:px-12 py-7 sm:py-9 lg:py-8"
          style={{
            backgroundColor: 'var(--surface-deep)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <RevealBlock isActive={isActive} delay={0.1} yOffset={20} className="w-full max-w-[580px]">
            <SyncedLyricsStage />
          </RevealBlock>
        </div>

        {/* Right half on desktop (top on mobile): staggered explanation + 7-script & lyric chips */}
        <div className="order-1 lg:order-2 flex items-center justify-center px-4 sm:px-8 lg:px-12 py-7 sm:py-9 lg:py-8">
          <div className="w-full max-w-[560px]">
            <RevealBlock isActive={isActive} delay={0.02} yOffset={18}>
              <h2 id="lyrics-heading" className="heading-section">
                {t.lyrics.headline}
              </h2>
              <p className="body-lead mt-3">{t.lyrics.subtitle}</p>
            </RevealBlock>

            <dl
              className="mt-5 block divide-y border-t border-b"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              {t.lyrics.highlights.map((item, idx) => (
                <RevealBlock
                  key={item.title}
                  isActive={isActive}
                  delay={0.08 + idx * 0.055}
                  yOffset={14}
                  className="py-3"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <dt className="text-[14px] font-medium text-[var(--text-primary)]">
                    {item.title}
                  </dt>
                  <dd className="mt-0.5 text-[13px] leading-snug text-[var(--text-secondary)]">
                    {item.detail}
                  </dd>
                </RevealBlock>
              ))}
            </dl>

            {/* Scripts & lyric tools strip */}
            <RevealBlock isActive={isActive} delay={0.22} yOffset={12}>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <p className="text-[11px] font-medium text-[var(--text-muted)]">
                    {t.lyrics.scriptsLabel}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {SUPPORTED_SCRIPTS.map((script) => (
                      <span
                        key={script}
                        className="interactive-surface rounded-[6px] border px-2 py-0.5 text-[12px] text-[var(--text-secondary)]"
                        style={{
                          backgroundColor: 'var(--surface-card)',
                          borderColor: 'var(--border-hairline)',
                        }}
                      >
                        {script}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-medium text-[var(--text-muted)]">
                    {t.lyrics.capabilitiesLabel}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {t.lyrics.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="interactive-surface rounded-[6px] border px-2 py-0.5 text-[11px] text-[var(--text-secondary)]"
                        style={{
                          backgroundColor: 'var(--surface-card)',
                          borderColor: 'var(--border-hairline)',
                        }}
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
