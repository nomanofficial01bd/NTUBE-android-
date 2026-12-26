import React from 'react';
import { ChevronDown } from 'lucide-react';
import { LocaleCode, PrefsMap, PrefValue, SettingItemDef } from '../types/youmod';
import { translate } from '../utils/i18n';
import { getNumPref, isBoolPref } from '../utils/plist';

interface ToggleSwitchProps {
  checked: boolean;
  onChange: (next: boolean) => void;
  disabled?: boolean;
  ariaLabel?: string;
}

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  checked,
  onChange,
  disabled = false,
  ariaLabel,
}) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={ariaLabel}
    disabled={disabled}
    onClick={() => !disabled && onChange(!checked)}
    className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#9933e6]/60 ${
      checked ? 'bg-[#9933e6]' : 'bg-zinc-600/70'
    } ${disabled ? 'opacity-40 cursor-not-allowed' : ''}`}
  >
    <span
      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform duration-200 ${
        checked ? 'translate-x-6' : 'translate-x-1'
      }`}
    />
  </button>
);

interface SettingRowProps {
  item: SettingItemDef;
  prefs: PrefsMap;
  locale: LocaleCode;
  onChange: (key: string, value: PrefValue) => void;
  oled: boolean;
  sectionBadge?: string;
}

export const SettingRow: React.FC<SettingRowProps> = ({
  item,
  prefs,
  locale,
  onChange,
  oled,
  sectionBadge,
}) => {
  const title = item.rawTitle ?? translate(locale, item.titleKey);
  const subtitle = item.subtitleKey ? translate(locale, item.subtitleKey) : undefined;
  const cardBg = oled ? 'bg-black border-zinc-800/80' : 'bg-[#181818] border-zinc-800';

  if (item.type === 'header') {
    return (
      <div className="pt-5 pb-1.5 px-1">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
          {title}
        </h3>
      </div>
    );
  }

  if (!item.key) return null;
  const prefKey = item.key;

  if (item.type === 'toggle') {
    const val = isBoolPref(prefs, prefKey, Boolean(item.defaultValue));
    return (
      <div
        className={`flex items-center justify-between gap-4 rounded-xl border px-4 py-3.5 transition-colors hover:border-zinc-700 ${cardBg}`}
      >
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-medium text-zinc-100">{title}</span>
            {sectionBadge && (
              <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] font-medium text-zinc-400">
                {sectionBadge}
              </span>
            )}
          </div>
          {subtitle && (
            <p className="mt-0.5 text-xs leading-relaxed text-zinc-400 whitespace-pre-line">
              {subtitle}
            </p>
          )}
        </div>
        <ToggleSwitch
          checked={val}
          onChange={(next) => onChange(prefKey, next)}
          ariaLabel={title}
        />
      </div>
    );
  }

  if (item.type === 'picker' && item.options) {
    const defaultVal = typeof item.defaultValue === 'number' ? item.defaultValue : 0;
    const val = getNumPref(prefs, prefKey, defaultVal);
    return (
      <div
        className={`flex items-center justify-between gap-4 rounded-xl border px-4 py-3.5 ${cardBg}`}
      >
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-medium text-zinc-100">{title}</span>
            {sectionBadge && (
              <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] font-medium text-zinc-400">
                {sectionBadge}
              </span>
            )}
          </div>
          {subtitle && (
            <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">{subtitle}</p>
          )}
        </div>
        <div className="relative shrink-0">
          <select
            value={Math.min(Math.max(val, 0), item.options.length - 1)}
            onChange={(e) => onChange(prefKey, Number(e.target.value))}
            className={`appearance-none rounded-lg border border-zinc-700 py-1.5 pl-3 pr-8 text-xs font-medium text-zinc-100 focus:border-[#9933e6] focus:outline-none cursor-pointer ${
              oled ? 'bg-zinc-950' : 'bg-[#212121]'
            }`}
          >
            {item.options.map((opt, idx) => (
              <option key={idx} value={idx}>
                {opt.rawLabel ?? translate(locale, opt.labelKey ?? '')}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
        </div>
      </div>
    );
  }

  if (item.type === 'textSegment' && item.options) {
    const defaultVal = typeof item.defaultValue === 'number' ? item.defaultValue : 0;
    const val = getNumPref(prefs, prefKey, defaultVal);
    return (
      <div className={`rounded-xl border px-4 py-3.5 ${cardBg}`}>
        <div className="flex items-center gap-2 flex-wrap mb-2.5">
          <span className="text-sm font-medium text-zinc-100">{title}</span>
          {sectionBadge && (
            <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] font-medium text-zinc-400">
              {sectionBadge}
            </span>
          )}
        </div>
        <div
          className={`grid gap-1 rounded-lg p-1 ${
            oled ? 'bg-zinc-950 border border-zinc-800/80' : 'bg-[#212121]'
          }`}
          style={{ gridTemplateColumns: `repeat(${item.options.length}, minmax(0, 1fr))` }}
        >
          {item.options.map((opt, idx) => {
            const active = val === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => onChange(prefKey, idx)}
                className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors cursor-pointer truncate ${
                  active
                    ? 'bg-[#9933e6] text-white shadow-sm'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {opt.rawLabel ?? translate(locale, opt.labelKey ?? '')}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (item.type === 'slider') {
    const min = item.min ?? 0;
    const max = item.max ?? 60;
    const step = item.step ?? 1;
    const def = typeof item.defaultValue === 'number' ? item.defaultValue : min;
    const raw = getNumPref(prefs, prefKey, def);
    const val = raw <= 0 && min > 0 ? def : raw;
    return (
      <div className={`rounded-xl border px-4 py-3.5 ${cardBg}`}>
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-medium text-zinc-100">{title}</span>
            {sectionBadge && (
              <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] font-medium text-zinc-400">
                {sectionBadge}
              </span>
            )}
          </div>
          <span className="text-xs font-mono font-medium text-[#c084fc]">
            {val}
            {item.unitSuffix ?? 's'}
          </span>
        </div>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={val}
          onChange={(e) => onChange(prefKey, Number(e.target.value))}
          className="ym-slider w-full"
        />
      </div>
    );
  }

  return null;
};
