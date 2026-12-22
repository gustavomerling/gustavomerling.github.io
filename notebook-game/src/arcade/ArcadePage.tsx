import { useState } from 'react';
import { BrandLogo } from '../brands/BrandLogo';
import { WORK_TASK_IDS, type WorkTaskId } from '../game/workTasks';
import { ArcadeCabinet } from './ArcadeCabinet';
import { ARCADE } from './catalog';
import { MAX_LEVEL } from './types';
import './arcade-page.css';

const LEVELS = Array.from({ length: MAX_LEVEL }, (_, i) => i + 1);

// Route /games: pick a minigame and a day, and play with the normal mouse.
export function ArcadePage() {
  const [id, setId] = useState<WorkTaskId>('inbox');
  const [level, setLevel] = useState(1);
  const [round, setRound] = useState(0);

  return (
    <main className="arcade-page">
      <nav aria-label="Minigame">
        {WORK_TASK_IDS.map((game) => (
          <button key={game} type="button" aria-pressed={game === id} onClick={() => setId(game)}>
            <BrandLogo brandId={ARCADE[game].brandId} size={22} /> {ARCADE[game].title}
          </button>
        ))}
        <span className="arcade-page-days" role="group" aria-label="Difficulty by day">
          Day
          {LEVELS.map((n) => (
            <button key={n} type="button" aria-pressed={n === level} onClick={() => setLevel(n)}>
              {n}
            </button>
          ))}
        </span>
      </nav>
      <ArcadeCabinet key={`${id}-${level}-${round}`} id={id} level={level} doneLabel="Play again" onDone={() => setRound((n) => n + 1)} />
    </main>
  );
}
