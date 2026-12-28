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
        {/* Visual-first on mobile (Title -> VibeEQ -> 3 concise lines); balanced 2-col on desktop */}
        <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-6">
          <div className="lg:col-span-5 lg:row-start-1 lg:self-end">
            <RevealBlock isActive={isActive} delay={0.02} yOffset={16}>
              <h2 id="audio-heading" className="heading-section">
                {t.audio.headline}
              </h2>
              <p className="body-lead mt-2.5">{t.audio.subtitle}</p>
            </RevealBlock>
          </div>

          <RevealBlock
            isActive={isActive}
            delay={0.08}
            yOffset={20}
            className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:self-center"
          >
            <VibeEqOscilloscope isActive={isActive} />
          </RevealBlock>

          <dl
            className="divide-y border-t border-b lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-start"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            {t.audio.features.map((feat, idx) => (
              <RevealBlock
                key={feat.title}
                isActive={isActive}
                delay={0.1 + idx * 0.045}
                yOffset={12}
                className="py-2.5 sm:py-3"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <dt className="text-[14px] font-medium text-[var(--text-primary)]">
                  {feat.title}
                </dt>
                <dd className="mt-0.5 text-[13px] leading-snug text-[var(--text-secondary)]">
                  {feat.detail}
                </dd>
              </RevealBlock>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
