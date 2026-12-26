import {
  OverlayButtonEntry,
  PrefsMap,
  PrefValue,
  SBSegmentAction,
  TabEntry,
} from '../types/youmod';

/**
 * Generates an Apple XML Property List (.plist) matching NSUserDefaults export
 * format from YouModPerferences.x so exported files can be imported directly
 * into YouMod on iOS!
 */
export function exportToPlistXml(prefs: PrefsMap): string {
  const lines: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">',
    '<plist version="1.0">',
    '<dict>',
  ];

  const sortedKeys = Object.keys(prefs)
    .filter((k) => k.startsWith('YouMod'))
    .sort();

  for (const key of sortedKeys) {
    lines.push(`\t<key>${escapeXml(key)}</key>`);
    lines.push(serializeValue(prefs[key], '\t'));
  }

  lines.push('</dict>');
  lines.push('</plist>');
  return lines.join('\n');
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function serializeValue(val: unknown, indent: string): string {
  if (typeof val === 'boolean') {
    return `${indent}${val ? '<true/>' : '<false/>'}`;
  }
  if (typeof val === 'number') {
    return Number.isInteger(val)
      ? `${indent}<integer>${val}</integer>`
      : `${indent}<real>${val}</real>`;
  }
  if (typeof val === 'string') {
    return `${indent}<string>${escapeXml(val)}</string>`;
  }
  if (Array.isArray(val)) {
    const inner = val.map((item) => serializeValue(item, indent + '\t')).join('\n');
    return `${indent}<array>\n${inner}\n${indent}</array>`;
  }
  if (val && typeof val === 'object') {
    const entries = Object.entries(val as Record<string, unknown>)
      .map(
        ([k, v]) =>
          `${indent}\t<key>${escapeXml(k)}</key>\n${serializeValue(v, indent + '\t')}`
      )
      .join('\n');
    return `${indent}<dict>\n${entries}\n${indent}</dict>`;
  }
  return `${indent}<string></string>`;
}

/**
 * Parses an Apple XML Property List (.plist) back into a PrefsMap.
 * Only keys beginning with "YouMod" are accepted, matching YouModPerferences.x.
 */
export function parsePlistXml(xmlText: string): PrefsMap {
  const parser = new DOMParser();
  const doc = parser.parseFromString(xmlText, 'application/xml');
  const parseError = doc.querySelector('parsererror');
  if (parseError) {
    throw new Error('Invalid XML plist file');
  }

  const plistRoot = doc.querySelector('plist');
  if (!plistRoot) {
    throw new Error('Missing <plist> root element');
  }

  const topDict = Array.from(plistRoot.children).find((el) => el.tagName === 'dict');
  if (!topDict) {
    throw new Error('Missing top-level <dict> element');
  }

  const parsed = parsePlistNode(topDict) as Record<string, unknown>;
  const result: PrefsMap = {};

  for (const [key, val] of Object.entries(parsed)) {
    if (!key.startsWith('YouMod')) continue;
    if (
      typeof val === 'boolean' ||
      typeof val === 'number' ||
      typeof val === 'string'
    ) {
      result[key] = val;
    } else if (Array.isArray(val)) {
      if (key === 'YouModTabOrder') {
        result[key] = val
          .filter(
            (x): x is TabEntry =>
              !!x && typeof x === 'object' && typeof x.id === 'string'
          )
          .map((x) => ({ id: x.id, enabled: Boolean(x.enabled) }));
      } else if (key === 'YouModOverlayButtonOrder') {
        result[key] = val
          .filter(
            (x): x is OverlayButtonEntry =>
              !!x && typeof x === 'object' && typeof x.id === 'string'
          )
          .map((x) => ({ id: x.id, enabled: Boolean(x.enabled) }));
      }
    }
  }

  return result;
}

function parsePlistNode(node: Element): unknown {
  switch (node.tagName) {
    case 'true':
      return true;
    case 'false':
      return false;
    case 'integer':
      return parseInt(node.textContent ?? '0', 10);
    case 'real':
      return parseFloat(node.textContent ?? '0');
    case 'string':
    case 'date':
    case 'data':
      return node.textContent ?? '';
    case 'array':
      return Array.from(node.children).map(parsePlistNode);
    case 'dict': {
      const obj: Record<string, unknown> = {};
      const children = Array.from(node.children);
      for (let i = 0; i < children.length; i++) {
        const child = children[i];
        if (child.tagName === 'key' && i + 1 < children.length) {
          const k = child.textContent ?? '';
          obj[k] = parsePlistNode(children[i + 1]);
          i++;
        }
      }
      return obj;
    }
    default:
      return null;
  }
}

export function isBoolPref(prefs: PrefsMap, key: string, fallback = false): boolean {
  const val = prefs[key];
  return typeof val === 'boolean' ? val : fallback;
}

export function getNumPref(prefs: PrefsMap, key: string, fallback = 0): number {
  const val = prefs[key];
  return typeof val === 'number' ? val : fallback;
}

export function getStrPref(prefs: PrefsMap, key: string, fallback = ''): string {
  const val = prefs[key];
  return typeof val === 'string' ? val : fallback;
}

export function getSBAction(prefs: PrefsMap, category: string): SBSegmentAction {
  const val = prefs[`YouModSBAction_${category}`];
  if (typeof val === 'number' && val >= 0 && val <= 4) {
    return val as SBSegmentAction;
  }
  return 0;
}

export function getSBColor(prefs: PrefsMap, category: string, fallback: string): string {
  const val = prefs[`YouModSBColor_${category}`];
  return typeof val === 'string' && /^#[0-9a-fA-F]{6}$/.test(val) ? val : fallback;
}

export function setPrefValue(prefs: PrefsMap, key: string, value: PrefValue): PrefsMap {
  return { ...prefs, [key]: value };
}

export function formatSeconds(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}
