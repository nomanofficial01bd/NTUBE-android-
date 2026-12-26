import React, { useEffect, useMemo, useState } from 'react';
import {
  Download,
  Flame,
  Globe,
  Layers,
  LayoutList,
  Menu,
  MousePointerClick,
  Palette,
  PanelTop,
  PlayCircle,
  Search,
  Settings2,
  Shield,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import {
  SETTINGS_SECTIONS,
  createDefaultPrefs,
  evaluateVisibility,
} from './data/settingsSchema';
import { LocaleCode, PrefsMap, PrefValue } from './types/youmod';
import { AVAILABLE_LOCALES, translate } from './utils/i18n';
import { isBoolPref, setPrefValue } from './utils/plist';
import { SettingRow } from './components/Controls';
import { SponsorBlockPanel } from './components/SponsorBlockPanel';
import { TabOrderEditor } from './components/TabOrderEditor';
import { OverlayButtonsEditor } from './components/OverlayButtonsEditor';
import { LivePreview } from './components/LivePreview';
import { PreferencesPanel } from './components/PreferencesPanel';

const STORAGE_KEY = 'youmod_web_prefs_v2';
const LOCALE_KEY = 'youmod_web_locale_v2';

type ViewId =
  | 'preview'
  | 'sponsorblock'
  | 'tabbar'
  | 'overlay'
  | 'preferences'
  | 'downloading'
  | 'appearance'
  | 'navbar'
  | 'feed'
  | 'player'
  | 'shorts'
  | 'misc';

function getSectionIcon(name: string) {
  switch (name) {
    case 'Download':
      return Download;
    case 'Palette':
      return Palette;
    case 'PanelTop':
      return PanelTop;
    case 'LayoutList':
      return LayoutList;
    case 'PlayCircle':
      return PlayCircle;
    case 'Flame':
      return Flame;
    default:
      return SlidersHorizontal;
  }
}

export function App() {
  const [prefs, setPrefs] = useState<PrefsMap>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return { ...createDefaultPrefs(), ...JSON.parse(raw) };
      }
    } catch {
      // ignore invalid localStorage
    }
    return createDefaultPrefs();
  });

  const [locale, setLocale] = useState<LocaleCode>(() => {
    const saved = localStorage.getItem(LOCALE_KEY) as LocaleCode | null;
    if (saved && AVAILABLE_LOCALES.some((l) => l.code === saved)) return saved;
    return 'en';
  });

  const [activeView, setActiveView] = useState<ViewId>('preview');
  const [globalSearch, setGlobalSearch] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const oled = isBoolPref(prefs, 'YouModEnablesOLEDTheme', false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // ignore storage quota errors
    }
  }, [prefs]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCALE_KEY, locale);
    } catch {
      // ignore
    }
  }, [locale]);

  const handleChange = (key: string, value: PrefValue) => {
    setPrefs((prev) => setPrefValue(prev, key, value));
  };

  const handleImport = (imported: PrefsMap) => {
    setPrefs((prev) => ({ ...prev, ...imported }));
  };

  const handleRestore = () => {
    setPrefs(createDefaultPrefs());
  };

  const handleClearCache = () => {
    localStorage.removeItem(STORAGE_KEY);
    setPrefs(createDefaultPrefs());
  };

  const navItems: { id: ViewId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'preview', label: 'Live Preview', icon: Sparkles },
    { id: 'sponsorblock', label: 'SponsorBlock', icon: Shield },
    { id: 'tabbar', label: translate(locale, 'TABBAR'), icon: Layers },
    { id: 'overlay', label: translate(locale, 'MANAGE_OVERLAY_BUTTONS'), icon: MousePointerClick },
    ...SETTINGS_SECTIONS.map((s) => ({
      id: s.id as ViewId,
      label: translate(locale, s.titleKey),
      icon: getSectionIcon(s.iconName),
    })),
    { id: 'preferences', label: translate(locale, 'PERFER_HEADER'), icon: Settings2 },
  ];

  // Global search across every YMSettingsItem (matching YMSettingsSearchViewController)
  const searchQuery = globalSearch.trim().toLowerCase();
  const searchResults = useMemo(() => {
    if (!searchQuery) return [];
    const matches: {
      sectionTitle: string;
      item: (typeof SETTINGS_SECTIONS)[number]['items'][number];
    }[] = [];
    for (const section of SETTINGS_SECTIONS) {
      const sectionTitle = translate(locale, section.titleKey);
      for (const item of section.items) {
        if (item.type === 'header') continue;
        if (!evaluateVisibility(item.conditions, prefs)) continue;
        const title = item.rawTitle ?? translate(locale, item.titleKey);
        const sub = item.subtitleKey ? translate(locale, item.subtitleKey) : '';
        const hay = `${title} ${sub} ${sectionTitle} ${item.key ?? ''}`.toLowerCase();
        if (hay.includes(searchQuery)) {
          matches.push({ sectionTitle, item });
        }
      }
    }
    return matches;
  }, [searchQuery, locale, prefs]);

  const activeSection = SETTINGS_SECTIONS.find((s) => s.id === activeView);

  const shellBg = oled ? 'bg-black' : 'bg-[#0f0f0f]';
  const sidebarBg = oled ? 'bg-black border-zinc-800/80' : 'bg-[#121212] border-zinc-800';

  return (
    <div className={`min-h-screen flex flex-col text-zinc-100 ${shellBg}`}>
      {/* Top Header */}
      <header
        className={`sticky top-0 z-30 flex items-center justify-between gap-3 border-b px-4 py-2.5 backdrop-blur-md ${
          oled ? 'bg-black/90 border-zinc-800/80' : 'bg-[#121212]/90 border-zinc-800'
        }`}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="lg:hidden rounded-lg p-1.5 text-zinc-300 hover:bg-zinc-800 cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <img
            src="/assets/icon.png"
            alt="YouMod"
            className="h-8 w-8 rounded-lg object-cover ring-1 ring-white/10"
          />
          <div className="leading-tight">
            <div className="text-sm font-semibold text-white">YouMod v2.0.0</div>
            <div className="text-[11px] text-zinc-400">
              NTUBE · Web Configuration Studio
            </div>
          </div>
        </div>

        {/* Global Settings Search */}
        <div className="relative hidden md:block w-full max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            placeholder={translate(locale, 'SEARCH_DESC')}
            className={`w-full rounded-lg border py-1.5 pl-9 pr-8 text-xs text-zinc-100 placeholder-zinc-500 focus:border-[#9933e6] focus:outline-none ${
              oled ? 'bg-zinc-950 border-zinc-800' : 'bg-[#1e1e1e] border-zinc-700/80'
            }`}
          />
          {globalSearch && (
            <button
              type="button"
              onClick={() => setGlobalSearch('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Language Picker */}
        <div className="flex items-center gap-2">
          <Globe className="h-4 w-4 text-zinc-400 hidden sm:block" />
          <select
            value={locale}
            onChange={(e) => setLocale(e.target.value as LocaleCode)}
            className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium text-zinc-100 focus:border-[#9933e6] focus:outline-none cursor-pointer ${
              oled ? 'bg-zinc-950 border-zinc-800' : 'bg-[#1e1e1e] border-zinc-700/80'
            }`}
          >
            {AVAILABLE_LOCALES.map((loc) => (
              <option key={loc.code} value={loc.code}>
                {loc.label}
              </option>
            ))}
          </select>
        </div>
      </header>

      <div className="flex flex-1 min-h-0">
        {/* Sidebar */}
        <aside
          className={`${
            mobileMenuOpen ? 'fixed inset-y-0 left-0 top-[53px] z-20 flex' : 'hidden'
          } lg:flex w-64 shrink-0 flex-col border-r overflow-y-auto p-3 gap-1 ${sidebarBg}`}
        >
          {/* Mobile search inside drawer */}
          <div className="relative md:hidden mb-2">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              placeholder={translate(locale, 'SEARCH')}
              className="w-full rounded-lg border border-zinc-800 bg-zinc-950 py-1.5 pl-9 pr-3 text-xs text-zinc-100 focus:border-[#9933e6] focus:outline-none"
            />
          </div>

          {navItems.map(({ id, label, icon: Icon }) => {
            const active = !searchQuery && activeView === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setGlobalSearch('');
                  setActiveView(id);
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#9933e6] text-white shadow-sm'
                    : 'text-zinc-300 hover:bg-zinc-800/70 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{label}</span>
              </button>
            );
          })}
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-8">
          <div className="mx-auto max-w-4xl">
            {searchQuery ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-white">
                    {translate(locale, 'SEARCH')} ({searchResults.length})
                  </h2>
                  <button
                    type="button"
                    onClick={() => setGlobalSearch('')}
                    className="text-xs text-[#c084fc] hover:underline cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
                {searchResults.length === 0 ? (
                  <p className="text-sm text-zinc-400">
                    No settings matched &ldquo;{globalSearch}&rdquo;.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {searchResults.map(({ sectionTitle, item }) => (
                      <SettingRow
                        key={item.id}
                        item={item}
                        prefs={prefs}
                        locale={locale}
                        oled={oled}
                        sectionBadge={sectionTitle}
                        onChange={handleChange}
                      />
                    ))}
                  </div>
                )}
              </div>
            ) : activeView === 'preview' ? (
              <LivePreview prefs={prefs} locale={locale} oled={oled} />
            ) : activeView === 'sponsorblock' ? (
              <SponsorBlockPanel
                prefs={prefs}
                locale={locale}
                oled={oled}
                onChange={handleChange}
              />
            ) : activeView === 'tabbar' ? (
              <TabOrderEditor
                prefs={prefs}
                locale={locale}
                oled={oled}
                onChange={handleChange}
              />
            ) : activeView === 'overlay' ? (
              <OverlayButtonsEditor
                prefs={prefs}
                locale={locale}
                oled={oled}
                onChange={handleChange}
              />
            ) : activeView === 'preferences' ? (
              <PreferencesPanel
                prefs={prefs}
                locale={locale}
                oled={oled}
                onImport={handleImport}
                onRestore={handleRestore}
                onClearCache={handleClearCache}
              />
            ) : activeSection ? (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold text-white">
                  {translate(locale, activeSection.titleKey)}
                </h2>
                <div className="space-y-2">
                  {activeSection.items
                    .filter((item) => evaluateVisibility(item.conditions, prefs))
                    .map((item) => (
                      <SettingRow
                        key={item.id}
                        item={item}
                        prefs={prefs}
                        locale={locale}
                        oled={oled}
                        onChange={handleChange}
                      />
                    ))}
                </div>
              </div>
            ) : null}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
