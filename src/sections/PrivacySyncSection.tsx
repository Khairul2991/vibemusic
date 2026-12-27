import { useLanguage } from '../i18n/LanguageContext';
import { SyncPrivacyInspector } from '../components/SyncPrivacyInspector';

export function PrivacySyncSection() {
  const { t } = useLanguage();

  return (
    <section id="privacy" aria-labelledby="privacy-heading" className="viewport-slide">
      <div className="slide-inner">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h2 id="privacy-heading" className="heading-section">
              {t.privacy.headline}
            </h2>
            <p className="body-lead mt-3">{t.privacy.subtitle}</p>
          </div>

          <div className="lg:col-span-7">
            <SyncPrivacyInspector />
          </div>
        </div>
      </div>
    </section>
  );
}
