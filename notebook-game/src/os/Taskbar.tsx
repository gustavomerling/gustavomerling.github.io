import { BatteryFull, SunMedium, Volume2, Wifi } from 'lucide-react';
import { useGame } from '../game/store';
import { formatClock } from '../game/routine';
import { AppIcon } from './AppIcon';
import { APP_META } from './appMeta';

// Bottom taskbar: monochrome Legacy OS Start button, active window pills, and system tray.
export function Taskbar() {
  const windows = useGame((s) => s.osWindows);
  const active = useGame((s) => s.osActive);
  const startOpen = useGame((s) => s.osStartOpen);
  const toggleStart = useGame((s) => s.toggleStart);
  const focusWindow = useGame((s) => s.focusWindow);
  const minimizeWindow = useGame((s) => s.minimizeWindow);
  const day = useGame((s) => s.day);
  const minutes = useGame((s) => s.minutes);

  return (
    <footer className="os-taskbar">
      <button
        type="button"
        className={`os-start-btn ${startOpen ? 'open' : ''}`}
        onClick={() => toggleStart()}
        title="Start"
        aria-label="Open Start menu"
      >
        <SunMedium size={14} strokeWidth={2.2} />
        <span>Legacy OS</span>
      </button>

      <div className="os-tasks-sep" aria-hidden />

      <div className="os-tasks">
        {windows.map((w) => {
          const isActive = active === w.id && !w.minimized;
          return (
            <button
              key={w.id}
              type="button"
              className={`os-task ${isActive ? 'active' : ''} ${w.minimized ? 'minimized' : ''}`}
              title={APP_META[w.app].title}
              onClick={() => (isActive ? minimizeWindow(w.id) : focusWindow(w.id))}
            >
              <AppIcon app={w.app} size={17} />
            </button>
          );
        })}
      </div>

      <div className="os-tray">
        <div className="os-tray-icons" aria-hidden>
          <Wifi size={11} />
          <Volume2 size={11} />
          <BatteryFull size={12} />
        </div>
        <div className="os-tray-sep" aria-hidden />
        <div className="os-tray-clock">
          <time>{formatClock(minutes)}</time>
          <span className="os-day">Day {day}</span>
        </div>
      </div>
    </footer>
  );
}
