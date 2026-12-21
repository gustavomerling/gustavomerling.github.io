import type { ReactNode } from 'react';
import type { AppId } from '../appMeta';
import { BrandSkin } from '../BrandSkin';
import { CalculatorApp } from './CalculatorApp';
import { FilesApp } from './FilesApp';
import { MailGameApp } from './MailGameApp';
import { NotesApp } from './NotesApp';
import { SettingsApp } from './SettingsApp';
import { SheetApp } from './SheetApp';
import { TerminalApp } from './TerminalApp';
import { BrowserApp } from './BrowserApp';
import { DesignSystemApp } from './DesignSystemApp';

// Brand of /brands that dresses each native app.
const SKIN: Partial<Record<AppId, string>> = {
  calculator: 'calculator',
  sheet: 'spreadsheet',
  mailgame: 'email',
  files: 'files',
  notes: 'notes',
  terminal: 'terminal',
};

// Mounts the right app inside the window, wearing its brand skin when it has one.
export function AppView({ app, fileId }: { app: AppId; fileId?: string }) {
  const view = renderApp(app, fileId);
  const brandId = SKIN[app];
  return brandId ? <BrandSkin brandId={brandId}>{view}</BrandSkin> : view;
}

function renderApp(app: AppId, fileId?: string): ReactNode {
  switch (app) {
    case 'calculator':
      return <CalculatorApp />;
    case 'files':
      return <FilesApp />;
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
    case 'browser':
      return <BrowserApp />;
    case 'designsystem':
      return <DesignSystemApp />;
  }
}
