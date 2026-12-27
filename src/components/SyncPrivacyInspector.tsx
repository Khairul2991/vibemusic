import { ArrowDown, Check, HardDrive, RefreshCw, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { PrivacyTabCopy } from '../i18n/types';

const TAB_ICONS: Record<PrivacyTabCopy['id'], typeof ShieldCheck> = {
  guest: ShieldCheck,
  sync: RefreshCw,
  local: HardDrive,
};

const IMPORTER_SERVICES = [
  'Spotify',
  'Apple Music',
  'Deezer',
  'Tidal',
  'Amazon Music',
  'CSV / M3U',
] as const;

interface SyncPrivacyInspectorProps {
  activeId: PrivacyTabCopy['id'];
  onChangeTab: (id: PrivacyTabCopy['id']) => void;
}

export function SyncPrivacyTabs({ activeId, onChangeTab }: SyncPrivacyInspectorProps) {
  const { t } = useLanguage();

  return (
    <div
      role="tablist"
      aria-label={t.privacy.headline}
      className="inline-grid grid-cols-3 rounded-[10px] border p-1"
      style={{
        backgroundColor: 'var(--surface-card)',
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
            onClick={() => onChangeTab(tab.id)}
            className="flex h-9 items-center justify-center gap-2 rounded-[7px] px-3 text-[13px] font-medium transition-colors cursor-pointer"
            style={{
              backgroundColor: isSelected ? 'var(--surface-raised)' : 'transparent',
              color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
            }}
          >
            <Icon
              size={14}
              strokeWidth={1.5}
              style={{ color: isSelected ? 'var(--accent)' : 'var(--text-muted)' }}
              aria-hidden="true"
            />
            <span className="truncate">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export function SyncPrivacyInspector({ activeId }: { activeId: PrivacyTabCopy['id'] }) {
  const { t } = useLanguage();
  const activeTab = t.privacy.tabs.find((tab) => tab.id === activeId) ?? t.privacy.tabs[0];

  return (
    <div
      role="tabpanel"
      className="grid w-full grid-cols-1 overflow-hidden rounded-[16px] border lg:grid-cols-12"
      style={{
        backgroundColor: 'var(--surface-card)',
        borderColor: 'var(--border-strong)',
        boxShadow: 'var(--shadow-console)',
      }}
    >
      {/* Left pane: Live architectural Data-Flow Topology */}
      <div
        className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-5 lg:border-r"
        style={{
          backgroundColor: 'var(--surface-deep)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <div>
          <p className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
            {activeTab.flowTitle}
          </p>

          <div className="mt-4 flex flex-col gap-2">
            {activeTab.flowNodes.map((node, idx) => (
              <div key={node.label}>
                <div
                  className="flex items-start justify-between gap-3 rounded-[10px] border px-3.5 py-3"
                  style={{
                    backgroundColor: node.active ? 'var(--surface-card)' : 'transparent',
                    borderColor: node.active ? 'var(--border-strong)' : 'var(--border-hairline)',
                    opacity: node.active ? 1 : 0.65,
                  }}
                >
                  <div className="min-w-0">
                    <p className="text-[13px] sm:text-[14px] font-medium text-[var(--text-primary)]">
                      {node.label}
                    </p>
                    <p className="mt-0.5 text-[12px] text-[var(--text-muted)]">{node.sublabel}</p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                    style={{
                      backgroundColor: node.active ? 'var(--accent)' : 'var(--border-strong)',
                    }}
                  />
                </div>

                {idx < activeTab.flowNodes.length - 1 && (
                  <div className="flex justify-center py-1 text-[var(--text-muted)]">
                    <ArrowDown size={13} strokeWidth={1.5} aria-hidden="true" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Playlist importers strip */}
        <div
          className="mt-5 hidden lg:block border-t pt-4"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <p className="text-[11px] text-[var(--text-muted)]">{t.privacy.importersLabel}</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {IMPORTER_SERVICES.map((service) => (
              <span
                key={service}
                className="font-mono-tabular rounded-[5px] border px-2 py-0.5 text-[11px] text-[var(--text-secondary)]"
                style={{
                  backgroundColor: 'var(--surface-card)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                {service}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Right pane: Mode narrative, exact specification table, and privacy guarantees */}
      <div className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-7">
        <div>
          <h3 className="text-[18px] sm:text-[21px] font-medium text-[var(--text-primary)]">
            {activeTab.headline}
          </h3>
          <p className="mt-2 text-[14px] leading-relaxed text-[var(--text-secondary)]">
            {activeTab.description}
          </p>

          {/* Crisp specification rows */}
          <div
            className="mt-5 divide-y rounded-[10px] border"
            style={{
              backgroundColor: 'var(--surface-deep)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            {activeTab.specs.map((spec) => (
              <div
                key={spec.label}
                className="flex items-center justify-between gap-4 px-4 py-2.5 sm:py-3"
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
        </div>

        {/* Guarantees list */}
        <ul className="mt-5 hidden sm:flex flex-col gap-2.5">
          {activeTab.guarantees.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-[13px] sm:text-[14px] text-[var(--text-secondary)]"
            >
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
