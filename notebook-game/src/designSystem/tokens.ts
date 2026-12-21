// Shared Legacy OS Design System tokens referenced by both Legacy OS (desktop) and Legacy Mobile (mobile).

export interface ColorToken {
  name: string;
  token: string;
  light: string;
  dark: string;
}

export interface TypeToken {
  label: string;
  sample: string;
  spec: string;
  size: number;
  weight: number;
  mono?: boolean;
}

export interface RadiusToken {
  name: string;
  value: string;
}

export const COLOR_TOKENS: ColorToken[] = [
  { name: 'Background', token: '--ob-bg', light: '#F1F5F9', dark: '#0B1220' },
  { name: 'Surface', token: '--ob-surface', light: '#FFFFFF', dark: '#131C31' },
  { name: 'Surface 2', token: '--ob-surface-2', light: '#E8EEF6', dark: '#1E293B' },
  { name: 'Border', token: '--ob-border', light: '#DCE4EF', dark: '#334155' },
  { name: 'Ink', token: '--ob-text', light: '#0F172A', dark: '#F1F5F9' },
  { name: 'Muted', token: '--ob-muted', light: '#64748B', dark: '#94A3B8' },
  { name: 'Accent', token: '--ob-accent', light: '#2563EB', dark: '#3B82F6' },
  { name: 'Success', token: '--ob-success', light: '#16A34A', dark: '#22C55E' },
  { name: 'Warning', token: '--ob-warning', light: '#D97706', dark: '#F59E0B' },
  { name: 'Danger', token: '--ob-danger', light: '#DC2626', dark: '#F43F5E' },
];

export const TYPE_TOKENS: TypeToken[] = [
  { label: 'Display', sample: 'Legacy OS', spec: '20px · 700', size: 20, weight: 700 },
  { label: 'Title', sample: 'System Preferences', spec: '13px · 600', size: 13, weight: 600 },
  { label: 'Body', sample: 'Unified chrome across Legacy OS & Legacy Mobile.', spec: '11px · 400', size: 11, weight: 400 },
  { label: 'Caption', sample: 'Updated · 1024 × 576 / 360 × 640', spec: '9.5px · 500', size: 9.5, weight: 500 },
  { label: 'Mono', sample: '--ob-radius-icon: 22%', spec: '10px · 500', size: 10, weight: 500, mono: true },
];

export const RADIUS_TOKENS: RadiusToken[] = [
  { name: 'xs', value: '4px' },
  { name: 'sm', value: '6px' },
  { name: 'md', value: '10px' },
  { name: 'lg', value: '14px' },
  { name: 'icon', value: '22%' },
  { name: 'pill', value: '999px' },
];

export const SYSTEM_ICON_IDS = ['phone', 'camera', 'settings', 'mailgame', 'design'] as const;
export type SystemIconId = (typeof SYSTEM_ICON_IDS)[number];

export const BRAND_ICON_SAMPLE = [
  { brandId: 'browser', label: 'Legacy Browser' },
  { brandId: 'email', label: 'LeMail' },
  { brandId: 'messaging', label: 'Chat' },
  { brandId: 'maps', label: 'Legacy Maps' },
  { brandId: 'photos', label: 'Gallery' },
  { brandId: 'bank', label: 'Estate Bank' },
  { brandId: 'ride-hailing', label: 'Last Ride' },
  { brandId: 'spreadsheet', label: 'Sheets' },
];

export const DS_TABS = ['overview', 'colors', 'type', 'controls', 'icons'] as const;
export type DsTab = (typeof DS_TABS)[number];
