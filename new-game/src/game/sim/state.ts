// Estado do mundo que muda durante o jogo (ocupação das células, marcações, reservas, contadores) e as
// perguntas que a simulação e a entrada fazem sobre ele.
import type { Ctx } from '../ctx';
import type { ItemKind } from '../world';
import { createPathfinder, type Pathfinder } from './pathfind';
import type { House, Human } from './types';

export interface State extends Pathfinder {
  humans: Human[];
  houses: House[];
  /** Árvore cortada → hora do corte (volta a crescer). */
  choppedAt: Map<number, number>;
  /** Peixe fisgado → hora (volta depois). */
  fishGone: Map<number, number>;
  /** Itens soltos já recolhidos. */
  gone: Set<number>;
  fireCells: Set<number>;
  torchCells: Set<number>;
  /** Fileira de baixo das paredes: bloqueia a passagem. */
  wallCells: Set<number>;
  furnCells: Set<number>;
  /** Água com ponte: dá para andar. */
  bridgeCells: Set<number>;
  /** id da casa + 1 nas células reservadas para casa. */
  houseCells: Int32Array;
  chopMarks: Set<number>;
  mineMarks: Set<number>;
  pathMarks: Set<number>;
  torchMarks: Set<number>;
  /** Sobe quando as marcações mudam (o visual redesenha). */
  marksVersion: number;
  reserved: Set<string>;
  stats: {
    spawned: number; fires: number; fish: number; cooked: number; axes: number; houses: number;
    pickaxes: number; mined: number; paths: number; bridges: number; torches: number; furnished: number; nights: number;
  };
  solidTree(a: number): boolean;
  itemAt(c: number): ItemKind | null;
  blocked(a: number): boolean;
  isRock(a: number): boolean;
  /** Chão livre para fogueira (sem árvore, item, casa, fogo, tocha nem marcação). */
  freeGround(a: number): boolean;
  pathOk(a: number): boolean;
  /** Água sem ponte (a ferramenta Caminho vira ponte nela). */
  bridgeOk(a: number): boolean;
  torchOk(a: number): boolean;
  isDoorCell(a: number): boolean;
  fishAround(c: number): number;
  /** Outro humano está na célula (ou entrando nela). */
  humanOn(c: number, except: Human | null): boolean;
  canSpawn(c: number): boolean;
  aliveCount(): number;
  popCap(): number;
}

export function createState(ctx: Ctx): State {
  const { cols, N } = ctx;
  const st = {
    humans: [] as Human[],
    houses: [] as House[],
    choppedAt: new Map<number, number>(),
    fishGone: new Map<number, number>(),
    gone: new Set<number>(),
    fireCells: new Set<number>(),
    torchCells: new Set<number>(),
    wallCells: new Set<number>(),
    furnCells: new Set<number>(),
    bridgeCells: new Set<number>(),
    houseCells: new Int32Array(N),
    chopMarks: new Set<number>(),
    mineMarks: new Set<number>(),
    pathMarks: new Set<number>(),
    torchMarks: new Set<number>(),
    marksVersion: 0,
    reserved: new Set<string>(),
    stats: { spawned: 0, fires: 0, fish: 0, cooked: 0, axes: 0, houses: 0, pickaxes: 0, mined: 0, paths: 0, bridges: 0, torches: 0, furnished: 0, nights: 0 },
  };
  const solidTree = (a: number) => cols[a].deco === 'tree' && !st.choppedAt.has(a);
  const itemAt = (c: number): ItemKind | null => (cols[c].item && !st.gone.has(c) ? cols[c].item!.kind : null);
  const blocked = (a: number) => (cols[a].ground === 'water' && !st.bridgeCells.has(a)) || solidTree(a) || st.wallCells.has(a) || st.furnCells.has(a);
  const pf = createPathfinder(ctx.n, blocked);
  const softGround = (a: number) => {
    const g = cols[a].ground;
    return g === 'grass' || g === 'dirt' || g === 'sand';
  };
  const isDoorCell = (a: number) => st.houses.some((H) => H.doorCell === a || H.outsideCell === a);
  const aliveCount = () => st.humans.filter((h) => h.alive).length;
  return {
    ...st,
    ...pf,
    solidTree,
    itemAt,
    blocked,
    isRock: (a) => cols[a].ground === 'rock',
    freeGround: (a) =>
      softGround(a) && !solidTree(a) && !itemAt(a) && !st.houseCells[a] && !st.fireCells.has(a) && !st.torchCells.has(a) && !st.pathMarks.has(a) && !st.torchMarks.has(a),
    bridgeOk: (a) => cols[a].ground === 'water' && !st.bridgeCells.has(a),
    pathOk: (a) => softGround(a) && !solidTree(a) && !st.houseCells[a] && !st.fireCells.has(a),
    torchOk: (a) =>
      (cols[a].ground !== 'water' || st.bridgeCells.has(a)) && !solidTree(a) && !st.wallCells.has(a) && !st.furnCells.has(a) && !st.fireCells.has(a) && !st.torchCells.has(a) && !isDoorCell(a),
    isDoorCell,
    fishAround: (c) => pf.adj(c, (a) => cols[a].fish !== undefined && !st.fishGone.has(a)),
    humanOn: (c, except) =>
      st.humans.some((o) => o !== except && o.alive && (o.cur === c || (o.job?.steps[0]?.kind === 'walk' && o.job.steps[0].path![0] === c))),
    canSpawn: (c) => !blocked(c) && cols[c].ground !== 'rock',
    aliveCount,
    popCap: () => 2 + 2 * st.stats.houses,
  };
}
