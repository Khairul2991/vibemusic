import { useLanguage } from '../i18n/LanguageContext';
import { VibeEqOscilloscope } from '../components/VibeEqOscilloscope';

export function AudioEngineSection() {
  const { t } = useLanguage();

  return (
    <section id="audio" aria-labelledby="audio-heading" className="viewport-slide">
      <div className="slide-inner">
        <div className="grid grid-cols-1 items-center gap-4 sm:gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Left column: headline & hairline-separated capability rows */}
          <div className="lg:col-span-5">
            <h2 id="audio-heading" className="heading-section">
              {t.audio.headline}
            </h2>
            <p className="body-lead mt-2.5 sm:mt-3">{t.audio.subtitle}</p>

            <dl
              className="mt-4 sm:mt-5 hidden sm:block divide-y border-t border-b"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              {t.audio.features.map((feat) => (
                <div
                  key={feat.title}
                  className="py-2.5 sm:py-3"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <dt className="text-[14px] font-medium text-[var(--text-primary)]">
                    {feat.title}
                  </dt>
                  <dd className="mt-0.5 text-[13px] leading-snug text-[var(--text-secondary)]">
                    {feat.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right column: live VibeEQ Pro parametric oscilloscope */}
          <div className="lg:col-span-7">
            <VibeEqOscilloscope />
          </div>
        </div>
      </div>
    </section>
  );
}
