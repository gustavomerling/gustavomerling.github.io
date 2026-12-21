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
  // Initial window size inside 1024 x 576.
  w: number;
  h: number;
  // Open maximized by default on 1024 x 576.
  startMaximized?: boolean;
}

export const APP_META: Record<AppId, AppMeta> = {
  calculator: { title: 'Calculator', icon: Calculator, brandId: 'calculator', w: 470, h: 640 },
  files: { title: 'Files', icon: Files, brandId: 'files', w: 810, h: 512 },
  notes: { title: 'Notes', icon: StickyNote, brandId: 'notes', w: 726, h: 490 },
  terminal: { title: 'Terminal', icon: SquareTerminal, brandId: 'terminal', w: 810, h: 480 },
  mail: { title: 'LeMail', icon: Mail, brandId: 'email', w: 896, h: 534, startMaximized: true },
  mailgame: { title: 'Email game', icon: MailCheck, systemIcon: 'mailgame', w: 896, h: 640, startMaximized: true },
  settings: { title: 'Settings', icon: Settings, systemIcon: 'settings', w: 726, h: 504 },
  sheet: { title: 'Sheets', icon: FileSpreadsheet, brandId: 'spreadsheet', w: 938, h: 555, startMaximized: true },
  browser: { title: 'Legacy Browser', icon: Globe, brandId: 'browser', w: 1067, h: 629, startMaximized: true },
  maps: { title: 'Legacy Maps', icon: Map, brandId: 'maps', w: 896, h: 597, startMaximized: true },
  photos: { title: 'Gallery', icon: Image, brandId: 'photos', w: 896, h: 597, startMaximized: true },
  bank: { title: 'Estate Bank', icon: Landmark, brandId: 'bank', w: 896, h: 576, startMaximized: true },
  rides: { title: 'Last Ride', icon: Car, brandId: 'ride-hailing', w: 896, h: 576, startMaximized: true },
  designsystem: { title: 'Design System', icon: SwatchBook, systemIcon: 'design', w: 1024, h: 619, startMaximized: true },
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
