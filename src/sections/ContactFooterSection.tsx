import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { useLanguage } from '../i18n/LanguageContext';
import { IconMorph, RevealBlock, STUDIO_SPRING } from '../motion/primitives';
import { ContactForm } from '../components/ContactForm';
import { VibeLogoMark } from '../components/VibeLogoMark';

interface ContactFooterSectionProps {
  isActive: boolean;
}

export function ContactFooterSection({ isActive }: ContactFooterSectionProps) {
  const { t } = useLanguage();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState<string | undefined>(undefined);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contactEmail);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="viewport-slide slide-canvas-lit"
    >
      <div className="slide-inner-framed">
        {/* Main contact grid centered vertically */}
        <div className="my-auto grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-12">
          {/* Left column: context + gliding quick subject chips + direct email & GitHub */}
          <div className="lg:col-span-5">
            <RevealBlock isActive={isActive} delay={0.02} yOffset={16}>
              <h2 id="contact-heading" className="heading-section">
                {t.contact.headline}
              </h2>
              <p className="body-lead mt-2.5">{t.contact.subtitle}</p>
            </RevealBlock>

            {/* 1-click subject topic chips with gliding active highlight */}
            <RevealBlock isActive={isActive} delay={0.09} yOffset={14} className="mt-4 block">
              <p className="text-[11px] font-medium text-[var(--text-muted)]">
                {t.contact.topicsLabel}
              </p>
              <div className="mt-2 flex flex-wrap gap-2 sm:gap-1.5">
                {t.contact.topics.map((topic) => {
                  const active = selectedSubject === topic.subject;
                  return (
                    <motion.button
                      key={topic.label}
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedSubject(topic.subject)}
                      className="relative min-h-[36px] sm:min-h-0 sm:h-8 rounded-[7px] border px-3 sm:px-2.5 text-[12px] font-medium transition-colors cursor-pointer"
                      style={{
                        backgroundColor: 'var(--surface-card)',
                        borderColor: 'var(--border-hairline)',
                        color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                      }}
                    >
                      {active && (
                        <motion.span
                          layoutId="contact-topic-pill"
                          transition={STUDIO_SPRING}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-[-1px] rounded-[7px] border"
                          style={{
                            backgroundColor: 'var(--accent-muted)',
                            borderColor: 'var(--accent)',
                          }}
                        />
                      )}
                      <span className="relative z-10">{topic.label}</span>
                    </motion.button>
                  );
                })}
              </div>
            </RevealBlock>

            {/* Direct email & GitHub card */}
            <RevealBlock isActive={isActive} delay={0.14} yOffset={14}>
              <div
                className="interactive-surface mt-4 divide-y rounded-[12px] border"
                style={{
                  backgroundColor: 'var(--surface-card)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 px-3.5 sm:px-4 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] text-[var(--text-muted)]">{t.contact.directEmailLabel}</p>
                    <a
                      href={`mailto:${SITE_CONFIG.contactEmail}`}
                      className="font-mono-tabular mt-0.5 inline-flex max-w-full items-center gap-1.5 text-[13px] font-medium text-[var(--text-primary)] hover:underline"
                    >
                      <Mail size={14} strokeWidth={1.5} className="shrink-0" style={{ color: 'var(--accent)' }} aria-hidden="true" />
                      <span className="truncate">{SITE_CONFIG.contactEmail}</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="studio-btn-secondary inline-flex min-h-[36px] sm:min-h-0 sm:h-8 shrink-0 items-center gap-1.5 rounded-[6px] px-3 sm:px-2.5 text-[12px] font-medium cursor-pointer"
                  >
                    <IconMorph iconKey={copiedEmail ? 'copied' : 'copy'}>
                      {copiedEmail ? (
                        <Check size={13} strokeWidth={1.75} style={{ color: 'var(--positive)' }} aria-hidden="true" />
                      ) : (
                        <Copy size={13} strokeWidth={1.5} aria-hidden="true" />
                      )}
                    </IconMorph>
                    <span>{copiedEmail ? t.contact.copiedEmail : t.contact.copyEmail}</span>
                  </button>
                </div>

                <div
                  className="flex items-center justify-between gap-3 px-3.5 sm:px-4 py-3"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <div className="min-w-0">
                    <p className="text-[11px] text-[var(--text-muted)]">{t.contact.githubLabel}</p>
                    <a
                      href={SITE_CONFIG.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group font-mono-tabular mt-0.5 inline-flex max-w-full items-center gap-1 text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline"
                    >
                      <span className="truncate">{t.contact.githubLinkText}</span>
                      <ArrowUpRight size={13} strokeWidth={1.5} className="icon-nudge-up-right shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              <p className="mt-3 text-[12px] leading-relaxed text-[var(--text-muted)]">
                {t.contact.helperNote}
              </p>
            </RevealBlock>
          </div>

          {/* Right column: mailto subject + message compose form */}
          <RevealBlock isActive={isActive} delay={0.12} yOffset={20} className="lg:col-span-7">
            <ContactForm presetSubject={selectedSubject} />
          </RevealBlock>
        </div>

        {/* Docked bottom footer with safe-area bottom clearance */}
        <footer
          className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2 border-t pt-3.5 text-[12px] text-[var(--text-muted)]"
          style={{
            borderColor: 'var(--border-hairline)',
            paddingBottom: 'max(16px, var(--safe-bottom))',
          }}
        >
          <div className="flex items-center gap-2">
            <VibeLogoMark size={16} className="shrink-0 text-[var(--text-secondary)]" />
            <span>{t.contact.footer.tagline}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <a
              href={SITE_CONFIG.releasesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text-primary)] hover:underline"
            >
              {t.contact.footer.releasesLink}
            </a>
            <span className="font-mono-tabular">
              {t.contact.footer.privacyNote}
            </span>
          </div>
        </footer>
      </div>
    </section>
  );
}
