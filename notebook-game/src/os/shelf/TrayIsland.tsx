import { BatteryCharging, Volume1, Volume2, VolumeX, Wifi, WifiOff } from 'lucide-react';
import { useGame } from '../../game/store';
import { useOsClock } from '../useOsClock';

interface TrayIslandProps {
  realClock: boolean;
  quickOpen: boolean;
  onQuick: () => void;
}

// Right island: status icons (open quick settings), clock and the show-desktop sliver.
export function TrayIsland({ realClock, quickOpen, onQuick }: TrayIslandProps) {
  const tray = useGame((s) => s.osTray);
  const windows = useGame((s) => s.osWindows);
  const minimizeWindow = useGame((s) => s.minimizeWindow);
  const clock = useOsClock(realClock);
  const VolIcon = tray.volume === 0 ? VolumeX : tray.volume < 50 ? Volume1 : Volume2;
  const allMinimized = windows.every((w) => w.minimized);

  return (
    <div className="os-island os-tray">
      <button type="button" className={`os-tray-status ${quickOpen ? 'open' : ''}`} onClick={onQuick} aria-label="Quick settings" title="Quick settings">
        {tray.wifi ? <Wifi size={13} /> : <WifiOff size={13} />}
        <VolIcon size={13} />
        <BatteryCharging size={14} />
      </button>
      <div className="os-tray-clock">
        <time>{clock.time}</time>
        <span>{clock.short}</span>
      </div>
      <button
        type="button"
        className="os-show-desktop"
        title="Show desktop"
        aria-label="Show desktop"
        disabled={windows.length === 0 || allMinimized}
        onClick={() => windows.forEach((w) => !w.minimized && minimizeWindow(w.id))}
      />
    </div>
  );
}
