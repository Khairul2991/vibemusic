import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import type { PrivacyTabCopy } from '../i18n/types';
import { RevealBlock } from '../motion/primitives';
import { SyncPrivacyInspector, SyncPrivacyTabs } from '../components/SyncPrivacyInspector';

interface PrivacySyncSectionProps {
  isActive: boolean;
}

export function PrivacySyncSection({ isActive }: PrivacySyncSectionProps) {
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
        {/* Top bar: headline + subtitle on left, gliding mode switcher anchored right */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <RevealBlock isActive={isActive} delay={0.02} yOffset={16} className="max-w-[60ch]">
            <h2 id="privacy-heading" className="heading-section">
              {t.privacy.headline}
            </h2>
            <p className="body-lead mt-2">{t.privacy.subtitle}</p>
          </RevealBlock>

          <RevealBlock isActive={isActive} delay={0.08} yOffset={14} className="w-full sm:w-auto shrink-0">
            <SyncPrivacyTabs activeId={activeId} onChangeTab={setActiveId} />
          </RevealBlock>
        </div>

        {/* Full-width 2-pane interactive console */}
        <RevealBlock isActive={isActive} delay={0.14} yOffset={20} className="mt-5 sm:mt-6">
          <SyncPrivacyInspector activeId={activeId} isActive={isActive} />
        </RevealBlock>
      </div>
    </section>
  );
}
