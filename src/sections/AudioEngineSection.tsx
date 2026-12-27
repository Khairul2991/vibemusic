import { useLanguage } from '../i18n/LanguageContext';
import { VibeEqOscilloscope } from '../components/VibeEqOscilloscope';

export function AudioEngineSection() {
  const { t } = useLanguage();

  return (
    <section
      id="audio"
      aria-labelledby="audio-heading"
      className="viewport-slide slide-chamber"
    >
      <div aria-hidden="true" className="studio-grid-overlay" />

      <div className="slide-inner">
        <div className="grid grid-cols-1 items-center gap-5 sm:gap-7 lg:grid-cols-12 lg:gap-12">
          {/* Left column: headline & architectural hairline feature list */}
          <div className="lg:col-span-5">
            <h2 id="audio-heading" className="heading-section">
              {t.audio.headline}
            </h2>
            <p className="body-lead mt-3">{t.audio.subtitle}</p>

            <dl
              className="mt-6 hidden sm:block divide-y border-t border-b"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              {t.audio.features.map((feat) => (
                <div
                  key={feat.title}
                  className="py-3.5"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <dt className="text-[15px] font-medium text-[var(--text-primary)]">
                    {feat.title}
                  </dt>
                  <dd className="mt-1 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                    {feat.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right column: wide VibeEQ Pro studio DSP rack */}
          <div className="lg:col-span-7">
            <VibeEqOscilloscope />
          </div>
        </div>
      </div>
    </section>
  );
}
