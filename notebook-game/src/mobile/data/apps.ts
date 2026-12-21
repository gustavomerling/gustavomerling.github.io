import {
  Banknote,
  Camera,
  Car,
  Globe,
  Image as ImageIcon,
  Map as MapIcon,
  MessageCircle,
  Phone,
  Settings,
  SwatchBook,
  type LucideIcon,
} from 'lucide-react';
import { getBrandInfo } from '../../brands/brandLookup';
import type { SystemIconId } from '../../designSystem/tokens';

export type MobileAppId =
  | 'phone'
  | 'messages'
  | 'camera'
  | 'photos'
  | 'maps'
  | 'rides'
  | 'bank'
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
  messages: { title: 'Chat', icon: MessageCircle, brandId: 'messaging', color: brandColor('messaging', '#22c55e') },
  camera: { title: 'Camera', icon: Camera, systemIcon: 'camera', color: '#475569' },
  photos: { title: 'Gallery', icon: ImageIcon, brandId: 'photos', color: brandColor('photos', '#e11d48') },
  maps: { title: 'Legacy Maps', icon: MapIcon, brandId: 'maps', color: brandColor('maps', '#0ea5e9') },
  rides: { title: 'Last Ride', icon: Car, brandId: 'ride-hailing', color: brandColor('ride-hailing', '#e36a2c') },
  bank: { title: 'Estate Bank', icon: Banknote, brandId: 'bank', color: brandColor('bank', '#1e3a8a') },
  browser: { title: 'Legacy Browser', icon: Globe, brandId: 'browser', color: brandColor('browser', '#2563eb') },
  settings: { title: 'Settings', icon: Settings, systemIcon: 'settings', color: '#64748b' },
  designsystem: { title: 'Design', icon: SwatchBook, systemIcon: 'design', color: '#7c3aed' },
};

// Home screen page 1 (main apps) and page 2 (system & reference).
export const MOBILE_HOME_PAGES: MobileAppId[][] = [
  ['messages', 'browser', 'photos', 'maps', 'rides', 'bank', 'phone', 'camera', 'settings', 'designsystem'],
];

// Apps that stay in the dock (bottom).
export const MOBILE_DOCK: MobileAppId[] = ['phone', 'messages', 'browser', 'photos'];
