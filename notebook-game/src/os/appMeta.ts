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
  /** Tamanho inicial da janela dentro dos 640 × 360. */
  w: number;
  h: number;
}

export const APP_META: Record<AppId, AppMeta> = {
  calculator: { title: 'Calculadora', icon: Calculator, w: 220, h: 300 },
  files: { title: 'Arquivos', icon: Files, w: 360, h: 220 },
  notes: { title: 'Notas', icon: StickyNote, w: 320, h: 220 },
  terminal: { title: 'Terminal', icon: SquareTerminal, w: 360, h: 210 },
  mail: { title: 'E-mail', icon: Mail, w: 390, h: 236 },
  mailgame: { title: 'E-mail game', icon: MailCheck, w: 390, h: 300 },
  settings: { title: 'Ajustes', icon: Settings, w: 300, h: 200 },
  sheet: { title: 'Planilha', icon: FileSpreadsheet, w: 420, h: 252 },
  browser: { title: 'Buscador', icon: Globe, w: 400, h: 280 },
  maps: { title: 'Mapas', icon: Map, w: 400, h: 280 },
  photos: { title: 'Fotos', icon: Image, w: 400, h: 280 },
  bank: { title: 'Banco', icon: SquareTerminal, w: 380, h: 260 },
  rides: { title: 'Corridas', icon: Landmark, w: 380, h: 260 },
};

/** Ordem dos atalhos na área de trabalho e no menu Iniciar. */
export const APP_ORDER: AppId[] = ['calculator', 'sheet', 'mailgame', 'files', 'mail', 'notes', 'terminal', 'settings', 'browser', 'maps', 'photos', 'bank', 'rides'];
