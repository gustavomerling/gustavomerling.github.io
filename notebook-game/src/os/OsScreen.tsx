import { useGame } from '../game/store';
import { DesktopIcons } from './DesktopIcons';
import { DesktopWidget } from './DesktopWidget';
import { StartMenu } from './StartMenu';
import { Taskbar } from './Taskbar';
import { WindowLayer } from './WindowLayer';

// The whole desktop, drawn exactly at 1024 x 576.
export function OsScreen({ realClock = false }: { realClock?: boolean }) {
  const profile = useGame((s) => s.osProfile);
  const night = useGame((s) => s.osTray.night);
  const toggleStart = useGame((s) => s.toggleStart);

  return (
    <div className={`os-screen os-${profile}`}>
      <div className="os-wallpaper" aria-hidden />
      <div
        className="os-desktop"
        onPointerDown={(e) => {
          if (e.target === e.currentTarget) toggleStart(false);
        }}
      >
        <DesktopWidget realClock={realClock} />
        <DesktopIcons />
        <WindowLayer />
        <StartMenu />
      </div>
      <Taskbar realClock={realClock} />
      {night && <div className="os-night" aria-hidden />}
    </div>
  );
}
