import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Clapperboard,
  GripVertical,
  Home,
  Library,
  Plus,
  TvMinimalPlay,
} from 'lucide-react';
import { ALL_TABS, getTabOrderFromPrefs } from '../data/settingsSchema';
import { LocaleCode, PrefsMap, PrefValue, TabEntry } from '../types/youmod';
import { translate } from '../utils/i18n';
import { getNumPref, isBoolPref } from '../utils/plist';
import { ToggleSwitch } from './Controls';

interface TabOrderEditorProps {
  prefs: PrefsMap;
  locale: LocaleCode;
  oled: boolean;
  onChange: (key: string, value: PrefValue) => void;
}

export const renderTabIcon = (
  tabId: string,
  className = 'h-5 w-5',
  selected = false
) => {
  const meta = ALL_TABS.find((t) => t.id === tabId);
  if (meta?.iconAsset) {
    const file = selected && meta.selectedIconAsset ? meta.selectedIconAsset : meta.iconAsset;
    return (
      <img
        src={`/assets/icons/${file}`}
        alt={tabId}
        className={`${className} object-contain brightness-0 invert`}
      />
    );
  }
  switch (tabId) {
    case 'home':
      return <Home className={className} />;
    case 'shorts':
      return <Clapperboard className={className} />;
    case 'create':
      return <Plus className={className} />;
    case 'subscriptions':
      return <TvMinimalPlay className={className} />;
    case 'library':
      return <Library className={className} />;
    default:
      return <Home className={className} />;
  }
};

export const TabOrderEditor: React.FC<TabOrderEditorProps> = ({
  prefs,
  locale,
  oled,
  onChange,
}) => {
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [limitNotice, setLimitNotice] = useState<string | null>(null);

  const tabs = getTabOrderFromPrefs(prefs);
  const enabledTabs = tabs.filter((t) => t.enabled);
  const startupTabOptions = enabledTabs.filter((t) => t.id !== 'create');
  const defaultStartupTab = getNumPref(prefs, 'YouModDefaultStartupTab', 0);
  const frostedMode = getNumPref(prefs, 'YouModUseFrostedTabBar', 0);
  const hideIndicators = isBoolPref(prefs, 'YouModHideTabIndicators', false);
  const hideLabels = isBoolPref(prefs, 'YouModHideTabLabels', false);

  const cardBg = oled ? 'bg-black border-zinc-800/80' : 'bg-[#181818] border-zinc-800';

  const commit = (next: TabEntry[]) => {
    onChange('YouModTabOrder', next);
  };

  const toggleTab = (idx: number) => {
    const target = tabs[idx];
    const currentEnabled = enabledTabs.length;
    if (!target.enabled && currentEnabled >= 6) {
      setLimitNotice(translate(locale, 'TAB_LIMIT_DESC'));
      setTimeout(() => setLimitNotice(null), 2600);
      return;
    }
    if (target.enabled && currentEnabled <= 1) {
      setLimitNotice(translate(locale, 'ZERO_TAB_DESC'));
      setTimeout(() => setLimitNotice(null), 2600);
      return;
    }
    setLimitNotice(null);
    const next = tabs.map((t, i) => (i === idx ? { ...t, enabled: !t.enabled } : t));
    commit(next);
  };

  const moveTab = (from: number, to: number) => {
    if (to < 0 || to >= tabs.length || from === to) return;
    const next = [...tabs];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    commit(next);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-white">
          {translate(locale, 'TABBAR')}
        </h2>
        <p className="mt-1 text-xs text-zinc-400">
          {translate(locale, 'TAB_REORDER_HINT')}
        </p>
      </div>

      {/* Live Tab Bar Preview */}
      <div className={`rounded-xl border p-4 ${cardBg}`}>
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Tab Bar Preview ({enabledTabs.length}/6)
          </span>
          {limitNotice && (
            <span className="text-xs font-medium text-amber-400">{limitNotice}</span>
          )}
        </div>
        <div
          className={`mx-auto max-w-md rounded-2xl border border-zinc-800 px-2 py-2.5 flex items-center justify-around ${
            frostedMode === 1
              ? 'bg-zinc-900/60 backdrop-blur-md'
              : oled
              ? 'bg-black'
              : 'bg-[#0f0f0f]'
          }`}
        >
          {enabledTabs.map((entry) => {
            const meta = ALL_TABS.find((t) => t.id === entry.id);
            const label = translate(locale, meta?.labelKey ?? entry.id, entry.id);
            const startupIdx = startupTabOptions.findIndex((t) => t.id === entry.id);
            const isSelected = startupIdx !== -1 && startupIdx === defaultStartupTab;
            return (
              <div
                key={entry.id}
                className={`relative flex flex-col items-center gap-1 px-2 py-1 rounded-lg ${
                  isSelected ? 'text-white' : 'text-zinc-400'
                }`}
              >
                <div className="relative">
                  {entry.id === 'create' ? (
                    <div className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-500">
                      {renderTabIcon(entry.id, 'h-4 w-4', isSelected)}
                    </div>
                  ) : (
                    renderTabIcon(entry.id, 'h-5 w-5', isSelected)
                  )}
                  {!hideIndicators && entry.id === 'subscriptions' && (
                    <span className="absolute -right-1 -top-0.5 h-2 w-2 rounded-full bg-red-500" />
                  )}
                </div>
                {!hideLabels && entry.id !== 'create' && (
                  <span className="max-w-[56px] truncate text-[10px] leading-none">
                    {label}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Tab Bar Options */}
      <div className="space-y-2.5">
        <div className={`rounded-xl border px-4 py-3.5 ${cardBg}`}>
          <div className="text-sm font-medium text-zinc-100 mb-2.5">
            {translate(locale, 'DEFAULT_TAB')}
          </div>
          <div
            className="grid gap-1.5"
            style={{
              gridTemplateColumns: `repeat(${Math.max(startupTabOptions.length, 1)}, minmax(0, 1fr))`,
            }}
          >
            {startupTabOptions.map((entry, idx) => {
              const meta = ALL_TABS.find((t) => t.id === entry.id);
              const active = defaultStartupTab === idx;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => onChange('YouModDefaultStartupTab', idx)}
                  className={`flex flex-col items-center gap-1 rounded-lg border py-2 px-1 text-[11px] font-medium transition-colors cursor-pointer ${
                    active
                      ? 'border-[#9933e6] bg-[#9933e6]/20 text-white'
                      : 'border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:text-white'
                  }`}
                >
                  {renderTabIcon(entry.id, 'h-4 w-4', active)}
                  <span className="truncate max-w-full">
                    {translate(locale, meta?.labelKey ?? entry.id)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className={`rounded-xl border px-4 py-3.5 ${cardBg}`}>
          <div className="text-sm font-medium text-zinc-100 mb-2.5">
            {translate(locale, 'FORSTED_TAB_BAR')}
          </div>
          <div
            className={`grid grid-cols-3 gap-1 rounded-lg p-1 ${
              oled ? 'bg-zinc-950 border border-zinc-800/80' : 'bg-[#212121]'
            }`}
          >
            {['DEFAULT', 'ENABLED', 'DISABLED'].map((k, idx) => (
              <button
                key={k}
                type="button"
                onClick={() => onChange('YouModUseFrostedTabBar', idx)}
                className={`rounded-md py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                  frostedMode === idx
                    ? 'bg-[#9933e6] text-white'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {translate(locale, k)}
              </button>
            ))}
          </div>
        </div>

        <div className={`flex items-center justify-between gap-4 rounded-xl border px-4 py-3.5 ${cardBg}`}>
          <div>
            <div className="text-sm font-medium text-zinc-100">
              {translate(locale, 'HIDE_TAB_INDI')}
            </div>
            <p className="text-xs text-zinc-400">
              {translate(locale, 'HIDE_TAB_INDI_DESC')}
            </p>
          </div>
          <ToggleSwitch
            checked={hideIndicators}
            onChange={(next) => onChange('YouModHideTabIndicators', next)}
          />
        </div>

        <div className={`flex items-center justify-between gap-4 rounded-xl border px-4 py-3.5 ${cardBg}`}>
          <div>
            <div className="text-sm font-medium text-zinc-100">
              {translate(locale, 'HIDE_TAB_LABELS')}
            </div>
            <p className="text-xs text-zinc-400">
              {translate(locale, 'HIDE_TAB_LABELS_DESC')}
            </p>
          </div>
          <ToggleSwitch
            checked={hideLabels}
            onChange={(next) => onChange('YouModHideTabLabels', next)}
          />
        </div>
      </div>

      {/* Reorderable list of all 22 tabs */}
      <div className="space-y-2">
        <h3 className="px-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">
          {translate(locale, 'MANAGE_TABS')}
        </h3>
        {tabs.map((entry, idx) => {
          const meta = ALL_TABS.find((t) => t.id === entry.id);
          const label = translate(locale, meta?.labelKey ?? entry.id, entry.id);
          return (
            <div
              key={entry.id}
              draggable
              onDragStart={() => setDragIdx(idx)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (dragIdx !== null) moveTab(dragIdx, idx);
                setDragIdx(null);
              }}
              onDragEnd={() => setDragIdx(null)}
              className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 transition-colors ${cardBg} ${
                dragIdx === idx ? 'opacity-50 border-[#9933e6]' : ''
              }`}
            >
              <GripVertical className="h-4 w-4 shrink-0 cursor-grab text-zinc-500" />
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-zinc-900">
                {renderTabIcon(entry.id, 'h-4 w-4', entry.enabled)}
              </div>
              <span
                className={`flex-1 text-sm font-medium ${
                  entry.enabled ? 'text-zinc-100' : 'text-zinc-500'
                }`}
              >
                {label}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => moveTab(idx, idx - 1)}
                  disabled={idx === 0}
                  className="rounded p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white disabled:opacity-25 cursor-pointer"
                  aria-label="Move up"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => moveTab(idx, idx + 1)}
                  disabled={idx === tabs.length - 1}
                  className="rounded p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white disabled:opacity-25 cursor-pointer"
                  aria-label="Move down"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              </div>
              <ToggleSwitch
                checked={entry.enabled}
                onChange={() => toggleTab(idx)}
                ariaLabel={label}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
