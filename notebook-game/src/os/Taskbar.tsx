import { useEffect, useState } from 'react';
import { BatteryFull, ChevronUp, Search, SunMedium, Volume1, Volume2, VolumeX, Wifi, WifiOff } from 'lucide-react';
import { useGame } from '../game/store';
import { formatClock } from '../game/routine';
import { TrayPanel } from './TrayPanel';
import { TRAY_DEFAULTS } from './trayState';
import { AppIcon } from './AppIcon';
import { APP_META } from './appMeta';

// Bottom taskbar: monochrome Legacy OS Start button, active window pills, and system tray.
export function Taskbar({ realClock = false }: { realClock?: boolean }) {
  const windows = useGame((s) => s.osWindows);
  const active = useGame((s) => s.osActive);
  const startOpen = useGame((s) => s.osStartOpen);
  const toggleStart = useGame((s) => s.toggleStart);
  const focusWindow = useGame((s) => s.focusWindow);
  const minimizeWindow = useGame((s) => s.minimizeWindow);
  const day = useGame((s) => s.day);
  const minutes = useGame((s) => s.minutes);

  const [tray, setTray] = useState(TRAY_DEFAULTS);
  const [panel, setPanel] = useState(false);
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    if (!realClock) return;
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, [realClock]);
  useEffect(() => {
    if (!panel) return;
    const close = (e: PointerEvent) => {
      if (!(e.target as Element | null)?.closest('.os-tray-panel, .os-tray-icons')) setPanel(false);
    };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, [panel]);
  const VolIcon = tray.volume === 0 ? VolumeX : tray.volume < 50 ? Volume1 : Volume2;
  const clock = realClock ? now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : formatClock(minutes);
  const dayLabel = realClock ? now.toLocaleDateString('en-US', { day: '2-digit', month: 'short' }) : `Day ${day}`;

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

      <button type="button" className="os-search-pill" onClick={() => toggleStart(true)} aria-label="Search apps">
        <Search size={11} />
        <span>Search</span>
      </button>
      <div className="os-tray-sep" aria-hidden />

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
              <span className="os-task-label">{APP_META[w.app].title}</span>
            </button>
          );
        })}
      </div>

      <div className="os-tray">
        <button type="button" className={`os-tray-icons ${panel ? 'open' : ''}`} onClick={() => setPanel((v) => !v)} aria-label="Quick settings">
          <ChevronUp size={11} />
          {tray.wifi ? <Wifi size={11} /> : <WifiOff size={11} />}
          <VolIcon size={11} />
          <BatteryFull size={12} />
        </button>
        <div className="os-tray-sep" aria-hidden />
        <div className="os-tray-clock">
          <time>{clock}</time>
          <span className="os-day">{dayLabel}</span>
        </div>
        <button type="button" className="os-show-desktop" title="Show desktop" aria-label="Show desktop" onClick={() => windows.forEach((w) => !w.minimized && minimizeWindow(w.id))} />
      </div>
      {panel && <TrayPanel settings={tray} onChange={setTray} />}
      {tray.night && <div className="os-night" aria-hidden />}
    </footer>
  );
}
