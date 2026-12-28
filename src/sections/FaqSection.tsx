import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ChevronDown } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { RevealBlock, STUDIO_EASE, STUDIO_SPRING } from '../motion/primitives';

interface FaqSectionProps {
  isActive: boolean;
  onContact: () => void;
}

export function FaqSection({ isActive, onContact }: FaqSectionProps) {
  const { t } = useLanguage();
  const [openId, setOpenId] = useState<string>(t.faq.items[0]?.id ?? 'piracy');

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="viewport-slide slide-chamber"
    >
      <div aria-hidden="true" className="studio-grid-overlay" />

      <div className="slide-inner">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-12">
          {/* Left column: section heading, summary, and direct contact prompt */}
          <div className="lg:col-span-4">
            <RevealBlock isActive={isActive} delay={0.02} yOffset={16}>
              <h2 id="faq-heading" className="heading-section">
                {t.faq.headline}
              </h2>
              <p className="body-lead mt-3">{t.faq.subtitle}</p>
            </RevealBlock>

            <RevealBlock isActive={isActive} delay={0.12} yOffset={14}>
              <div
                className="mt-5 sm:mt-6 rounded-[12px] border p-4"
                style={{
                  backgroundColor: 'var(--surface-card)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                <p className="text-[13px] leading-relaxed text-[var(--text-secondary)]">
                  {t.faq.contactPrompt}
                </p>
                <button
                  type="button"
                  onClick={onContact}
                  className="studio-btn-secondary mt-3 inline-flex min-h-[40px] w-full sm:w-auto items-center justify-center gap-2 rounded-[8px] px-4 text-[13px] font-medium cursor-pointer"
                >
                  <span>{t.faq.contactCta}</span>
                  <ArrowDown size={14} strokeWidth={1.5} className="icon-nudge-down" aria-hidden="true" />
                </button>
              </div>
            </RevealBlock>
          </div>

          {/* Right column: single-open accordion so desktop stays cleanly within 100dvh */}
          <RevealBlock isActive={isActive} delay={0.09} yOffset={20} className="lg:col-span-8">
            <div
              className="interactive-surface overflow-hidden rounded-[16px] border divide-y"
              style={{
                backgroundColor: 'var(--surface-card)',
                borderColor: 'var(--border-strong)',
                boxShadow: 'var(--shadow-console)',
              }}
            >
              {t.faq.items.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${item.id}`;
                const triggerId = `faq-trigger-${item.id}`;
                return (
                  <div
                    key={item.id}
                    style={{
                      borderColor: 'var(--border-hairline)',
                      backgroundColor: isOpen ? 'var(--surface-raised)' : 'transparent',
                    }}
                    className="transition-colors duration-200"
                  >
                    <h3 className="m-0">
                      <button
                        id={triggerId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="flex min-h-[52px] w-full items-center justify-between gap-4 px-4 sm:px-5 py-3.5 text-left transition-colors hover:bg-[var(--surface-raised)] cursor-pointer"
                      >
                        <span
                          className="text-[14px] sm:text-[15px] font-medium leading-snug"
                          style={{
                            color: isOpen ? 'var(--text-primary)' : 'var(--text-primary)',
                          }}
                        >
                          {item.question}
                        </span>
                        <motion.span
                          aria-hidden="true"
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={STUDIO_SPRING}
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] border"
                          style={{
                            backgroundColor: isOpen ? 'var(--accent-muted)' : 'var(--surface-deep)',
                            borderColor: isOpen ? 'var(--accent)' : 'var(--border-hairline)',
                            color: isOpen ? 'var(--accent)' : 'var(--text-muted)',
                          }}
                        >
                          <ChevronDown size={15} strokeWidth={1.75} />
                        </motion.span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={triggerId}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.24, ease: STUDIO_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="px-4 sm:px-5 pb-4 pt-0.5 text-[13px] sm:text-[14px] leading-relaxed text-[var(--text-secondary)]">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
