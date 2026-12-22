import { useCallback, useEffect, useMemo, useState, type CSSProperties } from 'react';
import { BrandLogo } from '../brands/BrandLogo';
import { captureKeyboard } from '../interaction/typing';
import type { WorkTaskId } from '../game/workTasks';
import { ArcadeBar } from './ArcadeBar';
import { ArcadeStage } from './ArcadeStage';
import { ARCADE } from './catalog';
import { ResultCard } from './ResultCard';
import { RulesCard } from './RulesCard';
import type { ArcadeHud } from './types';
import './arcade.css';

interface ArcadeCabinetProps {
  id: WorkTaskId;
  level: number;
  /** Right side of the title bar, e.g. "Task 1 of 3". */
  note?: string;
  paused?: boolean;
  /** Tells how much a score (0 to 1) is worth, on the result. */
  reward?: (score: number) => string;
  doneLabel: string;
  onPlaying?: (playing: boolean) => void;
  onDone: (score: number) => void;
}

type Stage = 'rules' | 'play' | 'result';

/** One round of a minigame, from the rules to the result. Mount it again (key) for a new round. */
export function ArcadeCabinet({ id, level, note, paused = false, reward, doneLabel, onPlaying, onDone }: ArcadeCabinetProps) {
  const game = ARCADE[id];
  const engine = useMemo(() => game.create(level), [game, level]);
  const [stage, setStage] = useState<Stage>('rules');
  const [hud, setHud] = useState<ArcadeHud>(() => engine.hud());
  const over = useCallback(() => setStage('result'), []);

  useEffect(() => {
    onPlaying?.(stage === 'play');
  }, [stage, onPlaying]);

  // Typing takes every key, E included. The result also holds them: a last letter must not leave the notebook.
  useEffect(() => {
    if ((stage === 'play' && game.typing) || stage === 'result') return captureKeyboard();
  }, [stage, game]);

  const result = stage === 'result' ? engine.result() : null;
  return (
    <section className="arcade" style={{ '--arcade-accent': game.accent } as CSSProperties} role="dialog" aria-label={game.title}>
      <header className="arcade-head">
        <BrandLogo brandId={game.brandId} size={26} />
        <strong>{game.title}</strong>
        <ArcadeBar game={game} hud={hud} />
        {note && <span className="arcade-note">{note}</span>}
      </header>
      <div className="arcade-body">
        <ArcadeStage engine={engine} running={stage === 'play' && !paused} onHud={setHud} onOver={over} />
        {stage === 'rules' && <RulesCard game={game} onStart={() => setStage('play')} />}
        {result && <ResultCard result={result} reward={reward?.(result.score)} doneLabel={doneLabel} onDone={() => onDone(result.score)} />}
      </div>
    </section>
  );
}
