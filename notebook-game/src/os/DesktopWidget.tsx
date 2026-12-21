import { CalendarDays, ShieldCheck, Wifi, WifiOff } from 'lucide-react';
import { useGame } from '../game/store';
import { useOsClock } from './useOsClock';

// Clock and status card pinned to the top right of the desktop (same clock as the taskbar).
export function DesktopWidget({ realClock }: { realClock: boolean }) {
  const profile = useGame((s) => s.osProfile);
  const wifi = useGame((s) => s.osTray.wifi);
  const clock = useOsClock(realClock);

  return (
    <div className="os-widget" aria-hidden>
      <strong className="os-widget-time">{clock.time}</strong>
      <span className="os-widget-date">
        <CalendarDays size={11} />
        {clock.long}
      </span>
      <div className="os-widget-row">
        <span>
          {wifi ? <Wifi size={10} /> : <WifiOff size={10} />} {wifi ? 'Online' : 'Offline'}
        </span>
        <span>
          <ShieldCheck size={10} /> {profile === 'work' ? 'Work profile' : 'Inherited profile'}
        </span>
      </div>
    </div>
  );
}
