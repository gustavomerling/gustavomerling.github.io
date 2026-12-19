import { Calculator, FileSpreadsheet, Files, Mail, MailCheck, Settings, SquareTerminal, StickyNote, type LucideIcon } from 'lucide-react';

export type AppId = 'calculator' | 'files' | 'notes' | 'terminal' | 'mail' | 'mailgame' | 'settings' | 'sheet';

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
};

/** Ordem dos atalhos na área de trabalho e no menu Iniciar. */
export const APP_ORDER: AppId[] = ['calculator', 'sheet', 'mailgame', 'files', 'mail', 'notes', 'terminal', 'settings'];
