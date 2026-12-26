export type YMRowType =
  | 'toggle'
  | 'picker'
  | 'slider'
  | 'textSegment'
  | 'header';

export type VisibilityOp =
  | 'boolEquals'
  | 'intEquals'
  | 'intGreaterThan'
  | 'anyBoolTrue';

export interface VisibilityCondition {
  key?: string;
  keys?: string[];
  op: VisibilityOp;
  value?: boolean | number;
}

export interface SettingItemDef {
  id: string;
  type: YMRowType;
  titleKey: string;
  rawTitle?: string;
  subtitleKey?: string;
  key?: string;
  options?: { labelKey?: string; rawLabel?: string }[];
  defaultValue?: boolean | number;
  min?: number;
  max?: number;
  step?: number;
  unitSuffix?: string;
  conditions?: VisibilityCondition[];
}

export interface SettingSectionDef {
  id: string;
  titleKey: string;
  rawTitle?: string;
  descriptionKey?: string;
  iconName: string;
  items: SettingItemDef[];
}

export interface TabEntry {
  id: string;
  enabled: boolean;
}

export interface OverlayButtonEntry {
  id: string;
  enabled: boolean;
}

export type SBSegmentAction = 0 | 1 | 2 | 3 | 4;
// 0 = Disable, 1 = Auto-skip, 2 = Ask, 3 = Display, 4 = SkipTo (poi_highlight)

export interface SBSegmentData {
  UUID: string;
  category: string;
  segment: [number, number];
  actionType: string;
  videoDuration: number;
}

export type LocaleCode =
  | 'en'
  | 'fr'
  | 'it'
  | 'ko'
  | 'ru'
  | 'th'
  | 'tr'
  | 'vi'
  | 'zh-CN';

export type PrefValue = boolean | number | string | TabEntry[] | OverlayButtonEntry[];
export type PrefsMap = Record<string, PrefValue>;
