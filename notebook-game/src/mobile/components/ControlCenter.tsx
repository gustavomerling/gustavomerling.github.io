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

/** Centro de controle com toggles e sliders. */
export function ControlCenter({ settings, onChange, onClose }: ControlCenterProps) {
  const toggle = (key: 'wifi' | 'bluetooth' | 'dark') =>
    onChange({ ...settings, [key]: !settings[key] });
  return (
    <div className="m-overlay m-control" onClick={onClose}>
      <div className="m-overlay-panel" onClick={(e) => e.stopPropagation()}>
        <div className="m-overlay-head">
          <strong>Controle</strong>
          <button type="button" onClick={onClose}>
            Fechar
          </button>
        </div>
        <div className="m-control-grid">
          <button type="button" className={`m-toggle ${settings.wifi ? 'on' : ''}`} onClick={() => toggle('wifi')}>
            Wi-Fi
          </button>
          <button type="button" className={`m-toggle ${settings.bluetooth ? 'on' : ''}`} onClick={() => toggle('bluetooth')}>
            Bluetooth
          </button>
          <button type="button" className={`m-toggle ${settings.dark ? 'on' : ''}`} onClick={() => toggle('dark')}>
            Modo escuro
          </button>
        </div>
        <label className="m-slider">
          Brilho
          <input
            type="range"
            min={0}
            max={100}
            value={settings.brightness}
            onChange={(e) => onChange({ ...settings, brightness: Number(e.target.value) })}
          />
        </label>
        <label className="m-slider">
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