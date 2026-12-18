// Planta de casa procedural: uma ou duas salas retangulares unidas em formato reto, L ou T.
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
  /** Células de chão (madeira). */
  floor: Cell[];
  /** Células de parede (anel em volta do chão). */
  walls: Cell[];
  /** Célula da porta: uma parede com chão de um lado e fora da casa do outro. */
  door: Cell;
}

/** Tamanhos de sala (largura x altura do chão). Cada sala pode ser girada. */
const ROOM_SIZES: [number, number][] = [
  [3, 4],
  [4, 5],
  [5, 6],
];

const SHAPES: HouseShape[] = ['reta', 'L', 'T'];

/** Gera uma planta nova. Refaz se não achar lugar para a porta (não deve acontecer). */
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
  const inFloor = new Set<number>();
  const key = (x: number, y: number) => y * fw + x;
  for (const r of rooms) {
    for (let dy = 0; dy < r.h; dy++) {
      for (let dx = 0; dx < r.w; dx++) {
        inFloor.add(key(r.x - minX + dx + 1, r.y - minY + dy + 1));
      }
    }
  }
  const floor: Cell[] = [];
  for (const k of inFloor) floor.push({ x: k % fw, y: Math.floor(k / fw) });

  const walls: Cell[] = [];
  const wallSet = new Set<number>();
  const n4: [number, number][] = [[1, 0], [-1, 0], [0, 1], [0, -1]];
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

  // Porta: parede com exatamente um vizinho de chão (lado de dentro) e, do outro lado, espaço livre (lado de fora).
  const doors: Cell[] = [];
  for (const w of walls) {
    const inside = n4.filter(([dx, dy]) => inFloor.has(key(w.x + dx, w.y + dy)));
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
    rooms: rooms.map((r) => ({ x: r.x - minX + 1, y: r.y - minY + 1, w: r.w, h: r.h })),
    floor,
    walls,
    door,
  };
}
