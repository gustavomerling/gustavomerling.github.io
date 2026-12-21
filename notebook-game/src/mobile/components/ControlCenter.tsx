import { Bluetooth, Moon, Sun, Volume2, Wifi } from 'lucide-react';

interface ControlSettings {
  wifi: boolean;
  bluetooth: boolean;
  dark: boolean;
  brightness: number;
  volume: number;
}

interface ControlCenterProps {
  settings: ControlSettings;
  onChange: (next: ControlSettings) => void;
  onClose: () => void;
}

// Control center with icon toggles, sliders, closed by the handle or a click outside.
export function ControlCenter({ settings, onChange, onClose }: ControlCenterProps) {
  const toggle = (key: 'wifi' | 'bluetooth' | 'dark') =>
    onChange({ ...settings, [key]: !settings[key] });
  return (
    <div className="m-overlay m-control" onClick={onClose}>
      <div
        className="m-overlay-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="m-overlay-head">
          <strong>Control Center</strong>
          <button type="button" onClick={onClose}>
            Done
          </button>
        </div>
        <div className="m-control-grid">
          <button type="button" className={`m-toggle ${settings.wifi ? 'on' : ''}`} onClick={() => toggle('wifi')}>
            <Wifi size={15} />
            <span>Wi-Fi</span>
          </button>
          <button
            type="button"
            className={`m-toggle ${settings.bluetooth ? 'on' : ''}`}
            onClick={() => toggle('bluetooth')}
          >
            <Bluetooth size={15} />
            <span>Bluetooth</span>
          </button>
          <button type="button" className={`m-toggle ${settings.dark ? 'on' : ''}`} onClick={() => toggle('dark')}>
            {settings.dark ? <Moon size={15} /> : <Sun size={15} />}
            <span>{settings.dark ? 'Dark' : 'Light'}</span>
          </button>
        </div>
        <label className="m-slider">
          <span className="m-slider-label">
            <Sun size={12} />
            Brightness
            <small>{settings.brightness}%</small>
          </span>
          <input
            type="range"
            min={15}
            max={100}
            value={settings.brightness}
            onChange={(e) => onChange({ ...settings, brightness: Number(e.target.value) })}
          />
        </label>
        <label className="m-slider">
          <span className="m-slider-label">
            <Volume2 size={12} />
            Volume
            <small>{settings.volume}%</small>
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={settings.volume}
            onChange={(e) => onChange({ ...settings, volume: Number(e.target.value) })}
          />
        </label>
        <button type="button" className="m-sheet-handle" onClick={onClose} aria-label="Close" />
      </div>
    </div>
  );
}
