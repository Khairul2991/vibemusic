import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X, Download } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { useLanguage } from '../i18n/LanguageContext';
import { useTheme } from '../theme/ThemeContext';
import { IconMorph, STUDIO_EASE, STUDIO_SPRING } from '../motion/primitives';
import { VibeLogoMark } from './VibeLogoMark';

interface StudioHeaderProps {
  activeSection: string;
  scrollProgress: number;
  onNavigate: (sectionId: string) => void;
}

export function StudioHeader({ activeSection, scrollProgress, onNavigate }: StudioHeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { id: 'audio', label: t.nav.audio },
    { id: 'lyrics', label: t.nav.lyrics },
    { id: 'privacy', label: t.nav.privacy },
    { id: 'faq', label: t.nav.faq },
    { id: 'contact', label: t.nav.contact },
  ];

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-40 border-b"
        style={{
          paddingTop: 'var(--safe-top)',
          backgroundColor: 'var(--surface-deep)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div className="mx-auto flex h-[56px] max-w-[1360px] items-center justify-between gap-2 px-3 sm:px-6 lg:px-12">
          {/* Brand lockup with subtle tactile tap */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => handleLinkClick('hero')}
            className="group flex min-h-[44px] items-center gap-2 rounded-lg py-1.5 pr-1.5 text-left transition-opacity hover:opacity-90 cursor-pointer shrink-0"
          >
            <span className="inline-flex transition-transform duration-300 group-hover:rotate-[-10deg]">
              <VibeLogoMark size={24} className="shrink-0 text-[var(--text-primary)]" />
            </span>
            <span className="text-[15px] sm:text-[16px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
              {SITE_CONFIG.appName}
            </span>
          </motion.button>

          {/* Quiet center links with shared-element gliding indicator */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className="relative flex h-9 items-center rounded-lg px-3 lg:px-3.5 text-[14px] font-medium transition-colors hover:text-[var(--text-primary)] cursor-pointer"
                  style={{
                    color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="header-nav-bg"
                      transition={STUDIO_SPRING}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-lg"
                      style={{ backgroundColor: 'var(--surface-raised)' }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="header-nav-underline"
                      transition={STUDIO_SPRING}
                      aria-hidden="true"
                      className="absolute bottom-0 left-3 right-3 lg:left-3.5 lg:right-3.5 z-10 h-[2px] rounded-full"
                      style={{ backgroundColor: 'var(--accent)' }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right controls: gliding EN/ID pill, rotating theme toggle, primary Download CTA */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Language segmented switch with gliding pill */}
            <div
              role="group"
              aria-label={t.nav.languageLabel}
              className="relative flex h-10 sm:h-9 items-center rounded-lg border p-0.5"
              style={{
                backgroundColor: 'var(--surface-card)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              {(['en', 'id'] as const).map((code) => {
                const selected = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={selected}
                    className="font-mono-tabular relative flex h-8 sm:h-7 min-w-[34px] items-center justify-center rounded-[6px] px-2 text-[12px] font-medium transition-colors cursor-pointer"
                    style={{
                      color: selected ? 'var(--text-primary)' : 'var(--text-muted)',
                    }}
                  >
                    {selected && (
                      <motion.span
                        layoutId="lang-switch-pill"
                        transition={STUDIO_SPRING}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-[6px]"
                        style={{ backgroundColor: 'var(--surface-raised)' }}
                      />
                    )}
                    <span className="relative z-10">{code === 'en' ? 'EN' : 'ID'}</span>
                  </button>
                );
              })}
            </div>

            {/* Dark / Light toggle with rotating sun/moon morph */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? t.nav.switchToLight : t.nav.switchToDark}
              className="interactive-surface flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-lg border cursor-pointer"
              style={{
                backgroundColor: 'var(--surface-card)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-secondary)',
              }}
            >
              <IconMorph iconKey={theme} rotate>
                {theme === 'dark' ? (
                  <Sun size={18} strokeWidth={1.5} aria-hidden="true" />
                ) : (
                  <Moon size={18} strokeWidth={1.5} aria-hidden="true" />
                )}
              </IconMorph>
            </motion.button>

            {/* Desktop primary header action */}
            <button
              type="button"
              onClick={() => handleLinkClick('download')}
              className="studio-btn-primary hidden sm:inline-flex h-9 items-center gap-2 rounded-lg px-3.5 text-[13px] font-medium cursor-pointer"
            >
              <Download size={15} strokeWidth={1.5} className="icon-nudge-down" aria-hidden="true" />
              <span>{t.nav.download}</span>
            </button>

            {/* Mobile menu toggle */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="flex md:hidden h-10 w-10 items-center justify-center rounded-lg border cursor-pointer"
              style={{
                backgroundColor: 'var(--surface-card)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
            >
              <IconMorph iconKey={mobileOpen ? 'close' : 'open'} rotate>
                {mobileOpen ? (
                  <X size={18} strokeWidth={1.5} aria-hidden="true" />
                ) : (
                  <Menu size={18} strokeWidth={1.5} aria-hidden="true" />
                )}
              </IconMorph>
            </motion.button>
          </div>
        </div>

        {/* Razor-sharp 2px live scroll progress rail along header bottom hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden"
        >
          <div
            className="h-full w-full origin-left transition-transform duration-150 ease-out"
            style={{
              transform: `scaleX(${scrollProgress})`,
              backgroundColor: 'var(--accent)',
            }}
          />
        </div>

        {/* Smooth mobile navigation drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: STUDIO_EASE }}
              className="md:hidden max-h-[calc(100dvh-56px)] overflow-y-auto border-b px-4 py-3.5"
              style={{
                backgroundColor: 'var(--surface-card)',
                borderColor: 'var(--border-hairline)',
                boxShadow: 'var(--shadow-console)',
              }}
            >
              <nav aria-label="Mobile" className="flex flex-col gap-1">
                {t.nav.sections.map((section, idx) => {
                  const isActive = activeSection === section.id;
                  return (
                    <motion.button
                      key={section.id}
                      type="button"
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: idx * 0.025, ease: STUDIO_EASE }}
                      onClick={() => handleLinkClick(section.id)}
                      className="flex min-h-[44px] items-center justify-between rounded-lg px-3.5 text-left text-[15px] font-medium cursor-pointer"
                      style={{
                        backgroundColor: isActive ? 'var(--surface-raised)' : 'transparent',
                        color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                      }}
                    >
                      <span>{section.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: 'var(--accent)' }}
                        />
                      )}
                    </motion.button>
                  );
                })}
              </nav>

              <div
                className="mt-3 border-t pt-3 sm:hidden"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <a
                  href={SITE_CONFIG.releasesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="studio-btn-primary flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[8px] px-4 text-[14px] font-medium"
                >
                  <Download size={16} strokeWidth={1.5} className="icon-nudge-down" aria-hidden="true" />
                  <span>{t.hero.primaryCta}</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Backdrop scrim behind mobile drawer for easy outside-tap dismiss */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.button
            type="button"
            aria-label={t.nav.closeMenu}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-30 md:hidden cursor-default"
            style={{ backgroundColor: 'rgba(8, 13, 20, 0.45)' }}
          />
        )}
      </AnimatePresence>
    </>
  );
}
