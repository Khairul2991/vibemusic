import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Mail } from 'lucide-react';
import { buildMailtoHref, SITE_CONFIG } from '../config/site';
import { useLanguage } from '../i18n/LanguageContext';
import { IconMorph, STUDIO_EASE } from '../motion/primitives';

interface FieldErrors {
  subject?: string;
  message?: string;
  email?: string;
}

interface ContactFormProps {
  presetSubject?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm({ presetSubject }: ContactFormProps) {
  const { t } = useLanguage();
  const f = t.contact.form;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [openedNotice, setOpenedNotice] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  useEffect(() => {
    if (presetSubject) {
      setSubject(presetSubject);
      setErrors((prev) => ({ ...prev, subject: undefined }));
    }
  }, [presetSubject]);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (!subject.trim()) next.subject = f.errorSubjectRequired;
    if (!message.trim()) next.message = f.errorMessageRequired;
    if (email.trim() && !EMAIL_RE.test(email.trim())) next.email = f.errorEmailInvalid;
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstId = nextErrors.subject
        ? 'contact-subject'
        : nextErrors.message
          ? 'contact-message'
          : 'contact-email';
      document.getElementById(firstId)?.focus();
      return;
    }

    const href = buildMailtoHref({
      subject,
      message,
      senderName: name,
      senderEmail: email,
    });

    setOpenedNotice(true);
    window.location.href = href;
  };

  const handleCopyComposed = async () => {
    const nextErrors = validate();
    if (nextErrors.subject || nextErrors.message) {
      setErrors(nextErrors);
      const firstId = nextErrors.subject ? 'contact-subject' : 'contact-message';
      document.getElementById(firstId)?.focus();
      return;
    }

    const lines = [
      `To: ${SITE_CONFIG.contactEmail}`,
      `Subject: ${subject.trim()}`,
      name.trim() ? `From: ${name.trim()}` : null,
      email.trim() ? `Reply-to: ${email.trim()}` : null,
      '',
      message.trim(),
    ].filter((l): l is string => l !== null);

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2600);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="interactive-surface w-full rounded-[16px] border p-4 sm:p-6"
      style={{
        backgroundColor: 'var(--surface-card)',
        borderColor: 'var(--border-strong)',
        boxShadow: 'var(--shadow-console)',
      }}
    >
      {/* Optional Name & Email row (1-col on mobile, 2-col on sm+; 16px on mobile avoids iOS auto-zoom) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
        <div>
          <div className="mb-1 flex items-center justify-between">
            <label htmlFor="contact-name" className="text-[13px] font-medium text-[var(--text-primary)]">
              {f.nameLabel}
            </label>
            <span className="text-[11px] text-[var(--text-muted)]">
              {f.optionalTag}
            </span>
          </div>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={f.namePlaceholder}
            className="min-h-[44px] sm:min-h-0 sm:h-10 w-full rounded-[8px] border px-3 text-[16px] sm:text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors"
            style={{
              backgroundColor: 'var(--surface-raised)',
              borderColor: 'var(--border-hairline)',
            }}
          />
        </div>

        <div>
          <div className="mb-1 flex items-center justify-between">
            <label htmlFor="contact-email" className="text-[13px] font-medium text-[var(--text-primary)]">
              {f.emailLabel}
            </label>
            <span className="text-[11px] text-[var(--text-muted)]">
              {f.optionalTag}
            </span>
          </div>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              const val = e.target.value;
              setEmail(val);
              if (errors.email && (!val.trim() || EMAIL_RE.test(val.trim()))) {
                setErrors((prev) => ({ ...prev, email: undefined }));
              }
            }}
            onBlur={() => {
              if (email.trim() && !EMAIL_RE.test(email.trim())) {
                setErrors((prev) => ({ ...prev, email: f.errorEmailInvalid }));
              }
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            placeholder={f.emailPlaceholder}
            className="min-h-[44px] sm:min-h-0 sm:h-10 w-full rounded-[8px] border px-3 text-[16px] sm:text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors"
            style={{
              backgroundColor: 'var(--surface-raised)',
              borderColor: errors.email ? 'var(--negative)' : 'var(--border-hairline)',
            }}
          />
          <AnimatePresence>
            {errors.email && (
              <motion.p
                id="contact-email-error"
                role="alert"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: STUDIO_EASE }}
                className="mt-1 text-[12px]"
                style={{ color: 'var(--negative)' }}
              >
                {errors.email}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Required Subject */}
      <div className="mt-3.5">
        <div className="mb-1 flex items-center justify-between">
          <label htmlFor="contact-subject" className="text-[13px] font-medium text-[var(--text-primary)]">
            {f.subjectLabel}
          </label>
          <span className="text-[11px]" style={{ color: 'var(--accent)' }}>
            {f.requiredTag}
          </span>
        </div>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          value={subject}
          onChange={(e) => {
            const val = e.target.value;
            setSubject(val);
            if (errors.subject && val.trim()) {
              setErrors((prev) => ({ ...prev, subject: undefined }));
            }
          }}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
          placeholder={f.subjectPlaceholder}
          className="min-h-[44px] sm:min-h-0 sm:h-10 w-full rounded-[8px] border px-3 text-[16px] sm:text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors"
          style={{
            backgroundColor: 'var(--surface-raised)',
            borderColor: errors.subject ? 'var(--negative)' : 'var(--border-hairline)',
          }}
        />
        <AnimatePresence>
          {errors.subject && (
            <motion.p
              id="contact-subject-error"
              role="alert"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: STUDIO_EASE }}
              className="mt-1 text-[12px]"
              style={{ color: 'var(--negative)' }}
            >
              {errors.subject}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Required Message */}
      <div className="mt-3.5">
        <div className="mb-1 flex items-center justify-between">
          <label htmlFor="contact-message" className="text-[13px] font-medium text-[var(--text-primary)]">
            {f.messageLabel}
          </label>
          <span className="text-[11px]" style={{ color: 'var(--accent)' }}>
            {f.requiredTag}
          </span>
        </div>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={4}
          value={message}
          onChange={(e) => {
            const val = e.target.value;
            setMessage(val);
            if (errors.message && val.trim()) {
              setErrors((prev) => ({ ...prev, message: undefined }));
            }
          }}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          placeholder={f.messagePlaceholder}
          className="w-full resize-none rounded-[8px] border px-3 py-2.5 text-[16px] sm:text-[14px] leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors"
          style={{
            backgroundColor: 'var(--surface-raised)',
            borderColor: errors.message ? 'var(--negative)' : 'var(--border-hairline)',
          }}
        />
        <AnimatePresence>
          {errors.message && (
            <motion.p
              id="contact-message-error"
              role="alert"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: STUDIO_EASE }}
              className="mt-1 text-[12px]"
              style={{ color: 'var(--negative)' }}
            >
              {errors.message}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Actions */}
      <div className="mt-4 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5">
        <button
          type="submit"
          className="studio-btn-primary inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[8px] px-5 text-[14px] font-medium cursor-pointer"
        >
          <Mail size={16} strokeWidth={1.5} className="icon-nudge-right" aria-hidden="true" />
          <span>{f.submitCta}</span>
        </button>

        <button
          type="button"
          onClick={handleCopyComposed}
          className="studio-btn-secondary inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[8px] px-4 text-[13px] font-medium cursor-pointer"
        >
          <IconMorph iconKey={copiedMessage ? 'copied' : 'copy'}>
            {copiedMessage ? (
              <Check size={15} strokeWidth={1.75} style={{ color: 'var(--positive)' }} aria-hidden="true" />
            ) : (
              <Copy size={15} strokeWidth={1.5} aria-hidden="true" />
            )}
          </IconMorph>
          <span>{copiedMessage ? f.copiedMessage : f.copyMessageCta}</span>
        </button>
      </div>

      <AnimatePresence>
        {openedNotice && (
          <motion.p
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.22, ease: STUDIO_EASE }}
            className="mt-3 rounded-[8px] border px-3 py-2 text-[12px] leading-relaxed"
            style={{
              backgroundColor: 'var(--positive-muted)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
          >
            {f.openedHint}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
