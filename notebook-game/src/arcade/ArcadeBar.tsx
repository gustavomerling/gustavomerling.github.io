import { Clock, Heart } from 'lucide-react';
import type { ArcadeGame } from './catalog';
import type { ArcadeHud } from './types';

/** Progress, time and lives of the round. */
export function ArcadeBar({ game, hud }: { game: ArcadeGame; hud: ArcadeHud }) {
  const { done, goal, lives, left } = hud;
  return (
    <div className="arcade-bar">
      <div className="arcade-progress" role="progressbar" aria-valuenow={done} aria-valuemax={goal} aria-label={game.unit}>
        <i style={{ width: `${Math.min(100, (done / goal) * 100)}%` }} />
        <span>
          {game.prefix}
          {done} of {goal} {game.unit}
        </span>
      </div>
      <span className={`arcade-stat${left <= 10 ? ' is-low' : ''}`}>
        <Clock size={15} aria-hidden /> {Math.ceil(left)} s
      </span>
      <span className={`arcade-stat${lives <= 1 ? ' is-low' : ''}`} title={game.lives}>
        <Heart size={15} fill="currentColor" aria-label={game.lives} /> {lives}
      </span>
    </div>
  );
}
