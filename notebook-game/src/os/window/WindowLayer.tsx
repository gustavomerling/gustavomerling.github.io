import { useGame } from '../../game/store';
import { WindowFrame } from './WindowFrame';

// All open windows (minimized ones stay out of the layer but alive in the dock).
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
