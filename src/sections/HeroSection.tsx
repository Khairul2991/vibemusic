import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, Download } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { useLanguage } from '../i18n/LanguageContext';
import { useTheme } from '../theme/ThemeContext';
import { RevealBlock, STUDIO_EASE } from '../motion/primitives';
import { HeroPlayerDeck } from '../components/HeroPlayerDeck';

interface HeroSectionProps {
  isActive: boolean;
  onExplore: () => void;
}

export function HeroSection({ isActive, onExplore }: HeroSectionProps) {
  const { t } = useLanguage();
  const { theme } = useTheme();

  const sceneSrc =
    theme === 'dark'
      ? './assets/scenes/hero-studio-dark.jpg'
      : './assets/scenes/hero-studio-light.jpg';
  const sceneAlt = theme === 'dark' ? t.hero.sceneAltDark : t.hero.sceneAltLight;

  return (
    <section id="hero" aria-labelledby="hero-heading" className="viewport-slide">
      {/* Full-bleed paired studio photography backdrop with smooth Dark <-> Light crossfade */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="sync" initial={false}>
          <motion.img
            key={theme}
            src={sceneSrc}
            alt={sceneAlt}
            width={1920}
            height={1080}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 0.95, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: STUDIO_EASE }}
            className="absolute inset-0 h-full w-full object-cover object-right"
          />
        </AnimatePresence>
        {/* Desktop directional studio scrim */}
        <div
          className="hidden lg:block absolute inset-0"
          style={{
            background:
              'linear-gradient(96deg, var(--hero-scrim-left) 0%, var(--hero-scrim-mid) 52%, var(--hero-scrim-right) 100%)',
          }}
        />
        {/* Mobile vertical scrim keeping headline and player legible over backdrop */}
        <div
          className="lg:hidden absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, var(--hero-scrim-mobile-top) 0%, var(--hero-scrim-mobile-mid) 54%, var(--hero-scrim-mobile-bottom) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-32"
          style={{
            background: 'linear-gradient(to top, var(--hero-vignette-bottom) 0%, transparent 100%)',
          }}
        />
      </div>

      {/* Full-height framed layout */}
      <div className="slide-inner-framed">
        <div className="my-auto grid grid-cols-1 items-center gap-6 sm:gap-7 lg:grid-cols-12 lg:gap-12">
          {/* Left column: staggered headline, lead copy, and tactile CTAs */}
          <div className="lg:col-span-7">
            <RevealBlock isActive={isActive} delay={0.02} yOffset={20}>
              <h1 id="hero-heading" className="heading-hero max-w-[18ch]">
                {t.hero.headline}
              </h1>
            </RevealBlock>

            <RevealBlock isActive={isActive} delay={0.09} yOffset={16}>
              <p className="body-lead mt-3.5 sm:mt-5">{t.hero.subtitle}</p>
            </RevealBlock>

            <RevealBlock isActive={isActive} delay={0.16} yOffset={14}>
              <div className="mt-5 sm:mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
                <a
                  href={SITE_CONFIG.releasesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="studio-btn-primary inline-flex min-h-[44px] sm:h-12 items-center justify-center gap-2 rounded-[8px] px-5 sm:px-6 text-[14px] font-medium"
                >
                  <Download size={16} strokeWidth={1.5} className="icon-nudge-down" aria-hidden="true" />
                  <span>{t.hero.primaryCta}</span>
                </a>

                <button
                  type="button"
                  onClick={onExplore}
                  className="studio-btn-secondary inline-flex min-h-[44px] sm:h-12 items-center justify-center gap-2 rounded-[8px] px-4 sm:px-5 text-[14px] font-medium cursor-pointer"
                >
                  <span>{t.hero.secondaryCta}</span>
                  <ArrowDown size={15} strokeWidth={1.5} className="icon-nudge-down" aria-hidden="true" />
                </button>
              </div>
            </RevealBlock>
          </div>

          {/* Right column: elevated interactive VibeMusic Player Deck */}
          <RevealBlock
            isActive={isActive}
            delay={0.14}
            yOffset={22}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <HeroPlayerDeck isActive={isActive} />
          </RevealBlock>
        </div>

        {/* Full-width docked bottom spec rail (5-col desktop, compact 2x2 mobile grid) */}
        <RevealBlock isActive={isActive} delay={0.22} yOffset={12}>
          <div
            className="grid grid-cols-2 gap-x-4 gap-y-3 border-t py-4 md:hidden"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            {t.hero.bottomSpecs.slice(0, 4).map((spec) => (
              <div key={spec.label} className="min-w-0">
                <p className="text-[11px] text-[var(--text-muted)]">{spec.label}</p>
                <p className="font-mono-tabular mt-0.5 text-[12px] font-medium leading-snug text-[var(--text-primary)]">
                  {spec.value}
                </p>
              </div>
            ))}
          </div>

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
        </RevealBlock>
      </div>
    </section>
  );
}
