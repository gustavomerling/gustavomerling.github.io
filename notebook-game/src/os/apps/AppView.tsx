import type { AppId } from '../appMeta';
import { CalculatorApp } from './CalculatorApp';
import { FilesApp } from './FilesApp';
import { MailApp } from './MailApp';
import { MailGameApp } from './MailGameApp';
import { NotesApp } from './NotesApp';
import { SettingsApp } from './SettingsApp';
import { SheetApp } from './SheetApp';
import { TerminalApp } from './TerminalApp';

/** Monta o app certo dentro da janela. */
export function AppView({ app, fileId }: { app: AppId; fileId?: string }) {
  switch (app) {
    case 'calculator':
      return <CalculatorApp />;
    case 'files':
      return <FilesApp />;
    case 'mail':
      return <MailApp />;
    case 'mailgame':
      return <MailGameApp />;
    case 'notes':
      return <NotesApp fileId={fileId} />;
    case 'terminal':
      return <TerminalApp />;
    case 'settings':
      return <SettingsApp />;
    case 'sheet':
      return <SheetApp />;
  }
}
