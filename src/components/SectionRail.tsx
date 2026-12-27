import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '../i18n/LanguageContext';
import { STUDIO_EASE, STUDIO_SPRING } from '../motion/primitives';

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
  const currentNum = String(activeIdx + 1).padStart(2, '0');
  const totalNum = String(t.nav.sections.length).padStart(2, '0');

  return (
    <nav
      aria-label={t.nav.sectionRailLabel}
      className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 xl:flex flex-col items-center gap-2.5"
    >
      {/* Vertically ticking slide counter */}
      <div
        aria-live="polite"
        className="font-mono-tabular mb-1 flex h-4 items-center overflow-hidden text-[11px] text-[var(--text-muted)]"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={currentNum}
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -8, opacity: 0 }}
            transition={{ duration: 0.18, ease: STUDIO_EASE }}
            style={{ color: 'var(--text-primary)' }}
          >
            {currentNum}
          </motion.span>
        </AnimatePresence>
        <span>/{totalNum}</span>
      </div>

      {/* Gliding indicator rail with subtle hover label tooltips */}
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
              className="group relative flex h-7 w-7 items-center justify-center rounded-md cursor-pointer"
            >
              {/* Hover slide label pill */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-8 whitespace-nowrap rounded-[6px] border px-2 py-1 text-[11px] font-medium opacity-0 translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0"
                style={{
                  backgroundColor: 'var(--surface-card)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-primary)',
                  boxShadow: 'var(--shadow-soft)',
                }}
              >
                {section.label}
              </span>

              <span className="relative flex h-5 w-[3px] items-center justify-center">
                <span
                  aria-hidden="true"
                  className="block h-2 w-[2px] rounded-full transition-colors duration-200 group-hover:bg-[var(--text-secondary)]"
                  style={{ backgroundColor: 'var(--border-strong)' }}
                />
                {isActive && (
                  <motion.span
                    layoutId="section-rail-active"
                    transition={STUDIO_SPRING}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: 'var(--accent)' }}
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
