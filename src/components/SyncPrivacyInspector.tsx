import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, Check, HardDrive, RefreshCw, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { PrivacyTabCopy } from '../i18n/types';
import { STUDIO_EASE, STUDIO_SPRING } from '../motion/primitives';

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

interface SyncPrivacyTabsProps {
  activeId: PrivacyTabCopy['id'];
  onChangeTab: (id: PrivacyTabCopy['id']) => void;
}

export function SyncPrivacyTabs({ activeId, onChangeTab }: SyncPrivacyTabsProps) {
  const { t } = useLanguage();

  return (
    <div
      role="tablist"
      aria-label={t.privacy.headline}
      className="grid w-full grid-cols-3 sm:inline-grid sm:w-auto rounded-[10px] border p-1"
      style={{
        backgroundColor: 'var(--surface-card)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      {t.privacy.tabs.map((tab) => {
        const Icon = TAB_ICONS[tab.id];
        const isSelected = tab.id === activeId;
        return (
          <motion.button
            key={tab.id}
            type="button"
            role="tab"
            whileTap={{ scale: 0.97 }}
            aria-selected={isSelected}
            onClick={() => onChangeTab(tab.id)}
            className="relative flex min-h-[52px] sm:min-h-0 sm:h-9 flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 rounded-[7px] px-1.5 sm:px-3 py-1.5 sm:py-0 text-center text-[11px] sm:text-[13px] font-medium leading-tight transition-colors cursor-pointer"
            style={{
              color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
            }}
          >
            {isSelected && (
              <motion.span
                layoutId="privacy-tab-pill"
                transition={STUDIO_SPRING}
                aria-hidden="true"
                className="absolute inset-0 rounded-[7px]"
                style={{ backgroundColor: 'var(--surface-raised)' }}
              />
            )}
            <Icon
              size={14}
              strokeWidth={1.5}
              className="relative z-10 shrink-0"
              style={{ color: isSelected ? 'var(--accent)' : 'var(--text-muted)' }}
              aria-hidden="true"
            />
            <span className="relative z-10">{tab.label}</span>
          </motion.button>
        );
      })}
    </div>
  );
}

interface SyncPrivacyInspectorProps {
  activeId: PrivacyTabCopy['id'];
  isActive: boolean;
}

export function SyncPrivacyInspector({ activeId, isActive }: SyncPrivacyInspectorProps) {
  const { t } = useLanguage();
  const activeTab = t.privacy.tabs.find((tab) => tab.id === activeId) ?? t.privacy.tabs[0];

  return (
    <div
      role="tabpanel"
      className="interactive-surface overflow-hidden rounded-[16px] border"
      style={{
        backgroundColor: 'var(--surface-card)',
        borderColor: 'var(--border-strong)',
        boxShadow: 'var(--shadow-console)',
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeTab.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: STUDIO_EASE }}
          className="grid w-full grid-cols-1 lg:grid-cols-12"
        >
          {/* Left pane: Live Data-Flow Topology with animated signal pulse */}
          <div
            className="flex flex-col justify-between border-b lg:border-b-0 lg:border-r p-4 sm:p-6 lg:col-span-5"
            style={{
              backgroundColor: 'var(--surface-deep)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            <div>
              <p className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
                {activeTab.flowTitle}
              </p>

              <div className="mt-4 flex flex-col gap-1.5">
                {activeTab.flowNodes.map((node, idx) => {
                  const nextNode = activeTab.flowNodes[idx + 1];
                  const flowActive = isActive && node.active && Boolean(nextNode?.active);
                  return (
                    <div key={node.label}>
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: node.active ? 1 : 0.65, x: 0 }}
                        transition={{
                          duration: 0.28,
                          delay: idx * 0.06,
                          ease: STUDIO_EASE,
                        }}
                        className="flex items-start justify-between gap-3 rounded-[10px] border px-3.5 py-3"
                        style={{
                          backgroundColor: node.active ? 'var(--surface-card)' : 'transparent',
                          borderColor: node.active ? 'var(--border-strong)' : 'var(--border-hairline)',
                        }}
                      >
                        <div className="min-w-0">
                          <p className="text-[13px] sm:text-[14px] font-medium text-[var(--text-primary)]">
                            {node.label}
                          </p>
                          <p className="mt-0.5 text-[12px] text-[var(--text-muted)]">
                            {node.sublabel}
                          </p>
                        </div>
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                          style={{
                            backgroundColor: node.active ? 'var(--accent)' : 'var(--border-strong)',
                          }}
                        />
                      </motion.div>

                      {idx < activeTab.flowNodes.length - 1 && (
                        <div className="relative flex h-6 items-center justify-center text-[var(--text-muted)]">
                          <ArrowDown size={13} strokeWidth={1.5} aria-hidden="true" />
                          {flowActive && (
                            <span
                              aria-hidden="true"
                              className="flow-signal-dot pointer-events-none absolute h-1.5 w-1.5 rounded-full"
                              style={{
                                backgroundColor: 'var(--accent)',
                                animationDelay: `${idx * 420}ms`,
                              }}
                            />
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Playlist importers strip */}
            <div
              className="mt-4 lg:mt-5 border-t pt-3.5 lg:pt-4"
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

          {/* Right pane: Mode details, specs, and guarantees */}
          <div className="flex flex-col justify-between p-4 sm:p-6 lg:col-span-7">
            <div>
              <h3 className="text-[17px] sm:text-[21px] font-medium text-[var(--text-primary)]">
                {activeTab.headline}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[var(--text-secondary)]">
                {activeTab.description}
              </p>

              <div
                className="mt-4 sm:mt-5 divide-y rounded-[10px] border"
                style={{
                  backgroundColor: 'var(--surface-deep)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                {activeTab.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 px-3.5 sm:px-4 py-2.5 sm:py-3"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <span className="text-[12px] sm:text-[13px] text-[var(--text-muted)]">
                      {spec.label}
                    </span>
                    <span className="font-mono-tabular sm:text-right text-[12px] sm:text-[13px] font-medium text-[var(--text-primary)]">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <ul className="mt-4 sm:mt-5 flex flex-col gap-2.5">
              {activeTab.guarantees.map((item, idx) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.24, delay: 0.06 + idx * 0.045, ease: STUDIO_EASE }}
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
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
