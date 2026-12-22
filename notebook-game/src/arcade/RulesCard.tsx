import type { ArcadeGame } from './catalog';
import { useEnterKey } from './useEnterKey';

/** How to play, before the round. The clock of the day waits. */
export function RulesCard({ game, onStart }: { game: ArcadeGame; onStart: () => void }) {
  useEnterKey(onStart);
  return (
    <div className="arcade-veil">
      <div className="arcade-card">
        <h2>{game.how}</h2>
        <ul className="arcade-keys">
          {game.keys.map(([keys, action]) => (
            <li key={action}>
              <span>
                {keys.map((k) => (k === '–' ? <i key={k}>–</i> : <kbd key={k}>{k}</kbd>))}
              </span>
              {action}
            </li>
          ))}
        </ul>
        <ul className="arcade-tips">
          {game.tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
        <button type="button" className="arcade-btn" onClick={onStart}>
          Start <kbd>Enter</kbd>
        </button>
      </div>
    </div>
  );
}
