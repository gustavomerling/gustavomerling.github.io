import { Camera, Globe, Phone, Settings, SwatchBook, type LucideIcon } from 'lucide-react';
import { getBrandInfo } from '../../brands/brandLookup';
import type { SystemIconId } from '../../designSystem/tokens';

export type MobileAppId =
  | 'phone'
  | 'camera'
  | 'browser'
  | 'settings'
  | 'designsystem';

export interface MobileAppMeta {
  title: string;
  icon: LucideIcon;
  // Bespoke brand id from src/brands (used as squircle icon tile and inside app chrome).
  brandId?: string;
  // Unified system squircle icon id (matches brand plate geometry).
  systemIcon?: SystemIconId;
  // Accent color of the app.
  color: string;
}

function brandColor(brandId: string, fallback: string) {
  return getBrandInfo(brandId)?.palette[2] ?? getBrandInfo(brandId)?.color ?? fallback;
}

export const MOBILE_APPS: Record<MobileAppId, MobileAppMeta> = {
  phone: { title: 'Phone', icon: Phone, systemIcon: 'phone', color: '#16a34a' },
  camera: { title: 'Camera', icon: Camera, systemIcon: 'camera', color: '#475569' },
  browser: { title: 'Legacy Browser', icon: Globe, brandId: 'browser', color: brandColor('browser', '#2563eb') },
  settings: { title: 'Settings', icon: Settings, systemIcon: 'settings', color: '#64748b' },
  designsystem: { title: 'Design', icon: SwatchBook, systemIcon: 'design', color: '#7c3aed' },
};

// Home screen page 1 (main apps) and page 2 (system & reference).
export const MOBILE_HOME_PAGES: MobileAppId[][] = [
  ['browser', 'phone', 'camera', 'settings', 'designsystem'],
];

// Apps that stay in the dock (bottom).
export const MOBILE_DOCK: MobileAppId[] = ['phone', 'browser', 'camera', 'settings'];
