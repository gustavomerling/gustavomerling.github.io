import { useCallback, useState } from 'react';
import { useGame } from '../game/store';
import { Wallpaper } from '../shell/Wallpaper';
import { DesktopGlance } from './desktop/DesktopGlance';
import { DesktopIcons } from './desktop/DesktopIcons';
import { Launcher } from './panels/Launcher';
import { QuickSettings } from './panels/QuickSettings';
import { Shelf } from './shelf/Shelf';
import { WindowLayer } from './window/WindowLayer';
import { WorkPopup } from './work/WorkPopup';

// The whole Legacy OS desktop, drawn exactly at 1024 x 576.
export function OsScreen({ realClock = false }: { realClock?: boolean }) {
  const profile = useGame((s) => s.osProfile);
  const night = useGame((s) => s.osTray.night);
  const toggleStart = useGame((s) => s.toggleStart);
  const [quick, setQuick] = useState(false);
  const closeQuick = useCallback(() => setQuick(false), []);

  return (
    <div className={`os-screen os-${profile}`}>
      <Wallpaper theme={profile === 'work' ? 'dawn' : 'dusk'} />
      <div
        className="os-desktop"
        onPointerDown={(e) => {
          if (e.target === e.currentTarget) toggleStart(false);
        }}
      >
        <DesktopGlance realClock={realClock} />
        <DesktopIcons />
        <WindowLayer />
      </div>
      {profile === 'work' && <WorkPopup />}
      <Shelf realClock={realClock} quickOpen={quick} onQuick={() => setQuick((v) => !v)} />
      <Launcher />
      {quick && <QuickSettings onClose={closeQuick} />}
      {night && <div className="os-night" aria-hidden />}
    </div>
  );
}
