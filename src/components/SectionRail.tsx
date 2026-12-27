import { useLanguage } from '../i18n/LanguageContext';

interface SectionRailProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function SectionRail({ activeSection, onNavigate }: SectionRailProps) {
  const { t } = useLanguage();
  const activeIdx = Math.max(
    0,
    t.nav.sections.findIndex((s) => s.id === activeSection),
  );

  return (
    <nav
      aria-label={t.nav.sectionRailLabel}
      className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 xl:flex flex-col items-center gap-2.5"
    >
      <span
        aria-live="polite"
        className="font-mono-tabular mb-1 text-[11px] text-[var(--text-muted)]"
      >
        {String(activeIdx + 1).padStart(2, '0')}/{String(t.nav.sections.length).padStart(2, '0')}
      </span>

      <div className="flex flex-col items-center gap-1.5">
        {t.nav.sections.map((section) => {
          const isActive = section.id === activeSection;
          return (
            <button
              key={section.id}
              type="button"
              onClick={() => onNavigate(section.id)}
              aria-label={section.label}
              aria-current={isActive ? 'step' : undefined}
              title={section.label}
              className="group flex h-7 w-7 items-center justify-center rounded-md cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="block w-[2px] rounded-full transition-all"
                style={{
                  height: isActive ? '20px' : '8px',
                  backgroundColor: isActive ? 'var(--accent)' : 'var(--border-strong)',
                }}
              />
            </button>
          );
        })}
      </div>
    </nav>
  );
}
