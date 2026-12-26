import React, { useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import { LocaleCode, PrefsMap } from '../types/youmod';
import { translate } from '../utils/i18n';
import { exportToPlistXml, parsePlistXml } from '../utils/plist';

interface PreferencesPanelProps {
  prefs: PrefsMap;
  locale: LocaleCode;
  oled: boolean;
  onImport: (imported: PrefsMap) => void;
  onRestore: () => void;
  onClearCache: () => void;
}

export const PreferencesPanel: React.FC<PreferencesPanelProps> = ({
  prefs,
  locale,
  oled,
  onImport,
  onRestore,
  onClearCache,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [confirmRestore, setConfirmRestore] = useState(false);
  const [copied, setCopied] = useState(false);

  const plistXml = useMemo(() => exportToPlistXml(prefs), [prefs]);
  const cardBg = oled ? 'bg-black border-zinc-800/80' : 'bg-[#181818] border-zinc-800';
  const sizeKb = useMemo(
    () => (new Blob([plistXml]).size / 1024).toFixed(2),
    [plistXml]
  );

  const showStatus = (type: 'ok' | 'err', text: string) => {
    setStatus({ type, text });
    window.setTimeout(() => setStatus(null), 3500);
  };

  const handleExport = () => {
    const blob = new Blob([plistXml], { type: 'application/x-plist' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'YouModPreferences.plist';
    a.click();
    URL.revokeObjectURL(url);
    showStatus('ok', 'Exported YouModPreferences.plist');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(plistXml);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      showStatus('err', 'Clipboard access unavailable');
    }
  };

  const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = parsePlistXml(text);
      const count = Object.keys(parsed).length;
      if (count === 0) {
        showStatus('err', translate(locale, 'ERROR_NO_KEYS_IMPORT'));
        return;
      }
      onImport(parsed);
      showStatus('ok', `${translate(locale, 'IMPORT_DONE')} (${count} keys)`);
    } catch {
      showStatus('err', translate(locale, 'ERROR_INVALID_FILE'));
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-white">
          {translate(locale, 'PERFER_HEADER')}
        </h2>
        <p className="mt-1 text-xs text-zinc-400">
          Export, import, or reset iOS-compatible <span className="font-mono text-zinc-300">.plist</span> preference files matching YouMod&apos;s <span className="font-mono text-zinc-300">NSUserDefaults</span> keys.
        </p>
      </div>

      {status && (
        <div
          className={`rounded-xl border px-4 py-3 text-xs font-medium ${
            status.type === 'ok'
              ? 'border-emerald-700/60 bg-emerald-950/50 text-emerald-300'
              : 'border-red-700/60 bg-red-950/50 text-red-300'
          }`}
        >
          {status.text}
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={handleExport}
          className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-colors hover:border-[#9933e6] cursor-pointer ${cardBg}`}
        >
          <Download className="h-5 w-5 text-[#9933e6] shrink-0 mt-0.5" />
          <div>
            <div className="text-sm font-medium text-white">
              {translate(locale, 'EXPORT')}
            </div>
            <p className="mt-0.5 text-xs text-zinc-400">
              {translate(locale, 'EXPORT_DESC')} ({sizeKb} KB)
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-colors hover:border-[#9933e6] cursor-pointer ${cardBg}`}
        >
          <Upload className="h-5 w-5 text-[#9933e6] shrink-0 mt-0.5" />
          <div>
            <div className="text-sm font-medium text-white">
              {translate(locale, 'IMPORT')}
            </div>
            <p className="mt-0.5 text-xs text-zinc-400">
              {translate(locale, 'IMPORT_DESC')}
            </p>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".plist,.xml"
            onChange={handleFileSelected}
            className="sr-only"
          />
        </button>

        <button
          type="button"
          onClick={() => setConfirmRestore(true)}
          className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-colors hover:border-amber-500/70 cursor-pointer ${cardBg}`}
        >
          <RotateCcw className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <div className="text-sm font-medium text-white">
              {translate(locale, 'RESTORE')}
            </div>
            <p className="mt-0.5 text-xs text-zinc-400">
              {translate(locale, 'RESTORE_DESC')}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            onClearCache();
            showStatus('ok', translate(locale, 'DONE'));
          }}
          className={`flex items-start gap-3 rounded-xl border p-4 text-left transition-colors hover:border-red-500/70 cursor-pointer ${cardBg}`}
        >
          <Trash2 className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
          <div>
            <div className="text-sm font-medium text-white">
              {translate(locale, 'CLEARCACHE')}
            </div>
            <p className="mt-0.5 text-xs text-zinc-400">
              Clear locally stored web preferences ({sizeKb} KB)
            </p>
          </div>
        </button>
      </div>

      {confirmRestore && (
        <div className={`rounded-xl border border-amber-600/60 bg-amber-950/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3`}>
          <div>
            <div className="text-sm font-semibold text-amber-200">
              {translate(locale, 'WARNING')}
            </div>
            <p className="text-xs text-amber-100/80">
              {translate(locale, 'RESETDEFAULT')}
            </p>
          </div>
          <div className="flex gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setConfirmRestore(false)}
              className="rounded-lg border border-zinc-700 px-3 py-1.5 text-xs text-zinc-200 hover:bg-zinc-800 cursor-pointer"
            >
              {translate(locale, 'CANCEL')}
            </button>
            <button
              type="button"
              onClick={() => {
                onRestore();
                setConfirmRestore(false);
                showStatus('ok', translate(locale, 'DONE'));
              }}
              className="rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-semibold text-black hover:bg-amber-400 cursor-pointer"
            >
              {translate(locale, 'YES')}
            </button>
          </div>
        </div>
      )}

      {/* Live .plist XML Output */}
      <div className={`rounded-xl border overflow-hidden ${cardBg}`}>
        <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-2.5">
          <span className="text-xs font-mono text-zinc-300">
            YouModPreferences.plist ({Object.keys(prefs).length} keys)
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700 px-2.5 py-1 text-[11px] text-zinc-200 hover:bg-zinc-800 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-emerald-400" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                {translate(locale, 'COPY')}
              </>
            )}
          </button>
        </div>
        <pre className="max-h-96 overflow-auto p-4 text-[11px] leading-relaxed font-mono text-zinc-300">
          {plistXml}
        </pre>
      </div>
    </div>
  );
};
