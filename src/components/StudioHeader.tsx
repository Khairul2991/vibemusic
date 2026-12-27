import { useState } from 'react';
import { Menu, Moon, Sun, X, Download } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { useLanguage } from '../i18n/LanguageContext';
import { useTheme } from '../theme/ThemeContext';
import { VibeLogoMark } from './VibeLogoMark';

interface StudioHeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function StudioHeader({ activeSection, onNavigate }: StudioHeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { id: 'audio', label: t.nav.audio },
    { id: 'lyrics', label: t.nav.lyrics },
    { id: 'privacy', label: t.nav.privacy },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 h-[56px] border-b"
      style={{
        backgroundColor: 'var(--surface-deep)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Brand lockup */}
        <button
          type="button"
          onClick={() => handleLinkClick('hero')}
          className="flex items-center gap-2.5 rounded-lg py-1.5 pr-2 text-left transition-opacity hover:opacity-90 cursor-pointer"
        >
          <VibeLogoMark size={24} className="shrink-0 text-[var(--text-primary)]" />
          <span className="text-[16px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
            {SITE_CONFIG.appName}
          </span>
        </button>

        {/* Quiet center links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className="relative flex h-9 items-center rounded-lg px-3 text-[14px] font-medium transition-colors cursor-pointer"
                style={{
                  color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                  backgroundColor: isActive ? 'var(--surface-raised)' : 'transparent',
                }}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-3 right-3 h-[2px] rounded-full"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right controls: EN/ID switch, theme toggle, primary Download CTA */}
        <div className="flex items-center gap-2">
          {/* Language segmented switch */}
          <div
            role="group"
            aria-label={t.nav.languageLabel}
            className="flex h-9 items-center rounded-lg border p-0.5"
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
                  className="font-mono-tabular flex h-7 min-w-[34px] items-center justify-center rounded-[6px] px-2 text-[12px] font-medium transition-colors cursor-pointer"
                  style={{
                    backgroundColor: selected ? 'var(--surface-raised)' : 'transparent',
                    color: selected ? 'var(--text-primary)' : 'var(--text-muted)',
                  }}
                >
                  {code === 'en' ? 'EN' : 'ID'}
                </button>
              );
            })}
          </div>

          {/* Dark / Light toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t.nav.switchToLight : t.nav.switchToDark}
            className="flex h-9 w-9 items-center justify-center rounded-lg border transition-colors cursor-pointer"
            style={{
              backgroundColor: 'var(--surface-card)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-secondary)',
            }}
          >
            {theme === 'dark' ? (
              <Sun size={18} strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Moon size={18} strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>

          {/* Desktop primary header action */}
          <button
            type="button"
            onClick={() => handleLinkClick('download')}
            className="studio-btn-primary hidden sm:inline-flex h-9 items-center gap-2 rounded-lg px-3.5 text-[13px] font-medium cursor-pointer"
          >
            <Download size={15} strokeWidth={1.5} aria-hidden="true" />
            <span>{t.nav.download}</span>
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="flex md:hidden h-9 w-9 items-center justify-center rounded-lg border cursor-pointer"
            style={{
              backgroundColor: 'var(--surface-card)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
          >
            {mobileOpen ? (
              <X size={18} strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu size={18} strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation dropdown */}
      {mobileOpen && (
        <div
          className="md:hidden border-b px-4 py-3"
          style={{
            backgroundColor: 'var(--surface-card)',
            borderColor: 'var(--border-hairline)',
            boxShadow: 'var(--shadow-soft)',
          }}
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {t.nav.sections.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => handleLinkClick(section.id)}
                  className="flex h-11 items-center justify-between rounded-lg px-3 text-left text-[15px] font-medium cursor-pointer"
                  style={{
                    backgroundColor: isActive ? 'var(--surface-raised)' : 'transparent',
                    color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                  }}
                >
                  <span>{section.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: 'var(--accent)' }}
                    />
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
