import { BatteryFull, Moon, Sun, Volume1, Volume2, VolumeX, Wifi, WifiOff } from 'lucide-react';
import { useGame } from '../game/store';

// Quick settings flyout above the tray: wifi, night light, volume.
export function TrayPanel() {
  const tray = useGame((s) => s.osTray);
  const setTray = useGame((s) => s.setOsTray);
  const VolIcon = tray.volume === 0 ? VolumeX : tray.volume < 50 ? Volume1 : Volume2;
  return (
    <div className="os-tray-panel" onPointerDown={(e) => e.stopPropagation()}>
      <div className="os-tray-toggles">
        <button type="button" className={tray.wifi ? 'on' : ''} onClick={() => setTray({ wifi: !tray.wifi })}>
          {tray.wifi ? <Wifi size={15} /> : <WifiOff size={15} />}
          <span>{tray.wifi ? 'Home_5G' : 'Wi-Fi off'}</span>
        </button>
        <button type="button" className={tray.night ? 'on' : ''} onClick={() => setTray({ night: !tray.night })}>
          {tray.night ? <Moon size={15} /> : <Sun size={15} />}
          <span>Night light</span>
        </button>
      </div>
      <label className="os-tray-slider">
        <button type="button" onClick={() => setTray({ volume: tray.volume === 0 ? 50 : 0 })} aria-label={tray.volume === 0 ? 'Unmute' : 'Mute'}>
          <VolIcon size={14} />
        </button>
        <input
          type="range" min={0} max={100} value={tray.volume} aria-label="Volume"
          onChange={(e) => setTray({ volume: Number(e.target.value) })}
        />
        <b>{tray.volume}</b>
      </label>
      <div className="os-tray-battery"><BatteryFull size={13} /> Battery 87% · charging</div>
    </div>
  );
}
