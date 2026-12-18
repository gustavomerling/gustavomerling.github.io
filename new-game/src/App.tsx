import { useEffect, useMemo, useRef, useState } from 'react';
import { generateWorld, countBy, WORLD_SIZE } from './game/world';
import { mountWorld } from './game/scene3d';

function randomSeed(): string {
  return Math.random().toString(36).slice(2, 10);
}

export default function App() {
  const [seedInput, setSeedInput] = useState('mundo-1');
  const [seed, setSeed] = useState('mundo-1');

  const world = useMemo(() => generateWorld(seed), [seed]);
  const stats = useMemo(() => countBy(world), [world]);

  const hostRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!hostRef.current) return;
    return mountWorld(hostRef.current, world);
  }, [world]);

  return (
    <div className="app">
      <div ref={hostRef} className="stage" />

      <div className="hud">
        <div className="row">
          <input
            value={seedInput}
            onChange={(e) => setSeedInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && setSeed(seedInput || randomSeed())}
            aria-label="Semente"
          />
          <button onClick={() => setSeed(seedInput || randomSeed())}>Gerar</button>
          <button
            onClick={() => {
              const s = randomSeed();
              setSeedInput(s);
              setSeed(s);
            }}
          >
            Aleatório
          </button>
        </div>
        <div className="stats">
          Mapa {WORLD_SIZE}x{WORLD_SIZE} · água {stats.water} · areia {stats.sand} · árvores{' '}
          {stats.trees} · pedras {stats.rocks}
        </div>
        <div className="hint">Arraste para mover · roda do mouse para zoom</div>
      </div>
    </div>
  );
}
