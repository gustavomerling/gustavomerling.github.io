import { SwatchBook } from 'lucide-react';
import { BrandLogo } from '../../brands/BrandLogo';
import { getBrandPalette } from '../../brands/brandLookup';
import type { MobileSettings as ControlSettings } from '../mobileSettings';

interface SettingsAppProps {
  settings: ControlSettings;
  onChange: (next: ControlSettings) => void;
  onOpenDesign: () => void;
}

// Settings app: unified Legacy switches, sliders, and Legacy Mobile OS card.
export function SettingsApp({ settings, onChange, onOpenDesign }: SettingsAppProps) {
  const toggle = (key: 'wifi' | 'bluetooth' | 'dark') =>
    onChange({ ...settings, [key]: !settings[key] });
  return (
    <div className="m-settings">
      <div className="m-settings-section">
        <h4>Network</h4>
        <div className="m-settings-row">
          <span>Wi-Fi</span>
          <button type="button" className={`ds-switch ${settings.wifi ? 'on' : ''}`} onClick={() => toggle('wifi')} aria-label="Toggle Wi-Fi" />
        </div>
        <div className="m-settings-row">
          <span>Bluetooth</span>
          <button type="button" className={`ds-switch ${settings.bluetooth ? 'on' : ''}`} onClick={() => toggle('bluetooth')} aria-label="Toggle Bluetooth" />
        </div>
      </div>
      <div className="m-settings-section">
        <h4>Display</h4>
        <div className="m-settings-row">
          <span>Dark mode</span>
          <button type="button" className={`ds-switch ${settings.dark ? 'on' : ''}`} onClick={() => toggle('dark')} aria-label="Toggle Dark mode" />
        </div>
        <label className="m-settings-row">
          <span>Brightness <small>{settings.brightness}%</small></span>
          <input
            type="range"
            min={15}
            max={100}
            value={settings.brightness}
            onChange={(e) => onChange({ ...settings, brightness: Number(e.target.value) })}
          />
        </label>
      </div>
      <div className="m-settings-section">
        <h4>Sound</h4>
        <label className="m-settings-row">
          <span>Volume <small>{settings.volume}%</small></span>
          <input
            type="range"
            min={0}
            max={100}
            value={settings.volume}
            onChange={(e) => onChange({ ...settings, volume: Number(e.target.value) })}
          />
        </label>
      </div>
      <div className="m-settings-about">
        <BrandLogo brandId="mobile-os" size={28} palette={getBrandPalette('mobile-os')} />
        <div>
          <strong>Legacy Mobile OS</strong>
          <small>by Legacy · 360 × 640</small>
        </div>
        <button type="button" className="ds-btn secondary" onClick={onOpenDesign}>
          <SwatchBook size={12} />
          Design System
        </button>
      </div>
    </div>
  );
}
