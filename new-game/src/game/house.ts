// Planta de casa procedural: uma ou duas salas retangulares unidas em formato reto, L ou T.
// Dentro sempre há um quarto: um divisor (parede) corta uma sala com uma porta interna.
// Coordenadas locais: a planta inteira (paredes incluídas) vai de (0,0) a (w-1,h-1).

export interface Cell {
  x: number;
  y: number;
}

export type HouseShape = 'reta' | 'L' | 'T';

export interface Room extends Cell {
  w: number;
  h: number;
}

export interface HousePlan {
  shape: HouseShape;
  /** Tamanho da planta com as paredes (chão + anel de parede). */
  w: number;
  h: number;
  /** Salas (só o chão, sem parede). */
  rooms: Room[];
  /** Células de chão (madeira), inclui a porta interna. */
  floor: Cell[];
  /** Células de parede (anel em volta do chão e o divisor do quarto). */
  walls: Cell[];
  /** Porta da casa (para fora): uma parede com chão de um lado e fora da casa do outro. */
  door: Cell;
  /** Porta interna: a abertura no divisor que dá para o quarto. */
  innerDoor: Cell;
}

/** Tamanhos de sala (largura x altura do chão). Cada sala pode ser girada. */
const ROOM_SIZES: [number, number][] = [
  [3, 4],
  [4, 5],
  [5, 6],
];

const SHAPES: HouseShape[] = ['reta', 'L', 'T'];
const N4: [number, number][] = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const MIN_BEDROOM = 6;

/** Gera uma planta nova. Refaz se não achar lugar para a porta ou para o quarto (não deve acontecer). */
export function generateHousePlan(rnd: () => number = Math.random): HousePlan {
  const pick = () => {
    const [a, b] = ROOM_SIZES[Math.floor(rnd() * ROOM_SIZES.length)];
    return rnd() < 0.5 ? { w: a, h: b } : { w: b, h: a };
  };
  const shape = SHAPES[Math.floor(rnd() * SHAPES.length)];
  const a = pick();
  const rooms: Room[] = [{ x: 0, y: 0, w: a.w, h: a.h }];
  if (shape === 'L') {
    // Segunda sala encostada na lateral direita, alinhada pela base: forma um L.
    const b = pick();
    rooms.push({ x: a.w, y: a.h - b.h, w: b.w, h: b.h });
  } else if (shape === 'T') {
    // Segunda sala embaixo da primeira, centralizada: forma um T.
    const b = pick();
    rooms.push({ x: Math.floor((a.w - b.w) / 2), y: a.h, w: b.w, h: b.h });
  }

  // Normaliza para começar em (0,0) e depois acrescenta o anel de parede.
  const minX = Math.min(...rooms.map((r) => r.x));
  const minY = Math.min(...rooms.map((r) => r.y));
  const maxX = Math.max(...rooms.map((r) => r.x + r.w));
  const maxY = Math.max(...rooms.map((r) => r.y + r.h));
  const fw = maxX - minX + 2;
  const fh = maxY - minY + 2;
  const key = (x: number, y: number) => y * fw + x;
  // Coordenadas de sala -> coordenadas da planta (com a borda de parede).
  const toPlan = (x: number, y: number): Cell => ({ x: x - minX + 1, y: y - minY + 1 });
  const floorSet = new Set<number>();
  for (const r of rooms) {
    for (let dy = 0; dy < r.h; dy++) {
      for (let dx = 0; dx < r.w; dx++) {
        const p = toPlan(r.x + dx, r.y + dy);
        floorSet.add(key(p.x, p.y));
      }
    }
  }

  // Quarto: um divisor (linha de paredes) atravessa uma sala, com pelo menos 2 de cada lado.
  // Vale se cortar a casa em exatamente duas partes, com o menor lado de tamanho MIN_BEDROOM.
  const cands: Cell[][] = [];
  for (const r of rooms) {
    for (let c = r.x + 2; c <= r.x + r.w - 3; c++) {
      const cells: Cell[] = [];
      for (let y = r.y; y < r.y + r.h; y++) cells.push(toPlan(c, y));
      cands.push(cells);
    }
    for (let row = r.y + 2; row <= r.y + r.h - 3; row++) {
      const cells: Cell[] = [];
      for (let x = r.x; x < r.x + r.w; x++) cells.push(toPlan(x, row));
      cands.push(cells);
    }
  }
  // Ordem aleatória dos divisores.
  for (let i = cands.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [cands[i], cands[j]] = [cands[j], cands[i]];
  }
  let rest: Set<number> | null = null;
  let partition: Cell[] = [];
  for (const cells of cands) {
    const cut = new Set(cells.map((c) => key(c.x, c.y)));
    const left = new Set([...floorSet].filter((k) => !cut.has(k)));
    const sizes = componentSizes(left, fw, fh);
    if (sizes.length !== 2 || sizes[0] < MIN_BEDROOM || sizes[1] < MIN_BEDROOM) continue;
    rest = left;
    partition = cells;
    break;
  }
  if (!rest) return generateHousePlan(rnd);

  // Porta interna: uma célula do divisor (não a das pontas, que encostam na parede de fora).
  const innerDoor = partition[1 + Math.floor(rnd() * (partition.length - 2))];
  const inFloor = new Set<number>(rest);
  inFloor.add(key(innerDoor.x, innerDoor.y));

  const floor: Cell[] = [];
  for (const k of inFloor) floor.push({ x: k % fw, y: Math.floor(k / fw) });

  // Paredes: todo vazio que encosta no chão (inclui o divisor, menos a porta interna).
  const walls: Cell[] = [];
  const wallSet = new Set<number>();
  for (let y = 0; y < fh; y++) {
    for (let x = 0; x < fw; x++) {
      if (inFloor.has(key(x, y))) continue;
      let touch = false;
      for (let dy = -1; dy <= 1 && !touch; dy++) {
        for (let dx = -1; dx <= 1 && !touch; dx++) {
          if ((dx || dy) && inFloor.has(key(x + dx, y + dy))) touch = true;
        }
      }
      if (touch) {
        walls.push({ x, y });
        wallSet.add(key(x, y));
      }
    }
  }

  // Porta da casa: parede com exatamente um vizinho de chão (lado de dentro) e, do outro lado, espaço livre (lado de fora).
  const doors: Cell[] = [];
  for (const w of walls) {
    const inside = N4.filter(([dx, dy]) => inFloor.has(key(w.x + dx, w.y + dy)));
    if (inside.length !== 1) continue;
    const [dx, dy] = inside[0];
    const ox = w.x - dx;
    const oy = w.y - dy;
    if (ox < 0 || oy < 0 || ox >= fw || oy >= fh) continue;
    const o = key(ox, oy);
    if (inFloor.has(o) || wallSet.has(o)) continue;
    doors.push(w);
  }
  if (doors.length === 0) return generateHousePlan(rnd);
  const door = doors[Math.floor(rnd() * doors.length)];

  return {
    shape,
    w: fw,
    h: fh,
    rooms: rooms.map((r) => {
      const p = toPlan(r.x, r.y);
      return { x: p.x, y: p.y, w: r.w, h: r.h };
    }),
    floor,
    walls,
    door,
    innerDoor,
  };
}

/** Tamanhos das partes de chão ligadas entre si (4 vizinhos). */
function componentSizes(cells: Set<number>, fw: number, fh: number): number[] {
  const sizes: number[] = [];
  const seen = new Set<number>();
  for (const s of cells) {
    if (seen.has(s)) continue;
    seen.add(s);
    const stack = [s];
    let size = 0;
    while (stack.length) {
      const k = stack.pop()!;
      size++;
      const x = k % fw;
      const y = Math.floor(k / fw);
      for (const [dx, dy] of N4) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= fw || ny >= fh) continue;
        const nk = ny * fw + nx;
        if (cells.has(nk) && !seen.has(nk)) {
          seen.add(nk);
          stack.push(nk);
        }
      }
    }
    sizes.push(size);
  }
  return sizes;
}
