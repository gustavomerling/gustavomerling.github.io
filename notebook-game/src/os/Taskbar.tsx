import { CalendarDays, LayoutGrid } from 'lucide-react';
import { useGame } from '../game/store';
import { formatClock } from '../game/routine';
import { APP_META } from './appMeta';

/** Barra inferior: Iniciar, janelas abertas e relógio do jogo. */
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
        title="Iniciar"
      >
        <LayoutGrid size={14} />
        <span>Iniciar</span>
      </button>
      <div className="os-tasks">
        {windows.map((w) => {
          const Icon = APP_META[w.app].icon;
          const isActive = active === w.id && !w.minimized;
          return (
            <button
              key={w.id}
              type="button"
              className={`os-task ${isActive ? 'active' : ''} ${w.minimized ? 'minimized' : ''}`}
              title={APP_META[w.app].title}
              onClick={() => (isActive ? minimizeWindow(w.id) : focusWindow(w.id))}
            >
              <Icon size={13} />
            </button>
          );
        })}
      </div>
      <div className="os-tray">
        <span className="os-day">
          <CalendarDays size={12} /> Dia {day}
        </span>
        <time>{formatClock(minutes)}</time>
      </div>
    </footer>
  );
}
