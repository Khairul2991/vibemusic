import { ArrowDown, Download } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { useLanguage } from '../i18n/LanguageContext';
import { useTheme } from '../theme/ThemeContext';
import { HeroPlayerDeck } from '../components/HeroPlayerDeck';

interface HeroSectionProps {
  onExplore: () => void;
}

export function HeroSection({ onExplore }: HeroSectionProps) {
  const { t } = useLanguage();
  const { theme } = useTheme();

  const sceneSrc =
    theme === 'dark'
      ? './assets/scenes/hero-studio-dark.jpg'
      : './assets/scenes/hero-studio-light.jpg';
  const sceneAlt = theme === 'dark' ? t.hero.sceneAltDark : t.hero.sceneAltLight;

  return (
    <section id="hero" aria-labelledby="hero-heading" className="viewport-slide">
      {/* Full-bleed paired studio photography backdrop (Dark & Light) with directional edge scrim */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <img
          src={sceneSrc}
          alt={sceneAlt}
          width={1920}
          height={1080}
          className="h-full w-full object-cover object-right opacity-95"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(96deg, var(--hero-scrim-left) 0%, var(--hero-scrim-mid) 52%, var(--hero-scrim-right) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-32"
          style={{
            background: 'linear-gradient(to top, var(--hero-vignette-bottom) 0%, transparent 100%)',
          }}
        />
      </div>

      {/* Full-height framed studio layout: main stage centered + docked hardware spec bar at bottom */}
      <div className="slide-inner-framed">
        <div className="my-auto grid grid-cols-1 items-center gap-5 sm:gap-7 lg:grid-cols-12 lg:gap-12">
          {/* Left column: display headline + concise value prop + 2 actions */}
          <div className="lg:col-span-7">
            <h1 id="hero-heading" className="heading-hero max-w-[18ch]">
              {t.hero.headline}
            </h1>

            <p className="body-lead mt-4 sm:mt-5">{t.hero.subtitle}</p>

            <div className="mt-5 sm:mt-7 flex flex-wrap items-center gap-3">
              <a
                href={SITE_CONFIG.releasesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="studio-btn-primary inline-flex h-11 sm:h-12 items-center gap-2 rounded-[8px] px-5 sm:px-6 text-[14px] font-medium"
              >
                <Download size={16} strokeWidth={1.5} aria-hidden="true" />
                <span>{t.hero.primaryCta}</span>
              </a>

              <button
                type="button"
                onClick={onExplore}
                className="studio-btn-secondary inline-flex h-11 sm:h-12 items-center gap-2 rounded-[8px] px-4 sm:px-5 text-[14px] font-medium cursor-pointer"
              >
                <span>{t.hero.secondaryCta}</span>
                <ArrowDown size={15} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right column: elevated interactive VibeMusic Studio Deck */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <HeroPlayerDeck />
          </div>
        </div>

        {/* Full-width docked studio capability rail eliminating dead bottom space */}
        <div
          className="hidden md:grid grid-cols-5 divide-x border-t py-3.5"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          {t.hero.bottomSpecs.map((spec, idx) => (
            <div
              key={spec.label}
              className={idx === 0 ? 'pr-4' : 'px-4'}
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <p className="text-[11px] text-[var(--text-muted)]">{spec.label}</p>
              <p className="font-mono-tabular mt-0.5 text-[12px] font-medium text-[var(--text-primary)]">
                {spec.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
