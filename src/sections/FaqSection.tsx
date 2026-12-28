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
        {/* Clean accordion immediately under short header on mobile; 2-col with quiet prompt on desktop */}
        <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-6">
          <div className="lg:col-span-4 lg:row-start-1 lg:self-end">
            <RevealBlock isActive={isActive} delay={0.02} yOffset={16}>
              <h2 id="faq-heading" className="heading-section">
                {t.faq.headline}
              </h2>
              <p className="body-lead mt-2.5">{t.faq.subtitle}</p>
            </RevealBlock>
          </div>

          <RevealBlock
            isActive={isActive}
            delay={0.08}
            yOffset={20}
            className="lg:col-span-8 lg:col-start-5 lg:row-span-2 lg:row-start-1 lg:self-center"
          >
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
                        className="flex min-h-[52px] w-full items-center justify-between gap-3 px-4 sm:px-5 py-3 text-left transition-colors hover:bg-[var(--surface-raised)] cursor-pointer"
                      >
                        <span className="text-[14px] sm:text-[15px] font-medium leading-snug text-[var(--text-primary)]">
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
                          transition={{ duration: 0.22, ease: STUDIO_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="px-4 sm:px-5 pb-3.5 pt-0.5 text-[13px] sm:text-[14px] leading-relaxed text-[var(--text-secondary)]">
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

          <RevealBlock
            isActive={isActive}
            delay={0.14}
            yOffset={12}
            className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:col-start-1 lg:row-start-2 lg:self-start"
          >
            <span className="text-[13px] text-[var(--text-muted)]">{t.faq.contactPrompt}</span>
            <button
              type="button"
              onClick={onContact}
              className="studio-btn-secondary inline-flex min-h-[38px] items-center gap-1.5 rounded-[8px] px-3.5 text-[13px] font-medium cursor-pointer"
            >
              <span>{t.faq.contactCta}</span>
              <ArrowDown size={14} strokeWidth={1.5} className="icon-nudge-down" aria-hidden="true" />
            </button>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
