import { useState } from 'react';
import { Check, HardDrive, RefreshCw, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { PrivacyTabCopy } from '../i18n/types';

const TAB_ICONS: Record<PrivacyTabCopy['id'], typeof ShieldCheck> = {
  guest: ShieldCheck,
  sync: RefreshCw,
  local: HardDrive,
};

export function SyncPrivacyInspector() {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState<PrivacyTabCopy['id']>('guest');

  const activeTab = t.privacy.tabs.find((tab) => tab.id === activeId) ?? t.privacy.tabs[0];

  return (
    <div
      className="w-full overflow-hidden rounded-[16px] border"
      style={{
        backgroundColor: 'var(--surface-card)',
        borderColor: 'var(--border-hairline)',
        boxShadow: 'var(--shadow-console)',
      }}
    >
      {/* Mode selector rail */}
      <div
        role="tablist"
        aria-label={t.privacy.headline}
        className="grid grid-cols-3 border-b p-1.5"
        style={{
          backgroundColor: 'var(--surface-deep)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        {t.privacy.tabs.map((tab) => {
          const Icon = TAB_ICONS[tab.id];
          const isSelected = tab.id === activeId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(tab.id)}
              className="flex h-10 items-center justify-center gap-2 rounded-[10px] px-2 text-[13px] font-medium transition-colors cursor-pointer"
              style={{
                backgroundColor: isSelected ? 'var(--surface-raised)' : 'transparent',
                color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
              }}
            >
              <Icon
                size={15}
                strokeWidth={1.5}
                style={{ color: isSelected ? 'var(--accent)' : 'var(--text-muted)' }}
                aria-hidden="true"
              />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active mode detail panel */}
      <div role="tabpanel" className="p-4 sm:p-6">
        <h3 className="text-[17px] sm:text-[19px] font-medium text-[var(--text-primary)]">
          {activeTab.headline}
        </h3>
        <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--text-secondary)]">
          {activeTab.description}
        </p>

        {/* Crisp specification rows */}
        <div
          className="mt-4 divide-y rounded-[10px] border"
          style={{
            backgroundColor: 'var(--surface-deep)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          {activeTab.specs.map((spec) => (
            <div
              key={spec.label}
              className="flex items-center justify-between gap-4 px-3.5 py-2.5"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <span className="text-[12px] sm:text-[13px] text-[var(--text-muted)]">
                {spec.label}
              </span>
              <span className="font-mono-tabular text-right text-[12px] sm:text-[13px] font-medium text-[var(--text-primary)]">
                {spec.value}
              </span>
            </div>
          ))}
        </div>

        {/* Guarantees list */}
        <ul className="mt-4 flex flex-col gap-2">
          {activeTab.guarantees.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-[13px] text-[var(--text-secondary)]">
              <Check
                size={15}
                strokeWidth={1.75}
                className="mt-0.5 shrink-0"
                style={{ color: 'var(--positive)' }}
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
