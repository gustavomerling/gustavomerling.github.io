import { useEffect, useMemo, useRef, useState } from 'react';
import { User } from 'lucide-react';
import { generateWorld, countBy, WORLD_SIZE, type ItemKind } from './game/world';
import { mountWorld, FIRE_COST, type WorldScene } from './game/scene3d';

function randomSeed(): string {
  return Math.random().toString(36).slice(2, 10);
}

/** Ferramenta ativa da toolbar. `null` = só navegar (arrastar e zoom). */
type Tool = 'human' | null;

export default function App() {
  const [seedInput, setSeedInput] = useState('mundo-1');
  const [seed, setSeed] = useState('mundo-1');
  const [tool, setTool] = useState<Tool>(null);
  /** Itens que os humanos já guardaram nas bolsas (cada humano leva até 10 de cada). */
  const [carried, setCarried] = useState<Record<ItemKind, number>>({ branch: 0, stone: 0 });
  /** Fogueiras montadas pelos humanos neste mapa. */
  const [fires, setFires] = useState(0);
  /** Peixes fisgados pelos humanos neste mapa. */
  const [fished, setFished] = useState(0);
  /** Madeira cortada pelos humanos neste mapa (cada humano guarda até 50). */
  const [wood, setWood] = useState(0);
  /** Machados feitos pelos humanos neste mapa. */
  const [axes, setAxes] = useState(0);

  const world = useMemo(() => generateWorld(seed), [seed]);
  const stats = useMemo(() => countBy(world), [world]);

  const hostRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<WorldScene | null>(null);
  const toolRef = useRef<Tool>(null);
  useEffect(() => {
    toolRef.current = tool;
  }, [tool]);

  useEffect(() => {
    sceneRef.current?.setPlacing(tool === 'human');
  }, [tool]);

  useEffect(() => {
    if (!hostRef.current) return;
    setCarried({ branch: 0, stone: 0 }); // outro mapa, outros humanos
    setFires(0);
    setFished(0);
    setWood(0);
    setAxes(0);
    const scene = mountWorld(hostRef.current, world, {
      onPick: (cell) => {
        sceneRef.current?.spawnHuman(cell);
        setTool(null);
      },
      onCollect: (kind) => setCarried((c) => ({ ...c, [kind]: c[kind] + 1 })),
      onFire: () => {
        setCarried((c) => ({ branch: c.branch - FIRE_COST.branch, stone: c.stone - FIRE_COST.stone }));
        setFires((f) => f + 1);
      },
      onCatch: () => setFished((f) => f + 1),
      onWood: (amount) => setWood((w) => w + amount),
      onAxe: () => setAxes((a) => a + 1),
      // Só solta em terra, pedra ou areia livres: não em água nem em árvore.
      canPick: (cell) => {
        const c = world.columns[cell];
        return c.ground !== 'water' && c.deco !== 'tree';
      },
    });
    scene.setPlacing(toolRef.current === 'human');
    sceneRef.current = scene;
    return () => {
      sceneRef.current = null;
      scene.dispose();
    };
  }, [world]);

  return (
    <div className={tool ? 'app placing' : 'app'}>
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
        <div className="stats">
          Carregando: galhos {carried.branch} · pedras {carried.stone} · fogueiras {fires} · peixes {fished} · machados {axes} · madeira {wood}
        </div>
        <div className="hint">Arraste para mover · roda do mouse para zoom</div>
      </div>

      <div className="toolbar" role="toolbar" aria-label="Ferramentas">
        <button
          className={tool === 'human' ? 'tool active' : 'tool'}
          aria-pressed={tool === 'human'}
          aria-label="Humano"
          title="Humano"
          onClick={() => setTool(tool === 'human' ? null : 'human')}
        >
          <User size={22} />
        </button>
      </div>
    </div>
  );
}
