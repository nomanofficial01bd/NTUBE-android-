import React, { useMemo, useState } from 'react';
import { ChevronDown, Search, Shield, X } from 'lucide-react';
import {
  SB_CATEGORIES,
  SB_SLIDER_ROWS,
  SB_TOGGLE_ROWS,
  getActionLocKey,
} from '../data/settingsSchema';
import { LocaleCode, PrefsMap, PrefValue } from '../types/youmod';
import { translate } from '../utils/i18n';
import { getNumPref, getSBAction, getSBColor, isBoolPref } from '../utils/plist';
import { ToggleSwitch } from './Controls';

interface SponsorBlockPanelProps {
  prefs: PrefsMap;
  locale: LocaleCode;
  oled: boolean;
  onChange: (key: string, value: PrefValue) => void;
}

export const SponsorBlockPanel: React.FC<SponsorBlockPanelProps> = ({
  prefs,
  locale,
  oled,
  onChange,
}) => {
  const [filter, setFilter] = useState('');
  const q = filter.trim().toLowerCase();
  const cardBg = oled ? 'bg-black border-zinc-800/80' : 'bg-[#181818] border-zinc-800';
  const inputBg = oled ? 'bg-zinc-950 border-zinc-800' : 'bg-[#212121] border-zinc-700/80';

  const filteredToggles = useMemo(() => {
    if (!q) return SB_TOGGLE_ROWS;
    return SB_TOGGLE_ROWS.filter((r) => {
      const hay = `${translate(locale, r.titleKey)} ${translate(locale, r.descKey)}`.toLowerCase();
      return hay.includes(q);
    });
  }, [q, locale]);

  const filteredSliders = useMemo(() => {
    if (!q) return SB_SLIDER_ROWS;
    return SB_SLIDER_ROWS.filter((r) =>
      translate(locale, r.titleKey).toLowerCase().includes(q)
    );
  }, [q, locale]);

  const filteredCats = useMemo(() => {
    if (!q) return SB_CATEGORIES;
    return SB_CATEGORIES.filter((c) => {
      const hay = `${translate(locale, `SB_CAT_${c.id}`)} ${translate(
        locale,
        `SB_CAT_${c.id}_DESC`
      )} ${c.id}`.toLowerCase();
      return hay.includes(q);
    });
  }, [q, locale]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <Shield className="h-5 w-5 text-[#9933e6]" />
            <h2 className="text-xl font-semibold text-white">SponsorBlock</h2>
          </div>
          <p className="mt-1 text-xs text-zinc-400">
            {translate(locale, 'SB_DESCRIPTION')}
          </p>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder={translate(locale, 'SEARCH')}
            className={`w-full rounded-lg border py-1.5 pl-9 pr-8 text-xs text-zinc-100 placeholder-zinc-500 focus:border-[#9933e6] focus:outline-none ${inputBg}`}
          />
          {filter && (
            <button
              type="button"
              onClick={() => setFilter('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Section 0: Main Toggles */}
      {filteredToggles.length > 0 && (
        <section className="space-y-2.5">
          {!q && (
            <h3 className="px-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              {translate(locale, 'SB_SECTION_MAIN')}
            </h3>
          )}
          <div className="space-y-2">
            {filteredToggles.map((row) => (
              <div
                key={row.key}
                className={`flex items-center justify-between gap-4 rounded-xl border px-4 py-3.5 ${cardBg}`}
              >
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium text-zinc-100">
                    {translate(locale, row.titleKey)}
                  </div>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    {translate(locale, row.descKey)}
                  </p>
                </div>
                <ToggleSwitch
                  checked={isBoolPref(prefs, row.key, false)}
                  onChange={(next) => onChange(row.key, next)}
                  ariaLabel={translate(locale, row.titleKey)}
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Section 1: Duration Sliders */}
      {filteredSliders.length > 0 && (
        <section className="space-y-2.5">
          <div className="grid gap-2.5 sm:grid-cols-3">
            {filteredSliders.map((row) => {
              const current = getNumPref(prefs, row.key, row.defaultValue);
              const val = current <= 0 && row.min > 0 ? row.defaultValue : current;
              return (
                <div key={row.key} className={`rounded-xl border px-4 py-3.5 ${cardBg}`}>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="text-xs font-medium text-zinc-300">
                      {translate(locale, row.titleKey)}
                    </span>
                    <span className="text-xs font-mono font-semibold text-[#c084fc]">
                      {val}s
                    </span>
                  </div>
                  <input
                    type="range"
                    min={row.min}
                    max={row.max}
                    step={row.step}
                    value={val}
                    onChange={(e) => onChange(row.key, Number(e.target.value))}
                    className="ym-slider w-full"
                  />
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Section 2: Segment Categories */}
      {filteredCats.length > 0 && (
        <section className="space-y-2.5">
          {!q && (
            <h3 className="px-1 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              {translate(locale, 'SB_CATEGORIES_HEADER')}
            </h3>
          )}
          <div className="space-y-2.5">
            {filteredCats.map((cat) => {
              const actionKey = `YouModSBAction_${cat.id}`;
              const colorKey = `YouModSBColor_${cat.id}`;
              const currentAction = getSBAction(prefs, cat.id);
              const currentColor = getSBColor(prefs, cat.id, cat.defaultColor);
              const catName = translate(locale, `SB_CAT_${cat.id}`, cat.id);
              const catDesc = translate(locale, `SB_CAT_${cat.id}_DESC`, '');
              const actionOptions = cat.isHighlight ? [0, 4, 2, 3] : [0, 1, 2, 3];

              return (
                <div
                  key={cat.id}
                  className={`rounded-xl border px-4 py-3.5 ${cardBg}`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0 flex-1">
                      <span
                        className="mt-1 h-3 w-3 shrink-0 rounded-full ring-1 ring-white/20"
                        style={{ backgroundColor: currentColor }}
                      />
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-zinc-100">{catName}</div>
                        <p className="mt-0.5 text-xs text-zinc-400">{catDesc}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div className="relative">
                        <select
                          value={currentAction}
                          onChange={(e) => onChange(actionKey, Number(e.target.value))}
                          className={`appearance-none rounded-lg border border-zinc-700 py-1.5 pl-3 pr-8 text-xs font-medium text-zinc-100 focus:border-[#9933e6] focus:outline-none cursor-pointer ${
                            oled ? 'bg-zinc-950' : 'bg-[#212121]'
                          }`}
                        >
                          {actionOptions.map((val) => (
                            <option key={val} value={val}>
                              {translate(locale, getActionLocKey(val))}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
                      </div>

                      {/* Rainbow-ring color swatch matching SBColorCircleView */}
                      <label
                        title={`${catName} ${translate(locale, 'SB_SEGMENT_COLOR_SUFFIX')}`}
                        className="relative flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full sb-rainbow-ring p-[2.5px]"
                      >
                        <span
                          className="block h-full w-full rounded-full border-2 border-[#181818]"
                          style={{ backgroundColor: currentColor }}
                        />
                        <input
                          type="color"
                          value={currentColor}
                          onChange={(e) => onChange(colorKey, e.target.value.toUpperCase())}
                          className="sr-only"
                        />
                      </label>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
