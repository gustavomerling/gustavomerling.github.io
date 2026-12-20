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
  /** Cor de destaque do app. */
  color: string;
}

export const MOBILE_APPS: Record<MobileAppId, MobileAppMeta> = {
  phone: { title: 'Telefone', icon: Phone, color: '#2f9e62' },
  messages: { title: 'Mensagens', icon: MessageCircle, color: '#2f6fd0' },
  camera: { title: 'Câmera', icon: Camera, color: '#3a3a3c' },
  photos: { title: 'Fotos', icon: ImageIcon, color: '#d6249f' },
  maps: { title: 'Mapas', icon: MapIcon, color: '#34a853' },
  rides: { title: 'Corridas', icon: Car, color: '#111111' },
  bank: { title: 'Banco', icon: Banknote, color: '#003399' },
  settings: { title: 'Ajustes', icon: Settings, color: '#6b7b8f' },
};

/** Ordem dos apps na tela inicial. */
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

/** Apps que ficam no dock (inferior). */
export const MOBILE_DOCK: MobileAppId[] = ['phone', 'messages', 'camera', 'photos'];