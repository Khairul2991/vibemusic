import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import type { PrivacyTabCopy } from '../i18n/types';
import { SyncPrivacyInspector, SyncPrivacyTabs } from '../components/SyncPrivacyInspector';

export function PrivacySyncSection() {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState<PrivacyTabCopy['id']>('guest');

  return (
    <section
      id="privacy"
      aria-labelledby="privacy-heading"
      className="viewport-slide slide-chamber"
    >
      <div aria-hidden="true" className="studio-grid-overlay" />

      <div className="slide-inner">
        {/* Top bar: headline + subtitle on left, mode switcher anchored right */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-[60ch]">
            <h2 id="privacy-heading" className="heading-section">
              {t.privacy.headline}
            </h2>
            <p className="body-lead mt-2">{t.privacy.subtitle}</p>
          </div>

          <div className="shrink-0">
            <SyncPrivacyTabs activeId={activeId} onChangeTab={setActiveId} />
          </div>
        </div>

        {/* Full-width 2-pane interactive console */}
        <div className="mt-5 sm:mt-6">
          <SyncPrivacyInspector activeId={activeId} />
        </div>
      </div>
    </section>
  );
}
