import { BatteryFull, Moon, Sun, Volume1, Volume2, VolumeX, Wifi, WifiOff } from 'lucide-react';
import type { TraySettings } from './trayState';

interface TrayPanelProps {
  settings: TraySettings;
  onChange: (next: TraySettings) => void;
}

// Quick settings flyout above the tray: wifi, volume, night mode.
export function TrayPanel({ settings, onChange }: TrayPanelProps) {
  const VolIcon = settings.volume === 0 ? VolumeX : settings.volume < 50 ? Volume1 : Volume2;
  return (
    <div className="os-tray-panel" onPointerDown={(e) => e.stopPropagation()}>
      <div className="os-tray-toggles">
        <button type="button" className={settings.wifi ? 'on' : ''} onClick={() => onChange({ ...settings, wifi: !settings.wifi })}>
          {settings.wifi ? <Wifi size={15} /> : <WifiOff size={15} />}
          <span>{settings.wifi ? 'Home_5G' : 'Wi-Fi off'}</span>
        </button>
        <button type="button" className={settings.night ? 'on' : ''} onClick={() => onChange({ ...settings, night: !settings.night })}>
          {settings.night ? <Moon size={15} /> : <Sun size={15} />}
          <span>{settings.night ? 'Night light' : 'Day'}</span>
        </button>
      </div>
      <label className="os-tray-slider">
        <button type="button" onClick={() => onChange({ ...settings, volume: settings.volume === 0 ? 50 : 0 })} aria-label="Mute">
          <VolIcon size={14} />
        </button>
        <input
          type="range" min={0} max={100} value={settings.volume} aria-label="Volume"
          onChange={(e) => onChange({ ...settings, volume: Number(e.target.value) })}
        />
        <b>{settings.volume}</b>
      </label>
      <div className="os-tray-battery"><BatteryFull size={13} /> Battery 87% · charging</div>
    </div>
  );
}
