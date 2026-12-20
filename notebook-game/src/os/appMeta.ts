import { Calculator, FileSpreadsheet, Files, Globe, Image, Landmark, Mail, MailCheck, Map, Settings, SquareTerminal, StickyNote, type LucideIcon } from 'lucide-react';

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
  | 'rides';

export interface AppMeta {
  title: string;
  icon: LucideIcon;
  // Initial window size inside 640 x 360.
  w: number;
  h: number;
}

export const APP_META: Record<AppId, AppMeta> = {
  calculator: { title: 'Calculator', icon: Calculator, w: 220, h: 300 },
  files: { title: 'Files', icon: Files, w: 360, h: 220 },
  notes: { title: 'Notes', icon: StickyNote, w: 320, h: 220 },
  terminal: { title: 'Terminal', icon: SquareTerminal, w: 360, h: 210 },
  mail: { title: 'Email', icon: Mail, w: 390, h: 236 },
  mailgame: { title: 'Email game', icon: MailCheck, w: 390, h: 300 },
  settings: { title: 'Settings', icon: Settings, w: 300, h: 200 },
  sheet: { title: 'Spreadsheet', icon: FileSpreadsheet, w: 420, h: 252 },
  browser: { title: 'Browser', icon: Globe, w: 400, h: 280 },
  maps: { title: 'Maps', icon: Map, w: 400, h: 280 },
  photos: { title: 'Photos', icon: Image, w: 400, h: 280 },
  bank: { title: 'Bank', icon: SquareTerminal, w: 380, h: 260 },
  rides: { title: 'Rides', icon: Landmark, w: 380, h: 260 },
};

// Order of shortcuts on the desktop and in the Start menu.
export const APP_ORDER: AppId[] = ['calculator', 'sheet', 'mailgame', 'files', 'mail', 'notes', 'terminal', 'settings', 'browser', 'maps', 'photos', 'bank', 'rides'];
