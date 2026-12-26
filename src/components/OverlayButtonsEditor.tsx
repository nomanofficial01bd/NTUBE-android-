import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Captions,
  Download,
  Gauge,
  GripVertical,
  Repeat,
  Share2,
  Shield,
  Volume2,
} from 'lucide-react';
import {
  ALL_OVERLAY_BUTTONS,
  getOverlayOrderFromPrefs,
} from '../data/settingsSchema';
import { LocaleCode, OverlayButtonEntry, PrefsMap, PrefValue } from '../types/youmod';
import { translate } from '../utils/i18n';
import { isBoolPref } from '../utils/plist';
import { ToggleSwitch } from './Controls';

interface OverlayButtonsEditorProps {
  prefs: PrefsMap;
  locale: LocaleCode;
  oled: boolean;
  onChange: (key: string, value: PrefValue) => void;
}

export const renderOverlayButtonIcon = (buttonId: string, className = 'h-4 w-4') => {
  switch (buttonId) {
    case 'sponsorblock.toggle':
      return <Shield className={className} />;
    case 'download.video':
      return <Download className={className} />;
    case 'mute.video':
      return <Volume2 className={className} />;
    case 'speed.video':
      return <Gauge className={className} />;
    case 'quality.video':
      return (
        <span className="inline-flex items-center justify-center rounded border border-current px-1 text-[9px] font-bold leading-tight">
          HD
        </span>
      );
    case 'share.video':
      return <Share2 className={className} />;
    case 'loop.video':
      return <Repeat className={className} />;
    case 'caption.video':
      return <Captions className={className} />;
    default:
      return <Shield className={className} />;
  }
};

export const OverlayButtonsEditor: React.FC<OverlayButtonsEditorProps> = ({
  prefs,
  locale,
  oled,
  onChange,
}) => {
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const buttons = getOverlayOrderFromPrefs(prefs);
  const downloadMgrEnabled = isBoolPref(prefs, 'YouModDownloadManager', true);
  const cardBg = oled ? 'bg-black border-zinc-800/80' : 'bg-[#181818] border-zinc-800';

  const commit = (next: OverlayButtonEntry[]) => {
    onChange('YouModOverlayButtonOrder', next);
  };

  const toggleButton = (idx: number) => {
    const next = buttons.map((b, i) => (i === idx ? { ...b, enabled: !b.enabled } : b));
    commit(next);
  };

  const moveButton = (from: number, to: number) => {
    if (to < 0 || to >= buttons.length || from === to) return;
    const next = [...buttons];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    commit(next);
  };

  const visibleButtons = buttons.filter(
    (b) => b.enabled && (b.id !== 'download.video' || downloadMgrEnabled)
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-white">
          {translate(locale, 'MANAGE_OVERLAY_BUTTONS')}
        </h2>
        <p className="mt-1 text-xs text-zinc-400">
          {translate(locale, 'OVERLAY_BUTTON_REORDER_HINT')}
        </p>
      </div>

      {/* Live Overlay Preview Strip */}
      <div className={`rounded-xl border p-4 ${cardBg}`}>
        <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
          Player Overlay Preview
        </div>
        <div className="relative h-24 rounded-xl bg-gradient-to-br from-zinc-900 via-zinc-800/80 to-black border border-zinc-800 overflow-hidden flex items-start justify-end p-3">
          <div className="flex flex-col items-end gap-2">
            <div className="flex items-center gap-1.5 rounded-full bg-black/60 backdrop-blur-sm px-2.5 py-1.5 text-white border border-white/10">
              {visibleButtons.map((b) => (
                <span
                  key={b.id}
                  title={translate(
                    locale,
                    ALL_OVERLAY_BUTTONS.find((x) => x.id === b.id)?.labelKey ?? b.id
                  )}
                  className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-white/10"
                >
                  {renderOverlayButtonIcon(b.id, 'h-3.5 w-3.5')}
                </span>
              ))}
              {visibleButtons.length === 0 && (
                <span className="text-[11px] text-zinc-400 px-1">No overlay buttons enabled</span>
              )}
            </div>
          </div>
          <span className="absolute bottom-2.5 left-3 text-[11px] text-zinc-400">
            Top-right player controls
          </span>
        </div>
      </div>

      <div className="space-y-2">
        {buttons.map((entry, idx) => {
          const meta = ALL_OVERLAY_BUTTONS.find((b) => b.id === entry.id);
          const label = translate(locale, meta?.labelKey ?? entry.id, entry.id);
          const isDownloadHidden = entry.id === 'download.video' && !downloadMgrEnabled;
          return (
            <div
              key={entry.id}
              draggable
              onDragStart={() => setDragIdx(idx)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (dragIdx !== null) moveButton(dragIdx, idx);
                setDragIdx(null);
              }}
              onDragEnd={() => setDragIdx(null)}
              className={`flex items-center gap-3 rounded-xl border px-3 py-3 transition-colors ${cardBg} ${
                dragIdx === idx ? 'opacity-50 border-[#9933e6]' : ''
              }`}
            >
              <GripVertical className="h-4 w-4 shrink-0 cursor-grab text-zinc-500" />
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-zinc-900 text-zinc-100">
                {renderOverlayButtonIcon(entry.id, 'h-4 w-4')}
              </div>
              <div className="flex-1 min-w-0">
                <div
                  className={`text-sm font-medium ${
                    entry.enabled && !isDownloadHidden ? 'text-zinc-100' : 'text-zinc-500'
                  }`}
                >
                  {label}
                </div>
                {isDownloadHidden && (
                  <div className="text-[11px] text-amber-400">
                    Requires {translate(locale, 'DOWNLOAD_MANAGER')} to be enabled
                  </div>
                )}
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => moveButton(idx, idx - 1)}
                  disabled={idx === 0}
                  className="rounded p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white disabled:opacity-25 cursor-pointer"
                  aria-label="Move up"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => moveButton(idx, idx + 1)}
                  disabled={idx === buttons.length - 1}
                  className="rounded p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white disabled:opacity-25 cursor-pointer"
                  aria-label="Move down"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              </div>
              <ToggleSwitch
                checked={entry.enabled}
                disabled={isDownloadHidden}
                onChange={() => toggleButton(idx)}
                ariaLabel={label}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};
