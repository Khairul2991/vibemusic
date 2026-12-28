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
      <div className="slide-inner">
        {/* Visual-first on mobile (Short header -> Interactive Lyrics Stage -> compact scripts); 2-col on desktop */}
        <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-6">
          <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:self-end">
            <RevealBlock isActive={isActive} delay={0.02} yOffset={16}>
              <h2 id="lyrics-heading" className="heading-section">
                {t.lyrics.headline}
              </h2>
              <p className="body-lead mt-2.5">{t.lyrics.subtitle}</p>
            </RevealBlock>
          </div>

          <RevealBlock
            isActive={isActive}
            delay={0.08}
            yOffset={20}
            className="lg:col-span-7 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:self-center"
          >
            <SyncedLyricsStage />
          </RevealBlock>

          <RevealBlock
            isActive={isActive}
            delay={0.14}
            yOffset={12}
            className="lg:col-span-5 lg:col-start-8 lg:row-start-2 lg:self-start"
          >
            <div className="flex flex-wrap gap-1.5">
              {t.lyrics.capabilities.map((cap) => (
                <span
                  key={cap}
                  className="rounded-[6px] border px-2.5 py-1 text-[12px] font-medium text-[var(--text-primary)]"
                  style={{
                    backgroundColor: 'var(--surface-card)',
                    borderColor: 'var(--border-hairline)',
                  }}
                >
                  {cap}
                </span>
              ))}
            </div>

            <div className="mt-4">
              <p className="text-[11px] font-medium text-[var(--text-muted)]">
                {t.lyrics.scriptsLabel}
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {SUPPORTED_SCRIPTS.map((script) => (
                  <span
                    key={script}
                    className="rounded-[6px] border px-2 py-0.5 text-[12px] text-[var(--text-secondary)]"
                    style={{
                      backgroundColor: 'var(--surface-deep)',
                      borderColor: 'var(--border-hairline)',
                    }}
                  >
                    {script}
                  </span>
                ))}
              </div>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
