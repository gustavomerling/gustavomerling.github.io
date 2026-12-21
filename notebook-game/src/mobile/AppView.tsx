import { type MobileAppId } from './data/apps';
import { PhoneApp } from './apps/PhoneApp';
import { MessagesApp } from './apps/MessagesApp';
import { CameraApp } from './apps/CameraApp';
import { PhotosApp } from './apps/PhotosApp';
import { MapsApp } from './apps/MapsApp';
import { RidesApp } from './apps/RidesApp';
import { BankApp } from './apps/BankApp';
import { SettingsApp } from './apps/SettingsApp';
import { DesignSystemApp } from './apps/DesignSystemApp';
import { BrowserApp } from './apps/BrowserApp';

interface MobileSettings {
  wifi: boolean;
  bluetooth: boolean;
  dark: boolean;
  brightness: number;
  volume: number;
}

interface AppViewProps {
  app: MobileAppId;
  settings: MobileSettings;
  onSettingsChange: (next: MobileSettings) => void;
  onOpenApp: (id: MobileAppId) => void;
}

/** Mounts the right app inside the mobile frame. */
export function AppView({ app, settings, onSettingsChange, onOpenApp }: AppViewProps) {
  switch (app) {
    case 'phone':
      return <PhoneApp />;
    case 'messages':
      return <MessagesApp />;
    case 'camera':
      return <CameraApp />;
    case 'photos':
      return <PhotosApp />;
    case 'maps':
      return <MapsApp />;
    case 'rides':
      return <RidesApp />;
    case 'bank':
      return <BankApp />;
    case 'browser':
      return <BrowserApp />;
    case 'settings':
      return <SettingsApp settings={settings} onChange={onSettingsChange} onOpenDesign={() => onOpenApp('designsystem')} />;
    case 'designsystem':
      return <DesignSystemApp />;
  }
}
