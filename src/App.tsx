import { useCallback, useEffect, useRef, useState } from 'react';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { ThemeProvider } from './theme/ThemeContext';
import { StudioHeader } from './components/StudioHeader';
import { SectionRail } from './components/SectionRail';
import { HeroSection } from './sections/HeroSection';
import { AudioEngineSection } from './sections/AudioEngineSection';
import { LyricsDiscoverySection } from './sections/LyricsDiscoverySection';
import { PrivacySyncSection } from './sections/PrivacySyncSection';
import { DownloadSection } from './sections/DownloadSection';
import { ContactFooterSection } from './sections/ContactFooterSection';

const SECTION_IDS = ['hero', 'audio', 'lyrics', 'privacy', 'download', 'contact'] as const;

function LandingShell() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLElement | null>(null);
  const [activeSection, setActiveSection] = useState<string>('hero');

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  // Track which full-viewport slide is currently active
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { root, threshold: [0.55] },
    );

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  // Keyboard navigation between slides (safely bypassed inside form controls)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const idx = SECTION_IDS.indexOf(activeSection as (typeof SECTION_IDS)[number]);
      if (idx === -1) return;

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        if (idx < SECTION_IDS.length - 1) {
          e.preventDefault();
          scrollToSection(SECTION_IDS[idx + 1]);
        }
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        if (idx > 0) {
          e.preventDefault();
          scrollToSection(SECTION_IDS[idx - 1]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSection, scrollToSection]);

  return (
    <>
      <a
        href="#hero"
        onClick={(e) => {
          e.preventDefault();
          scrollToSection('hero');
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-2 focus:z-50 focus:rounded-lg focus:px-3 focus:py-2 focus:text-sm"
        style={{
          backgroundColor: 'var(--primary-btn-bg)',
          color: 'var(--primary-btn-fg)',
        }}
      >
        {t.meta.skipToContent}
      </a>

      <StudioHeader activeSection={activeSection} onNavigate={scrollToSection} />
      <SectionRail activeSection={activeSection} onNavigate={scrollToSection} />

      <main ref={containerRef} className="snap-container">
        <HeroSection onExplore={() => scrollToSection('audio')} />
        <AudioEngineSection />
        <LyricsDiscoverySection />
        <PrivacySyncSection />
        <DownloadSection />
        <ContactFooterSection />
      </main>
    </>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <LandingShell />
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
