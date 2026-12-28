import { useLanguage } from '../i18n/LanguageContext';
import { RevealBlock } from '../motion/primitives';
import { VibeEqOscilloscope } from '../components/VibeEqOscilloscope';

interface AudioEngineSectionProps {
  isActive: boolean;
}

export function AudioEngineSection({ isActive }: AudioEngineSectionProps) {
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
          {/* Left column: staggered headline & feature list */}
          <div className="lg:col-span-5">
            <RevealBlock isActive={isActive} delay={0.02} yOffset={18}>
              <h2 id="audio-heading" className="heading-section">
                {t.audio.headline}
              </h2>
              <p className="body-lead mt-3">{t.audio.subtitle}</p>
            </RevealBlock>

            <dl
              className="mt-5 sm:mt-6 block divide-y border-t border-b"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              {t.audio.features.map((feat, idx) => (
                <RevealBlock
                  key={feat.title}
                  isActive={isActive}
                  delay={0.08 + idx * 0.055}
                  yOffset={14}
                  className="py-3 sm:py-3.5"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <dt className="text-[14px] sm:text-[15px] font-medium text-[var(--text-primary)]">
                    {feat.title}
                  </dt>
                  <dd className="mt-1 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                    {feat.detail}
                  </dd>
                </RevealBlock>
              ))}
            </dl>
          </div>

          {/* Right column: wide morphing VibeEQ rack */}
          <RevealBlock isActive={isActive} delay={0.12} yOffset={22} className="lg:col-span-7">
            <VibeEqOscilloscope isActive={isActive} />
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
