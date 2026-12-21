import { type MobileAppId } from './data/apps';
import { PhoneApp } from './apps/PhoneApp';
import { CameraApp } from './apps/CameraApp';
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
    case 'camera':
      return <CameraApp />;
    case 'browser':
      return <BrowserApp />;
    case 'settings':
      return <SettingsApp settings={settings} onChange={onSettingsChange} onOpenDesign={() => onOpenApp('designsystem')} />;
    case 'designsystem':
      return <DesignSystemApp />;
  }
}
