import { ArrowDown, Download } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { useLanguage } from '../i18n/LanguageContext';
import { HeroPlayerDeck } from '../components/HeroPlayerDeck';

interface HeroSectionProps {
  onExplore: () => void;
}

export function HeroSection({ onExplore }: HeroSectionProps) {
  const { t } = useLanguage();

  return (
    <section id="hero" aria-labelledby="hero-heading" className="viewport-slide">
      <div className="slide-inner">
        <div className="grid grid-cols-1 items-center gap-4 sm:gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Left column: clear product value prop + 2 actions */}
          <div className="lg:col-span-7">
            <h1 id="hero-heading" className="heading-hero">
              {t.hero.headline}
            </h1>

            <p className="body-lead mt-3 sm:mt-4">{t.hero.subtitle}</p>

            <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-3">
              <a
                href={SITE_CONFIG.releasesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="studio-btn-primary inline-flex h-11 items-center gap-2 rounded-[8px] px-5 text-[14px] font-medium"
              >
                <Download size={16} strokeWidth={1.5} aria-hidden="true" />
                <span>{t.hero.primaryCta}</span>
              </a>

              <button
                type="button"
                onClick={onExplore}
                className="studio-btn-secondary inline-flex h-11 items-center gap-2 rounded-[8px] px-4 text-[14px] font-medium cursor-pointer"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowDown size={15} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <p className="font-mono-tabular mt-6 hidden sm:block text-[12px] text-[var(--text-muted)]">
              {t.hero.specLine}
            </p>
          </div>

          {/* Right column: live interactive studio player deck */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <HeroPlayerDeck />
          </div>
        </div>
      </div>
    </section>
  );
}
