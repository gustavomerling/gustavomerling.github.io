import { Calculator, FileSpreadsheet, Files, Globe, MailCheck, Settings, SquareTerminal, StickyNote, SwatchBook, type LucideIcon } from 'lucide-react';
import type { SystemIconId } from '../designSystem/tokens';

export type AppId =
  | 'browser'
  | 'calculator'
  | 'files'
  | 'notes'
  | 'terminal'
  | 'mailgame'
  | 'settings'
  | 'sheet'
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
  calculator: { title: 'Calculator', icon: Calculator, brandId: 'calculator', w: 300, h: 420 },
  files: { title: 'Files', icon: Files, brandId: 'files', w: 810, h: 512 },
  notes: { title: 'Notes', icon: StickyNote, brandId: 'notes', w: 726, h: 490 },
  terminal: { title: 'Terminal', icon: SquareTerminal, brandId: 'terminal', w: 810, h: 480 },
  mailgame: { title: 'Email game', icon: MailCheck, brandId: 'email', w: 896, h: 640, startMaximized: true },
  settings: { title: 'Settings', icon: Settings, systemIcon: 'settings', w: 726, h: 504 },
  sheet: { title: 'Sheets', icon: FileSpreadsheet, brandId: 'spreadsheet', w: 938, h: 555, startMaximized: true },
  browser: { title: 'Legacy Browser', icon: Globe, brandId: 'browser', w: 1067, h: 629, startMaximized: true },
  designsystem: { title: 'Design System', icon: SwatchBook, systemIcon: 'design', w: 1024, h: 619, startMaximized: true },
};

// Order of shortcuts on the desktop and in the Start menu.
export const APP_ORDER: AppId[] = [
  'calculator',
  'sheet',
  'mailgame',
  'files',
  'notes',
  'terminal',
  'browser',
  'settings',
  'designsystem',
];
