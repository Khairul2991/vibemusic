import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { useLanguage } from '../i18n/LanguageContext';
import { ContactForm } from '../components/ContactForm';
import { VibeLogoMark } from '../components/VibeLogoMark';

export function ContactFooterSection() {
  const { t } = useLanguage();
  const [copiedEmail, setCopiedEmail] = useState(false);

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
    <section id="contact" aria-labelledby="contact-heading" className="viewport-slide">
      <div className="slide-inner-footer">
        {/* Main contact area centered vertically */}
        <div className="my-auto grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-10">
          {/* Left column: context + direct email copy + public repo */}
          <div className="lg:col-span-5">
            <h2 id="contact-heading" className="heading-section">
              {t.contact.headline}
            </h2>
            <p className="body-lead mt-2.5">{t.contact.subtitle}</p>

            {/* Direct email & GitHub links */}
            <div
              className="mt-4 divide-y rounded-[12px] border"
              style={{
                backgroundColor: 'var(--surface-card)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div className="flex items-center justify-between gap-3 px-3.5 py-2.5">
                <div className="min-w-0">
                  <p className="text-[11px] text-[var(--text-muted)]">{t.contact.directEmailLabel}</p>
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="font-mono-tabular mt-0.5 inline-flex items-center gap-1.5 truncate text-[13px] font-medium text-[var(--text-primary)] hover:underline"
                  >
                    <Mail size={14} strokeWidth={1.5} style={{ color: 'var(--accent)' }} aria-hidden="true" />
                    <span>{SITE_CONFIG.contactEmail}</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="studio-btn-secondary inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[6px] px-2.5 text-[12px] font-medium cursor-pointer"
                >
                  {copiedEmail ? (
                    <Check size={13} strokeWidth={1.75} style={{ color: 'var(--positive)' }} aria-hidden="true" />
                  ) : (
                    <Copy size={13} strokeWidth={1.5} aria-hidden="true" />
                  )}
                  <span>{copiedEmail ? t.contact.copiedEmail : t.contact.copyEmail}</span>
                </button>
              </div>

              <div
                className="hidden sm:flex items-center justify-between gap-3 px-3.5 py-2.5"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <div className="min-w-0">
                  <p className="text-[11px] text-[var(--text-muted)]">{t.contact.githubLabel}</p>
                  <a
                    href={SITE_CONFIG.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono-tabular mt-0.5 inline-flex items-center gap-1 truncate text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline"
                  >
                    <span>{t.contact.githubLinkText}</span>
                    <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <p className="mt-3 hidden lg:block text-[12px] leading-relaxed text-[var(--text-muted)]">
              {t.contact.helperNote}
            </p>
          </div>

          {/* Right column: mailto subject + message form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>

        {/* Quiet bottom studio footer docked cleanly inside slide 06 */}
        <footer
          className="flex flex-wrap items-center justify-between gap-2 border-t py-3 text-[12px] text-[var(--text-muted)]"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div className="flex items-center gap-2">
            <VibeLogoMark size={16} className="text-[var(--text-secondary)]" />
            <span>{t.contact.footer.tagline}</span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={SITE_CONFIG.releasesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text-primary)] hover:underline"
            >
              {t.contact.footer.releasesLink}
            </a>
            <span className="font-mono-tabular hidden sm:inline">
              {t.contact.footer.privacyNote}
            </span>
          </div>
        </footer>
      </div>
    </section>
  );
}
