import { useLanguage } from '../i18n/LanguageContext';
import { SyncedLyricsStage } from '../components/SyncedLyricsStage';

export function LyricsDiscoverySection() {
  const { t } = useLanguage();

  return (
    <section id="lyrics" aria-labelledby="lyrics-heading" className="viewport-slide">
      <div className="slide-inner">
        <div className="grid grid-cols-1 items-center gap-4 sm:gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Interactive stage sits left on desktop for editorial pacing */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <SyncedLyricsStage />
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <h2 id="lyrics-heading" className="heading-section">
              {t.lyrics.headline}
            </h2>
            <p className="body-lead mt-2.5 sm:mt-3">{t.lyrics.subtitle}</p>

            <dl
              className="mt-5 hidden lg:block divide-y border-t border-b"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              {t.lyrics.highlights.map((item) => (
                <div
                  key={item.title}
                  className="py-3"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <dt className="text-[14px] font-medium text-[var(--text-primary)]">
                    {item.title}
                  </dt>
                  <dd className="mt-0.5 text-[13px] leading-snug text-[var(--text-secondary)]">
                    {item.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
