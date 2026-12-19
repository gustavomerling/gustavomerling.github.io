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
  /** Chão logo dentro da porta da casa. */
  inside: Cell;
  /** Paredes de fora que viram janela na fileira de cima. */
  windows: Cell[];
  /** Móveis previstos (o humano faz depois do telhado). */
  furniture: FurnitureSpot[];
}

export type FurnitureKind = 'bed' | 'table' | 'chair' | 'chest';

export interface FurnitureSpot extends Cell {
  kind: FurnitureKind;
  /** Direção para onde o móvel "olha" (rad em torno de y; 0 = +z). Cama: travesseiro do lado oposto. */
  yaw: number;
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
  const insideDir = N4.find(([dx, dy]) => inFloor.has(key(door.x + dx, door.y + dy)))!;
  const inside = { x: door.x + insideDir[0], y: door.y + insideDir[1] };

  // Janelas: paredes de fora com um chão encostado (não cantos), longe da porta, ~1 em cada 3.
  const windows: Cell[] = [];
  const outerWall = (c: Cell) => c.x === 0 || c.y === 0 || c.x === fw - 1 || c.y === fh - 1;
  for (const w of walls) {
    if (!outerWall(w) || Math.abs(w.x - door.x) + Math.abs(w.y - door.y) < 2) continue;
    if (N4.filter(([dx, dy]) => inFloor.has(key(w.x + dx, w.y + dy))).length !== 1) continue;
    if ((w.x + w.y) % 3 === 0 && rnd() < 0.8) windows.push(w);
  }

  const furniture = planFurniture(fw, inFloor, wallSet, door, inside, innerDoor);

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
    inside,
    windows,
    furniture,
  };
}

/**
 * Móveis: cama e baú no quarto (encostados na parede, longe da porta interna), mesa e cadeira na sala.
 * Mesa, cadeira e baú bloqueiam a passagem; só ficam se o resto do chão continuar alcançável da porta.
 */
function planFurniture(
  fw: number,
  floor: Set<number>,
  walls: Set<number>,
  door: Cell,
  inside: Cell,
  innerDoor: Cell,
): FurnitureSpot[] {
  const key = (x: number, y: number) => y * fw + x;
  const cell = (k: number): Cell => ({ x: k % fw, y: Math.floor(k / fw) });
  const innerK = key(innerDoor.x, innerDoor.y);
  const insideK = key(inside.x, inside.y);
  // Sala = parte do chão ligada à porta sem passar pela porta interna; quarto = o resto.
  const living = new Set<number>();
  const stack = [insideK];
  living.add(insideK);
  while (stack.length) {
    const k = stack.pop()!;
    const { x, y } = cell(k);
    for (const [dx, dy] of N4) {
      const nk = key(x + dx, y + dy);
      if (nk === innerK || !floor.has(nk) || living.has(nk)) continue;
      living.add(nk);
      stack.push(nk);
    }
  }
  const near = (k: number, c: Cell) => {
    const p = cell(k);
    return Math.abs(p.x - c.x) + Math.abs(p.y - c.y);
  };
  const free = (k: number) => k !== innerK && near(k, innerDoor) > 1 && near(k, door) > 1;
  const wallDir = (k: number): number | null => {
    const { x, y } = cell(k);
    for (const [dx, dy] of N4) if (walls.has(key(x + dx, y + dy))) return Math.atan2(-dx, -dy); // olha para longe da parede
    return null;
  };
  const blockedSet = new Set<number>();
  const used = new Set<number>();
  // Todo chão livre continua alcançável a partir da porta?
  const connected = (extra: number, extra2 = -1) => {
    const seen = new Set<number>([insideK]);
    const st = [insideK];
    while (st.length) {
      const k = st.pop()!;
      const { x, y } = cell(k);
      for (const [dx, dy] of N4) {
        const nk = key(x + dx, y + dy);
        if (!floor.has(nk) || seen.has(nk) || blockedSet.has(nk) || nk === extra || nk === extra2) continue;
        seen.add(nk);
        st.push(nk);
      }
    }
    for (const k of floor) if (!blockedSet.has(k) && k !== extra && k !== extra2 && !seen.has(k)) return false;
    return true;
  };
  const out: FurnitureSpot[] = [];
  const place = (kind: FurnitureKind, cands: number[], blocks: boolean, yawOf: (k: number) => number | null) => {
    for (const k of cands) {
      if (used.has(k) || !free(k)) continue;
      const yaw = yawOf(k);
      if (yaw === null) continue;
      if (blocks && !connected(k)) continue;
      used.add(k);
      if (blocks) blockedSet.add(k);
      out.push({ ...cell(k), kind, yaw });
      return k;
    }
    return -1;
  };
  const bedroom = [...floor].filter((k) => !living.has(k) && k !== innerK);
  const livingList = [...living].filter((k) => k !== insideK);
  const byFar = (from: Cell) => (a: number, b: number) => near(b, from) - near(a, from);
  bedroom.sort(byFar(innerDoor));
  // Cama: duas células (cabeceira na parede, pé na célula seguinte para longe dela). Bloqueia as duas.
  for (const k of bedroom) {
    if (!free(k)) continue;
    const yaw = wallDir(k);
    if (yaw === null) continue;
    const p = cell(k);
    const k2 = key(p.x + Math.round(Math.sin(yaw)), p.y + Math.round(Math.cos(yaw)));
    if (!bedroom.includes(k2) || !free(k2) || !connected(k, k2)) continue;
    used.add(k).add(k2);
    blockedSet.add(k).add(k2);
    out.push({ ...p, kind: 'bed', yaw });
    break;
  }
  place('chest', bedroom, true, wallDir);
  // Mesa de preferência sem parede encostada; cadeira ao lado, virada para a mesa.
  livingList.sort((a, b) => (wallDir(a) === null ? 0 : 1) - (wallDir(b) === null ? 0 : 1) || byFar(door)(a, b));
  const table = place('table', livingList, true, () => 0);
  if (table >= 0) {
    const t = cell(table);
    const around = N4.map(([dx, dy]) => key(t.x + dx, t.y + dy)).filter((k) => floor.has(k));
    place('chair', around, true, (k) => {
      const p = cell(k);
      return Math.atan2(t.x - p.x, t.y - p.y);
    });
  }
  return out;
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
