import { BatteryCharging, Bluetooth, Moon, Sun, SunDim, Volume2, Wifi, WifiOff } from 'lucide-react';
import { LevelSlider } from '../../shell/LevelSlider';
import type { MobileSettings } from '../mobileSettings';
import { ControlToggle } from './ControlToggle';

interface ControlCenterProps {
  settings: MobileSettings;
  onChange: (next: MobileSettings) => void;
  onClose: () => void;
}

// Control center: connectivity toggles, tall brightness and volume sliders, device status.
export function ControlCenter({ settings, onChange, onClose }: ControlCenterProps) {
  const toggle = (key: 'wifi' | 'bluetooth' | 'dark') => onChange({ ...settings, [key]: !settings[key] });
  return (
    <div className="m-shade m-control" onClick={onClose}>
      <div className="m-control-grid" onClick={(e) => e.stopPropagation()}>
        <div className="m-ctl-block m-ctl-toggles">
          <ControlToggle on={settings.wifi} icon={settings.wifi ? <Wifi size={18} /> : <WifiOff size={18} />} label="Wi-Fi" onClick={() => toggle('wifi')} />
          <ControlToggle on={settings.bluetooth} icon={<Bluetooth size={18} />} label="Bluetooth" onClick={() => toggle('bluetooth')} />
          <ControlToggle on={settings.dark} icon={settings.dark ? <Moon size={18} /> : <Sun size={18} />} label={settings.dark ? 'Dark' : 'Light'} onClick={() => toggle('dark')} />
          <div className="m-ctl-battery">
            <BatteryCharging size={18} />
            <small>87%</small>
          </div>
        </div>
        <LevelSlider
          vertical
          className="m-ctl-slider"
          value={settings.brightness}
          min={15}
          max={100}
          label="Brightness"
          icon={<SunDim size={18} />}
          onChange={(brightness) => onChange({ ...settings, brightness })}
        />
        <LevelSlider
          vertical
          className="m-ctl-slider"
          value={settings.volume}
          label="Volume"
          icon={<Volume2 size={18} />}
          onChange={(volume) => onChange({ ...settings, volume })}
        />
        <div className="m-ctl-block m-ctl-status">
          <strong>{settings.wifi ? 'Home_5G' : 'Wi-Fi off'}</strong>
          <span>
            Brightness {settings.brightness}% · Volume {settings.volume}%
          </span>
        </div>
      </div>
      <button type="button" className="m-shade-handle" onClick={onClose} aria-label="Close" />
    </div>
  );
}
