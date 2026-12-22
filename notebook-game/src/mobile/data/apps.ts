import { Camera, Globe, Phone, Settings, SwatchBook, type LucideIcon } from 'lucide-react';
import { getBrandInfo } from '../../brands/brandLookup';
import { entryForApp } from '../../brands/sites/apps/monopolyApps';
import type { SystemIconId } from '../../designSystem/tokens';

/** Apps built for the phone itself. */
export type SystemAppId = 'phone' | 'camera' | 'browser' | 'settings' | 'designsystem';
/** A /brands app installed on the phone: `web:<appId>` (chatto, mailo, banco, ...). */
export type InstalledAppId = `web:${string}`;
export type MobileAppId = SystemAppId | InstalledAppId;

export interface MobileAppMeta {
  title: string;
  icon: LucideIcon;
  // Bespoke brand id from src/brands (used as squircle icon tile and inside app chrome).
  brandId?: string;
  // Unified system squircle icon id (matches brand plate geometry).
  systemIcon?: SystemIconId;
  // Accent color of the app (switcher card).
  color: string;
}

function brandColor(brandId: string, fallback: string) {
  return getBrandInfo(brandId)?.palette[2] ?? getBrandInfo(brandId)?.color ?? fallback;
}

const SYSTEM_APPS: Record<SystemAppId, MobileAppMeta> = {
  phone: { title: 'Phone', icon: Phone, systemIcon: 'phone', color: '#16a34a' },
  camera: { title: 'Camera', icon: Camera, systemIcon: 'camera', color: '#475569' },
  browser: { title: 'Browser', icon: Globe, brandId: 'browser', color: brandColor('browser', '#2563eb') },
  settings: { title: 'Settings', icon: Settings, systemIcon: 'settings', color: '#64748b' },
  designsystem: { title: 'Design', icon: SwatchBook, systemIcon: 'design', color: '#7c3aed' },
};

export const isInstalledApp = (id: MobileAppId): id is InstalledAppId => id.startsWith('web:');
export const installedAppId = (id: InstalledAppId) => id.slice(4);

export function mobileAppMeta(id: MobileAppId): MobileAppMeta {
  if (!isInstalledApp(id)) return SYSTEM_APPS[id];
  const entry = entryForApp(installedAppId(id));
  const brandId = entry?.brandId ?? 'browser';
  return { title: entry?.label ?? installedAppId(id), icon: Globe, brandId, color: brandColor(brandId, '#2563eb') };
}

const web = (ids: string[]): InstalledAppId[] => ids.map((a) => `web:${a}` as InstalledAppId);

// Home screen pages: everyday apps first, the rest on page 2 (the browser reaches every site too).
export const MOBILE_HOME_PAGES: MobileAppId[][] = [
  web(['chatto', 'mailo', 'lastpic', 'wayfinder', 'lastride', 'deadfood', 'banco', 'beacon', 'picta', 'ghostface', 'chirp', 'sched']),
  [...web(['seek', 'skybox', 'worknet', 'matcha', 'finalfare', 'swipex', 'plaza', 'reporta']), 'designsystem'],
];

// In the game, Report trades places with this app: it is where the case ends, so it stays on the first page.
const SWAP: Partial<Record<MobileAppId, MobileAppId>> = { 'web:ghostface': 'web:reporta', 'web:reporta': 'web:ghostface' };

/** Home pages of the phone in the game: the showcase app stays on the preview route. */
export const GAME_HOME_PAGES = MOBILE_HOME_PAGES.map((page) => page.filter((id) => id !== 'designsystem').map((id) => SWAP[id] ?? id));

/** Every installed app (a brand opened from another app lands here when it is installed). */
export const INSTALLED_APPS = new Set<string>(MOBILE_HOME_PAGES.flat().filter(isInstalledApp).map(installedAppId));

// Apps that stay in the dock (bottom).
export const MOBILE_DOCK: MobileAppId[] = ['phone', 'browser', 'camera', 'settings'];
