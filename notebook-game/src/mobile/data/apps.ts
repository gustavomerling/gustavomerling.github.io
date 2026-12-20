import {
  Banknote,
  Camera,
  Car,
  Image as ImageIcon,
  Map as MapIcon,
  MessageCircle,
  Phone,
  Settings,
  type LucideIcon,
} from 'lucide-react';

export type MobileAppId =
  | 'phone'
  | 'messages'
  | 'camera'
  | 'photos'
  | 'maps'
  | 'rides'
  | 'bank'
  | 'settings';

export interface MobileAppMeta {
  title: string;
  icon: LucideIcon;
  // Accent color of the app.
  color: string;
}

export const MOBILE_APPS: Record<MobileAppId, MobileAppMeta> = {
  phone: { title: 'Phone', icon: Phone, color: '#2f9e62' },
  messages: { title: 'Messages', icon: MessageCircle, color: '#2f6fd0' },
  camera: { title: 'Camera', icon: Camera, color: '#3a3a3c' },
  photos: { title: 'Photos', icon: ImageIcon, color: '#d6249f' },
  maps: { title: 'Maps', icon: MapIcon, color: '#34a853' },
  rides: { title: 'Rides', icon: Car, color: '#111111' },
  bank: { title: 'Bank', icon: Banknote, color: '#003399' },
  settings: { title: 'Settings', icon: Settings, color: '#6b7b8f' },
};

// Order of apps on the home screen.
export const MOBILE_APP_ORDER: MobileAppId[] = [
  'phone',
  'messages',
  'camera',
  'photos',
  'maps',
  'rides',
  'bank',
  'settings',
];

// Apps that stay in the dock (bottom).
export const MOBILE_DOCK: MobileAppId[] = ['phone', 'messages', 'camera', 'photos'];