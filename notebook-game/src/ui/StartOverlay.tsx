import type { MouseEvent } from 'react';
import { useGame } from '../game/store';

const CONTROLS: [string, string][] = [
  ['W A S D', 'walk'],
  ['Shift', 'run'],
  ['Mouse', 'look'],
  ['E', 'interact'],
  ['C', 'phone'],
  ["'", 'console'],
  ['Esc', 'pause'],
];

// Start/pause screen: clicking locks the mouse (pointer lock) and starts.
export function StartOverlay() {
  const locked = useGame((s) => s.locked);
  const consoleOpen = useGame((s) => s.consoleOpen);
  const menuScreen = useGame((s) => s.menuScreen);
  const showGraphics = useGame((s) => s.showGraphics);
  if (locked || consoleOpen || menuScreen) return null;

  // A click that reaches the document locks the mouse and starts: these buttons keep it.
  const run = (action: () => void) => (e: MouseEvent) => {
    e.stopPropagation();
    action();
  };

  return (
    <div className="overlay" id="start-overlay">
      <h1>Box with no sender</h1>
      <p className="hint">Click to play</p>
      <ul className="controls">
        {CONTROLS.map(([k, v]) => (
          <li key={k}>
            <kbd>{k}</kbd>
            <span>{v}</span>
          </li>
        ))}
      </ul>
      <div className="pause-actions">
        <button type="button" onClick={run(showGraphics)}>
          Graphics
        </button>
        <button type="button" onClick={run(() => window.location.reload())}>
          Main menu
        </button>
      </div>
    </div>
  );
}
