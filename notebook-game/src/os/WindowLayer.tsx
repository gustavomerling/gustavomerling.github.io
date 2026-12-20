import { useGame } from '../game/store';
import { WindowFrame } from './WindowFrame';

// All open windows (minimized ones stay off-screen but alive in the taskbar).
export function WindowLayer() {
  const windows = useGame((s) => s.osWindows);
  return (
    <>
      {windows
        .filter((w) => !w.minimized)
        .map((w) => (
          <WindowFrame key={w.id} win={w} />
        ))}
    </>
  );
}
