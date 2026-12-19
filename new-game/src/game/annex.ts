// Ampliação da casa: um quarto novo encostado numa parede de fora. A parede comum ganha uma abertura no meio;
// o quarto tem chão, anel de parede (com janelas), telhado próprio e lugar para uma cama.
// Coordenadas locais da planta (podem ser negativas: o quarto pode ficar à esquerda ou acima da casa).
import type { Cell, FurnitureSpot, HousePlan, Room } from './house';

export interface AnnexPlan {
  room: Room;
  floor: Cell[];
  /** Paredes novas (as da casa que já existem ficam). */
  walls: Cell[];
  windows: Cell[];
  /** Parede da casa que vira passagem para o quarto novo. */
  opening: Cell;
  bed: FurnitureSpot;
}

const N4: [number, number][] = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const SIZES: [number, number][] = [[3, 3], [3, 4], [4, 3], [4, 4]];
const k = (x: number, y: number) => `${x},${y}`;

/** `free(x, y)` diz se a célula (local) do mundo serve para construir. */
export function planAnnex(plan: HousePlan, free: (x: number, y: number) => boolean, rnd: () => number = Math.random): AnnexPlan | null {
  const floor = new Set(plan.floor.map((c) => k(c.x, c.y)));
  const walls = new Set(plan.walls.map((c) => k(c.x, c.y)));
  const blockedFloor = new Set(plan.furniture.map((f) => k(f.x, f.y)));
  for (const f of plan.furniture) {
    if (f.kind === 'bed') blockedFloor.add(k(f.x + Math.round(Math.sin(f.yaw)), f.y + Math.round(Math.cos(f.yaw))));
  }
  const doorOut = { x: 2 * plan.door.x - plan.inside.x, y: 2 * plan.door.y - plan.inside.y };
  const cands: AnnexPlan[] = [];
  for (const [w, h] of SIZES) {
    for (let ay = -h - 1; ay <= plan.h + 1; ay++) {
      for (let ax = -w - 1; ax <= plan.w + 1; ax++) {
        const a = tryAt(ax, ay, w, h);
        if (a) cands.push(a);
      }
    }
  }
  if (!cands.length) return null;
  return cands[Math.floor(rnd() * cands.length)];

  function tryAt(ax: number, ay: number, w: number, h: number): AnnexPlan | null {
    const F: Cell[] = [];
    for (let y = ay; y < ay + h; y++) for (let x = ax; x < ax + w; x++) F.push({ x, y });
    const fset = new Set(F.map((c) => k(c.x, c.y)));
    for (const c of F) if (floor.has(k(c.x, c.y)) || walls.has(k(c.x, c.y)) || !free(c.x, c.y)) return null;
    const ring: Cell[] = [];
    for (let y = ay - 1; y <= ay + h; y++) {
      for (let x = ax - 1; x <= ax + w; x++) if (!fset.has(k(x, y))) ring.push({ x, y });
    }
    for (const c of ring) if (floor.has(k(c.x, c.y))) return null;
    for (const c of [...F, ...ring]) if (c.x === doorOut.x && c.y === doorOut.y) return null;
    // Um lado inteiro do anel (sem os cantos) tem que ser parede da casa.
    const sides: { cells: Cell[]; dx: number; dy: number }[] = [
      { cells: range(ay, h).map((y) => ({ x: ax - 1, y })), dx: -1, dy: 0 },
      { cells: range(ay, h).map((y) => ({ x: ax + w, y })), dx: 1, dy: 0 },
      { cells: range(ax, w).map((x) => ({ x, y: ay - 1 })), dx: 0, dy: -1 },
      { cells: range(ax, w).map((x) => ({ x, y: ay + h })), dx: 0, dy: 1 },
    ];
    const side = sides.find((s) => s.cells.every((c) => walls.has(k(c.x, c.y))));
    if (!side) return null;
    const opening = side.cells[Math.floor(side.cells.length / 2)];
    const into = k(opening.x + side.dx, opening.y + side.dy);
    if (!floor.has(into) || blockedFloor.has(into)) return null;
    if ((opening.x === plan.door.x && opening.y === plan.door.y) || (opening.x === plan.innerDoor.x && opening.y === plan.innerDoor.y)) return null;
    const newWalls = ring.filter((c) => !walls.has(k(c.x, c.y)));
    for (const c of newWalls) if (!free(c.x, c.y)) return null;
    const entry = { x: opening.x - side.dx, y: opening.y - side.dy };
    const bed = placeBed(F, fset, ring, opening, entry);
    if (!bed) return null;
    const windows = newWalls.filter((c, i) => i % 2 === 0 && N4.filter(([dx, dy]) => fset.has(k(c.x + dx, c.y + dy))).length === 1);
    return { room: { x: ax, y: ay, w, h }, floor: F, walls: newWalls, windows, opening, bed };
  }
}

function range(a: number, n: number): number[] {
  return Array.from({ length: n }, (_, i) => a + i);
}

/** Cama encostada numa parede, longe da abertura, sem cortar o quarto. */
function placeBed(F: Cell[], fset: Set<string>, ring: Cell[], opening: Cell, entry: Cell): FurnitureSpot | null {
  const ringSet = new Set(ring.map((c) => k(c.x, c.y)));
  const far = [...F].sort((a, b) => dist(b, opening) - dist(a, opening));
  for (const c of far) {
    if (dist(c, opening) <= 1 || (c.x === entry.x && c.y === entry.y)) continue;
    for (const [dx, dy] of N4) {
      if (!ringSet.has(k(c.x + dx, c.y + dy)) || (c.x + dx === opening.x && c.y + dy === opening.y)) continue;
      const yaw = Math.atan2(-dx, -dy);
      const c2 = { x: c.x + Math.round(Math.sin(yaw)), y: c.y + Math.round(Math.cos(yaw)) };
      if (!fset.has(k(c2.x, c2.y)) || (c2.x === entry.x && c2.y === entry.y)) continue;
      if (!connected(F, new Set([k(c.x, c.y), k(c2.x, c2.y)]), entry)) continue;
      return { x: c.x, y: c.y, kind: 'bed', yaw };
    }
  }
  return null;
}

function dist(a: Cell, b: Cell) {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
}

/** O resto do chão continua ligado à entrada? */
function connected(F: Cell[], blocked: Set<string>, entry: Cell): boolean {
  const free = new Set(F.map((c) => k(c.x, c.y)).filter((s) => !blocked.has(s)));
  const seen = new Set([k(entry.x, entry.y)]);
  const stack = [entry];
  while (stack.length) {
    const c = stack.pop()!;
    for (const [dx, dy] of N4) {
      const s = k(c.x + dx, c.y + dy);
      if (!free.has(s) || seen.has(s)) continue;
      seen.add(s);
      stack.push({ x: c.x + dx, y: c.y + dy });
    }
  }
  return seen.size === free.size;
}
