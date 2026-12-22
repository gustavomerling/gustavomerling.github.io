import { BatteryCharging, ShieldCheck, Wifi, WifiOff } from 'lucide-react';
import { useGame } from '../../game/store';
import { ProcImage } from '../../photos/ProcImage';
import { greeting } from '../../shell/shellUtils';
import { ownerName, PROFILE_LABEL } from '../profile';
import { useOsClock } from '../useOsClock';

// Top-right of the desktop: big clock straight on the wallpaper, greeting and a small status card.
export function DesktopGlance({ realClock }: { realClock: boolean }) {
  const profile = useGame((s) => s.osProfile);
  const playerName = useGame((s) => s.playerName);
  const sender = useGame((s) => s.currentStory?.sender);
  const wifi = useGame((s) => s.osTray.wifi);
  const clock = useOsClock(realClock);
  const owner = ownerName(profile, playerName, sender);

  return (
    <aside className="os-glance" aria-hidden>
      <div className="os-glance-date">{clock.long}</div>
      <div className="os-glance-time">{clock.time}</div>
      <div className="os-glance-hello">
        {greeting(clock.hour)}, {owner.split(' ')[0]}
      </div>

      <div className="os-glance-card">
        <ProcImage kind="avatar" seed={owner} alt="" className="os-glance-avatar" />
        <div className="os-glance-who">
          <strong>{owner}</strong>
          <span>
            <ShieldCheck size={10} /> {PROFILE_LABEL[profile]}
          </span>
        </div>
        <div className="os-glance-chips">
          <span className={wifi ? '' : 'off'}>
            {wifi ? <Wifi size={10} /> : <WifiOff size={10} />}
            {wifi ? 'Online' : 'Offline'}
          </span>
          <span>
            <BatteryCharging size={11} /> 87%
          </span>
        </div>
      </div>
    </aside>
  );
}
