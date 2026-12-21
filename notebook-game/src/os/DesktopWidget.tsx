import { useEffect, useState } from 'react';
import { CalendarDays, ShieldCheck, Wifi } from 'lucide-react';
import { useGame } from '../game/store';

// Clock and status card pinned to the top right of the desktop.
export function DesktopWidget() {
  const profile = useGame((s) => s.osProfile);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(id);
  }, []);

  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const date = now.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <div className="os-widget" aria-hidden>
      <strong className="os-widget-time">{time}</strong>
      <span className="os-widget-date">
        <CalendarDays size={11} />
        {date}
      </span>
      <div className="os-widget-row">
        <span>
          <Wifi size={10} /> Online
        </span>
        <span>
          <ShieldCheck size={10} /> {profile === 'work' ? 'Work profile' : 'Inherited profile'}
        </span>
      </div>
    </div>
  );
}
