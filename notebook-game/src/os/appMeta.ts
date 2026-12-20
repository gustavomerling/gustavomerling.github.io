import { Calculator, Car, FileSpreadsheet, Files, Globe, Image, Landmark, Mail, MailCheck, Map, Settings, SquareTerminal, StickyNote, SwatchBook, type LucideIcon } from 'lucide-react';
import type { SystemIconId } from '../designSystem/tokens';

export type AppId =
  | 'browser'
  | 'calculator'
  | 'files'
  | 'notes'
  | 'terminal'
  | 'mail'
  | 'mailgame'
  | 'settings'
  | 'sheet'
  | 'maps'
  | 'photos'
  | 'bank'
  | 'rides'
  | 'designsystem';

export interface AppMeta {
  title: string;
  icon: LucideIcon;
  // Bespoke brand id from src/brands (replaces the plain Lucide icon on tiles/headers).
  brandId?: string;
  // Unified system squircle icon id (matches brand plate geometry).
  systemIcon?: SystemIconId;
  // Initial window size inside 640 x 360.
  w: number;
  h: number;
  // Open maximized by default on 640 x 360.
  startMaximized?: boolean;
}

export const APP_META: Record<AppId, AppMeta> = {
  calculator: { title: 'Num', icon: Calculator, brandId: 'calculator', w: 220, h: 300 },
  files: { title: 'Filer', icon: Files, brandId: 'files', w: 380, h: 240 },
  notes: { title: 'Scribble', icon: StickyNote, brandId: 'notes', w: 340, h: 230 },
  terminal: { title: 'Console', icon: SquareTerminal, brandId: 'terminal', w: 380, h: 225 },
  mail: { title: 'Mailo', icon: Mail, brandId: 'email', w: 420, h: 250, startMaximized: true },
  mailgame: { title: 'Email game', icon: MailCheck, systemIcon: 'mailgame', w: 420, h: 300, startMaximized: true },
  settings: { title: 'Settings', icon: Settings, systemIcon: 'settings', w: 340, h: 236 },
  sheet: { title: 'Grid', icon: FileSpreadsheet, brandId: 'spreadsheet', w: 440, h: 260, startMaximized: true },
  browser: { title: 'Glide', icon: Globe, brandId: 'browser', w: 500, h: 295, startMaximized: true },
  maps: { title: 'Wayfinder', icon: Map, brandId: 'maps', w: 420, h: 280, startMaximized: true },
  photos: { title: 'LastPic', icon: Image, brandId: 'photos', w: 420, h: 280, startMaximized: true },
  bank: { title: 'Banco', icon: Landmark, brandId: 'bank', w: 420, h: 270, startMaximized: true },
  rides: { title: 'LastRide', icon: Car, brandId: 'ride-hailing', w: 420, h: 270, startMaximized: true },
  designsystem: { title: 'Design System', icon: SwatchBook, systemIcon: 'design', w: 480, h: 290, startMaximized: true },
};

// Order of shortcuts on the desktop and in the Start menu.
export const APP_ORDER: AppId[] = [
  'calculator',
  'sheet',
  'mailgame',
  'files',
  'mail',
  'notes',
  'terminal',
  'browser',
  'maps',
  'photos',
  'bank',
  'rides',
  'settings',
  'designsystem',
];
