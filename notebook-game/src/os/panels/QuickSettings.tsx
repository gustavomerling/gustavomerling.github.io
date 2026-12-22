import { BatteryCharging, Moon, Sun, Volume1, Volume2, VolumeX, Wifi, WifiOff } from 'lucide-react';
import { useGame } from '../../game/store';
import { LevelSlider } from '../../shell/LevelSlider';
import { PROFILE_LABEL } from '../profile';
import { QuickTile } from './QuickTile';
import { useDismiss } from './useDismiss';

// Quick settings above the tray: Wi-Fi, night light, volume and battery.
export function QuickSettings({ onClose }: { onClose: () => void }) {
  const tray = useGame((s) => s.osTray);
  const setTray = useGame((s) => s.setOsTray);
  const profile = useGame((s) => s.osProfile);
  const VolIcon = tray.volume === 0 ? VolumeX : tray.volume < 50 ? Volume1 : Volume2;
  useDismiss(true, '.os-quick, .os-tray-status', onClose);

  return (
    <div className="os-panel os-quick">
      <div className="os-quick-tiles">
        <QuickTile
          on={tray.wifi}
          icon={tray.wifi ? <Wifi size={15} /> : <WifiOff size={15} />}
          title="Wi-Fi"
          detail={tray.wifi ? 'Home_5G' : 'Off'}
          onClick={() => setTray({ wifi: !tray.wifi })}
        />
        <QuickTile
          on={tray.night}
          icon={tray.night ? <Moon size={15} /> : <Sun size={15} />}
          title="Night light"
          detail={tray.night ? 'On' : 'Off'}
          onClick={() => setTray({ night: !tray.night })}
        />
      </div>

      <div className="os-panel-label">Sound</div>
      <div className="os-quick-volume">
        <button
          type="button"
          className="os-round-btn"
          onClick={() => setTray({ volume: tray.volume === 0 ? 50 : 0 })}
          aria-label={tray.volume === 0 ? 'Unmute' : 'Mute'}
        >
          <VolIcon size={14} />
        </button>
        <LevelSlider value={tray.volume} onChange={(volume) => setTray({ volume })} label="Volume" />
        <b>{tray.volume}</b>
      </div>

      <div className="os-quick-foot">
        <span>
          <BatteryCharging size={14} /> 87% · charging
        </span>
        <span>{PROFILE_LABEL[profile]}</span>
      </div>
    </div>
  );
}
