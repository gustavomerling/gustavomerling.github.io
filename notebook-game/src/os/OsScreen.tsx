import { useGame } from '../game/store';
import { DesktopIcons } from './DesktopIcons';
import { StartMenu } from './StartMenu';
import { Taskbar } from './Taskbar';
import { WindowLayer } from './WindowLayer';

/** A área de trabalho inteira, desenhada exatamente em 640 × 360. */
export function OsScreen() {
  const profile = useGame((s) => s.osProfile);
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
        <DesktopIcons />
        <WindowLayer />
        <StartMenu />
      </div>
      <Taskbar />
    </div>
  );
}

