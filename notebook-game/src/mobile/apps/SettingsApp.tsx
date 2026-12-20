interface SettingsAppProps {
  settings: { wifi: boolean; bluetooth: boolean; dark: boolean; brightness: number; volume: number };
  onChange: (next: any) => void;
}

// Settings app: device preferences.
export function SettingsApp({ settings, onChange }: SettingsAppProps) {
  const toggle = (key: 'wifi' | 'bluetooth' | 'dark') =>
    onChange({ ...settings, [key]: !settings[key] });
  return (
    <div className="m-settings">
      <div className="m-settings-section">
        <h4>Network</h4>
        <label className="m-settings-row">
          Wi-Fi
          <input type="checkbox" checked={settings.wifi} onChange={() => toggle('wifi')} />
        </label>
        <label className="m-settings-row">
          Bluetooth
          <input type="checkbox" checked={settings.bluetooth} onChange={() => toggle('bluetooth')} />
        </label>
      </div>
      <div className="m-settings-section">
        <h4>Display</h4>
        <label className="m-settings-row">
          Dark mode
          <input type="checkbox" checked={settings.dark} onChange={() => toggle('dark')} />
        </label>
        <label className="m-settings-row">
          Brightness
          <input
            type="range"
            min={0}
            max={100}
            value={settings.brightness}
            onChange={(e) => onChange({ ...settings, brightness: Number(e.target.value) })}
          />
        </label>
      </div>
      <div className="m-settings-section">
        <h4>Sound</h4>
        <label className="m-settings-row">
          Volume
          <input
            type="range"
            min={0}
            max={100}
            value={settings.volume}
            onChange={(e) => onChange({ ...settings, volume: Number(e.target.value) })}
          />
        </label>
      </div>
    </div>
  );
}