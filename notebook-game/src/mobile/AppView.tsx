import { installedAppId, isInstalledApp, type MobileAppId } from './data/apps';
import type { MobileSettings } from './mobileSettings';
import type { WebAppHost } from './webAppHost';
import { PhoneApp } from './apps/PhoneApp';
import { CameraApp } from './apps/CameraApp';
import { SettingsApp } from './apps/SettingsApp';
import { DesignSystemApp } from './apps/DesignSystemApp';
import { BrowserApp } from './apps/BrowserApp';
import { InstalledApp } from './apps/InstalledApp';

const LOCAL_APPS = new Set(['lastpic']);

interface AppViewProps {
  app: MobileAppId;
  settings: MobileSettings;
  onSettingsChange: (next: MobileSettings) => void;
  host: WebAppHost;
}

/** Mounts the right app inside the mobile frame. */
export function AppView({ app, settings, onSettingsChange, host }: AppViewProps) {
  if (isInstalledApp(app)) {
    const appId = installedAppId(app);
    // Local apps (Gallery) keep working offline.
    return <InstalledApp appId={appId} host={host} offline={!settings.wifi && !LOCAL_APPS.has(appId)} />;
  }
  switch (app) {
    case 'phone':
      return <PhoneApp />;
    case 'camera':
      return <CameraApp />;
    case 'browser':
      return <BrowserApp host={host} offline={!settings.wifi} />;
    case 'settings':
      return <SettingsApp settings={settings} onChange={onSettingsChange} onOpenDesign={() => host.openApp('designsystem')} />;
    case 'designsystem':
      return <DesignSystemApp />;
  }
}
