import type { AppId } from '../appMeta';
import { CalculatorApp } from './CalculatorApp';
import { FilesApp } from './FilesApp';
import { MailApp } from './MailApp';
import { MailGameApp } from './MailGameApp';
import { NotesApp } from './NotesApp';
import { SettingsApp } from './SettingsApp';
import { SheetApp } from './SheetApp';
import { TerminalApp } from './TerminalApp';
import { BrowserApp } from './BrowserApp';
import { DesignSystemApp } from './DesignSystemApp';
import { MapsApp, PhotosApp, BankApp, RidesApp } from './SourceApp';

// Mounts the right app inside the window.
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
    case 'browser':
      return <BrowserApp />;
    case 'maps':
      return <MapsApp />;
    case 'photos':
      return <PhotosApp />;
    case 'bank':
      return <BankApp />;
    case 'rides':
      return <RidesApp />;
    case 'designsystem':
      return <DesignSystemApp />;
  }
}
