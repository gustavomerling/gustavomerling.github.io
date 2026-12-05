/**
 * Planta da dungeon (só dados, sem tocar no mundo): salas a partir dos moldes
 * de templates.ts, corredores por BFS ligando as BOCAS das salas, níveis com
 * rampas contínuas, soleiras (portas/arcos), escada em caracol, piscinas,
 * tetos e temas de cada sala. build.ts transforma isso em blocos e
 * decorate.ts em tochas/móveis/objetos.
 */

import { createRng, int, key, pick, unkey } from './rng'
import { randomTemplate, rectTemplate, SIDES, sideDir, type Port, type RoomShape, type RoomTemplate, type Side, type XZ } from './templates'

/**
 * Chão de uma célula: sala (com o id) ou corredor (com a máscara de aberturas).
 * `h` é a altura do piso em MEIOS-BLOCOS (0 = topo em y 0); `ceil` é o y do
 * bloco de teto (o vão livre vai do piso até `ceil`).
 */
export type FloorCell =
  | { kind: 'room'; room: number; h: number; ceil: number; pool?: boolean }
  | { kind: 'corridor'; mask: number; h: number; ceil: number }

export type RoomTheme = 'entrance' | 'treasure' | 'storage' | 'dining' | 'library' | 'barracks' | 'crypt' | 'shrine' | 'flooded' | 'empty'

export interface DungeonRoom {
  id: number
  /** Canto mínimo do retângulo do molde. */
  x: number
  z: number
  w: number
  d: number
  /** Nível da sala (0..2); cada nível tem 2 blocos. */
  level: number
  /** y do topo do piso (= level × 2). */
  floorY: number
  shape: RoomShape
  rot: number
  mirror: boolean
  /** Pé-direito livre em blocos. */
  ceiling: number
  theme: RoomTheme
  /** Células de chão (mundo). */
  cells: XZ[]
  /** Bocas (mundo): célula de chão da borda + lado para fora. */
  ports: Port[]
  pillars: XZ[]
  pools: XZ[]
  alcoves: XZ[]
}

/**
 * Soleira: célula de corredor colada na sala (fica na linha da parede).
 * `x,z` = soleira; `inner` = célula da sala logo dentro; `side` = lado da sala.
 */
export interface Door {
  x: number
  z: number
  room: number
  side: Side
  inner: XZ
  /** Porta de madeira, grade de ferro ou arco aberto. */
  kind: 'door' | 'gate' | 'arch'
  /** y do piso da soleira (inteiro). */
  y: number
}

/** Escada em caracol: 5×5 células, base/topo em meios-blocos. */
export interface Stair {
  x: number
  z: number
  room: number
  base: number
  top: number
}

/** Bacia rebaixada para receber água depois. */
export interface Pool {
  room: number
  cells: XZ[]
  /** Altura sugerida da superfície da água (mundo). */
  surface: number
  /** Fundo mais baixo (mundo). */
  bottom: number
}

export interface DungeonLayout {
  seed: number
  spawn: { x: number; z: number }
  bounds: { x0: number; x1: number; z0: number; z1: number }
  rooms: DungeonRoom[]
  cells: Map<string, FloorCell>
  doors: Door[]
  stairs: Stair[]
  pools: Pool[]
  /** Pontas de corredor sem saída. */
  deadEnds: XZ[]
  /** Montes de entulho (células de corredor planas). */
  rubble: XZ[]
  /** Sala do tesouro (a mais longe da entrada). */
  treasureRoom: number
}

export interface DungeonOptions {
  seed?: number
  /** Ponto de nascimento: a sala de entrada é montada em volta dele. */
  spawn?: { x: number; z: number }
  /** Área onde as salas podem ser colocadas. */
  area?: { x0: number; x1: number; z0: number; z1: number }
}

/** Área padrão: um quadrado de 64×64 em volta da origem. */
const AREA = { x0: -32, x1: 32, z0: -32, z1: 32 }

/** Altura de um nível em meios-blocos (2 blocos). */
export const LEVEL = 4
/** Nível máximo acima da entrada. */
const MAX_LEVEL = 2
/** Lado do poço da escada em caracol. */
export const STAIR = 5
/** Degraus até o patamar da escada (8 × 0,5 bloco = 2 níveis). */
export const STAIR_STEPS = 8
/** Pé-direito dos corredores (acima do ponto mais alto do chão em volta). */
const CORRIDOR_CLEAR = 3
/** Vão das soleiras: a porta tem 2 blocos; em cima vai a verga. */
const DOOR_CLEAR = 2
/** Folga entre retângulos de salas: parede + corredor + parede. */
const ROOM_GAP = 3

interface Rect {
  x0: number
  x1: number
  z0: number
  z1: number
}

const overlaps = (a: Rect, b: Rect) => a.x0 < b.x1 && b.x0 < a.x1 && a.z0 < b.z1 && b.z0 < a.z1

const NEIGHBORS8: readonly XZ[] = [
  [-1, -1],
  [0, -1],
  [1, -1],
  [-1, 0],
  [1, 0],
  [-1, 1],
  [0, 1],
  [1, 1],
]

/**
 * Altura (mundo) do canto (cx, cz): média das células em volta, em meios-blocos → blocos.
 * Piscina só faz média com piscina (e chão seco com chão seco): a borda da
 * bacia vira um degrau de verdade em vez de rampa.
 */
export function cornerHeight(cells: Map<string, FloorCell>, cx: number, cz: number, pool = false): number {
  let sum = 0
  let count = 0
  for (const [dx, dz] of [
    [-1, -1],
    [0, -1],
    [-1, 0],
    [0, 0],
  ] as const) {
    const cell = cells.get(key(cx + dx, cz + dz))
    if (!cell || isPool(cell) !== pool) continue
    sum += cell.h
    count++
  }
  return count ? (sum / count) * 0.5 : 0
}

export const isPool = (c: FloorCell) => c.kind === 'room' && !!c.pool

/** Cantos (mundo) do topo da célula: [x0z0, x1z0, x1z1, x0z1]. */
export function cellCorners(cells: Map<string, FloorCell>, x: number, z: number): [number, number, number, number] {
  const pool = isPool(cells.get(key(x, z))!)
  return [cornerHeight(cells, x, z, pool), cornerHeight(cells, x + 1, z, pool), cornerHeight(cells, x + 1, z + 1, pool), cornerHeight(cells, x, z + 1, pool)]
}

/** Sorteia a planta: salas dos moldes, corredores ligando as bocas, níveis, escada, tetos e temas. */
export function generateDungeon(o: DungeonOptions = {}): DungeonLayout {
  const seed = o.seed ?? Math.floor(Math.random() * 0xffffffff)
  const spawn = o.spawn ?? { x: 0, z: 4 }
  const area = o.area ?? AREA
  const r = createRng(seed)
  const cells = new Map<string, FloorCell>()
  let rooms: DungeonRoom[] = []
  const empty = (): DungeonLayout => ({
    seed,
    spawn,
    bounds: { ...area },
    rooms: [],
    cells: new Map(),
    doors: [],
    stairs: [],
    pools: [],
    deadEnds: [],
    rubble: [],
    treasureRoom: -1,
  })

  // Paredes precisam de 1 célula de folga dentro da área
  const inArea = (x: number, z: number) => x > area.x0 && x < area.x1 - 1 && z > area.z0 && z < area.z1 - 1
  const rectOf = (room: { x: number; z: number; w: number; d: number }, margin = 0): Rect => ({
    x0: room.x - margin,
    x1: room.x + room.w + margin,
    z0: room.z - margin,
    z1: room.z + room.d + margin,
  })

  /** Encaixa um molde se o retângulo (com folga) e as células estiverem livres. */
  const place = (t: RoomTemplate, x0: number, z0: number): DungeonRoom | null => {
    const rect = rectOf({ x: x0, z: z0, w: t.w, d: t.d })
    if (rooms.some((room) => overlaps(rect, rectOf(room, ROOM_GAP)))) return null
    for (const [x, z] of t.cells) if (!inArea(x0 + x, z0 + z) || cells.has(key(x0 + x, z0 + z))) return null
    const id = rooms.length
    const room: DungeonRoom = {
      id,
      x: x0,
      z: z0,
      w: t.w,
      d: t.d,
      level: 0,
      floorY: 0,
      shape: t.shape,
      rot: t.rot,
      mirror: t.mirror,
      ceiling: t.ceiling,
      theme: 'empty',
      cells: t.cells.map(([x, z]) => [x0 + x, z0 + z]),
      ports: t.ports.map((p) => ({ x: x0 + p.x, z: z0 + p.z, side: p.side })),
      pillars: t.pillars.map(([x, z]) => [x0 + x, z0 + z]),
      pools: t.pools.map(([x, z]) => [x0 + x, z0 + z]),
      alcoves: t.alcoves.map(([x, z]) => [x0 + x, z0 + z]),
    }
    for (const [x, z] of room.cells) cells.set(key(x, z), { kind: 'room', room: id, h: 0, ceil: 0 })
    rooms.push(room)
    return room
  }

  // Sala de entrada em volta do spawn (13×13: o spawn fica no centro, com
  // espaço para a escada em caracol e uma borda de folga em volta dela).
  const entrance = place(rectTemplate(13, 13, false), spawn.x - 6, spawn.z - 6)
  // Área pequena demais para a entrada: devolve um layout vazio em vez de quebrar.
  if (!entrance) return empty()
  entrance.theme = 'entrance'

  // Salas: moldes variados, girados/espelhados, com folga para corredor + paredes.
  const wanted = int(r, 9, 13)
  for (let n = 0; rooms.length < wanted && n < wanted * 3; n++) {
    let placed = false
    for (let attempt = 0; attempt < 60 && !placed; attempt++) {
      const t = randomTemplate(r)
      const x = int(r, area.x0 + 1, area.x1 - 1 - t.w)
      const z = int(r, area.z0 + 1, area.z1 - 1 - t.d)
      placed = place(t, x, z) !== null
    }
  }

  // Células proibidas para corredor: o anel de parede em volta das salas
  // (senão o corredor abriria um buraco na parede). As bocas são exceção.
  const ring = new Set<string>()
  const exits = new Map<string, Port>()
  const rebuildRing = () => {
    ring.clear()
    exits.clear()
    for (const room of rooms) {
      for (const [x, z] of room.cells)
        for (const [dx, dz] of NEIGHBORS8) {
          const k = key(x + dx, z + dz)
          if (cells.get(k)?.kind !== 'room') ring.add(k)
        }
      for (const p of room.ports) {
        const s = sideDir(p.side)
        exits.set(key(p.x + s.dx, p.z + s.dz), p)
      }
    }
  }
  rebuildRing()

  const center = (room: DungeonRoom) => ({ x: room.x + room.w / 2, z: room.z + room.d / 2 })
  const distance = (a: DungeonRoom, b: DungeonRoom) => Math.hypot(center(a).x - center(b).x, center(a).z - center(b).z)
  const exitOf = (p: Port): XZ => {
    const s = sideDir(p.side)
    return [p.x + s.dx, p.z + s.dz]
  }

  // --- Ligações entre salas ---
  // Árvore geradora mínima (todo mundo alcança a entrada) + alguns atalhos (laços).
  const edges: [DungeonRoom, DungeonRoom][] = []
  const inTree = new Set<DungeonRoom>([entrance])
  while (inTree.size < rooms.length) {
    let best: [DungeonRoom, DungeonRoom, number] | null = null
    for (const a of inTree)
      for (const b of rooms) {
        if (inTree.has(b)) continue
        const d = distance(a, b)
        if (!best || d < best[2]) best = [a, b, d]
      }
    if (!best) break
    edges.push([best[0], best[1]])
    inTree.add(best[1])
  }
  for (const room of rooms) {
    if (r() >= 0.3) continue
    const other = pick(r, rooms)
    if (other !== room) edges.push([room, other])
  }

  /** Célula livre para corredor (fora de salas, do anel de parede e das bocas alheias). */
  const walkable = (x: number, z: number, allow: Set<string>) => {
    if (!inArea(x, z)) return false
    const k = key(x, z)
    if (allow.has(k)) return true
    const c = cells.get(k)
    if (c?.kind === 'room') return false
    return !ring.has(k)
  }

  /** Caminho mais curto entre duas células (BFS) passando só por células livres/corredores. */
  const findPath = (start: XZ, end: XZ, allow: Set<string>): XZ[] | null => {
    const sk = key(start[0], start[1])
    const ek = key(end[0], end[1])
    const prev = new Map<string, string | null>([[sk, null]])
    const queue: XZ[] = [start]
    for (let i = 0; i < queue.length; i++) {
      const [px, pz] = queue[i]
      if (px === end[0] && pz === end[1]) break
      for (const s of SIDES) {
        const nx = px + s.dx
        const nz = pz + s.dz
        const k = key(nx, nz)
        if (prev.has(k) || !walkable(nx, nz, allow)) continue
        prev.set(k, key(px, pz))
        queue.push([nx, nz])
      }
    }
    if (!prev.has(ek)) return null
    const out: XZ[] = []
    let k: string | null = ek
    while (k) {
      out.push(unkey(k))
      k = prev.get(k) ?? null
    }
    return out.reverse()
  }

  const carve = (x: number, z: number) => {
    if (!cells.has(key(x, z))) cells.set(key(x, z), { kind: 'corridor', mask: 0, h: 0, ceil: 0 })
  }

  /** Bocas de `a` ordenadas pela distância até `b`. */
  const portsTowards = (a: DungeonRoom, b: DungeonRoom) => {
    const c = center(b)
    return [...a.ports].sort((p, q) => {
      const [px, pz] = exitOf(p)
      const [qx, qz] = exitOf(q)
      return Math.hypot(px - c.x, pz - c.z) - Math.hypot(qx - c.x, qz - c.z)
    })
  }

  /** Liga duas salas por um corredor entre bocas (tenta os pares mais próximos primeiro). */
  const connect = (a: DungeonRoom, b: DungeonRoom): boolean => {
    const pas = portsTowards(a, b).slice(0, 3)
    const pbs = portsTowards(b, a).slice(0, 3)
    for (const pa of pas)
      for (const pb of pbs) {
        const start = exitOf(pa)
        const end = exitOf(pb)
        const allow = new Set([key(start[0], start[1]), key(end[0], end[1])])
        const path = findPath(start, end, allow)
        if (!path) continue
        for (const [x, z] of path) carve(x, z)
        // Às vezes o corredor tem 2 de largura (menos nas pontas, onde fica a soleira)
        if (r() < 0.22 && path.length > 6) {
          const side = r() < 0.5 ? 1 : -1
          for (let i = 2; i < path.length - 2; i++) {
            const [x, z] = path[i]
            const [nx, nz] = path[i + 1]
            const dx = nx - x
            const dz = nz - z
            // Perpendicular à direção do passo
            const wx = x - dz * side
            const wz = z + dx * side
            if (walkable(wx, wz, new Set()) && !exits.has(key(wx, wz))) carve(wx, wz)
          }
        }
        return true
      }
    return false
  }

  // Bocas alheias também são proibidas (senão um corredor passaria rente à porta de outra sala)
  for (const k of exits.keys()) ring.add(k)
  for (const [a, b] of edges) connect(a, b)

  /** Salas alcançáveis a partir do spawn andando pelo chão. */
  const reachable = (): Set<number> => {
    const start = key(spawn.x, spawn.z)
    const seen = new Set<string>([start])
    const queue = [start]
    const found = new Set<number>()
    for (let i = 0; i < queue.length; i++) {
      const k = queue[i]
      const cell = cells.get(k)
      if (!cell) continue
      if (cell.kind === 'room') found.add(cell.room)
      const [x, z] = unkey(k)
      for (const s of SIDES) {
        const nk = key(x + s.dx, z + s.dz)
        if (seen.has(nk) || !cells.has(nk)) continue
        seen.add(nk)
        queue.push(nk)
      }
    }
    return found
  }

  // Conserta salas ilhadas (caminho bloqueado por outra): tenta as alcançáveis mais próximas.
  for (let guard = 0; guard < rooms.length * 2; guard++) {
    const seen = reachable()
    const missing = rooms.find((room) => room.cells.length && !seen.has(room.id))
    if (!missing) break
    const targets = rooms.filter((room) => seen.has(room.id)).sort((a, b) => distance(missing, a) - distance(missing, b))
    if (!targets.slice(0, 4).some((t) => connect(missing, t))) {
      // Sem jeito: a sala sai do mapa (melhor que uma caixa fechada)
      for (const [x, z] of missing.cells) cells.delete(key(x, z))
      missing.cells = []
    }
  }
  // Renumera as salas que ficaram
  {
    const seen = reachable()
    const keep = rooms.filter((room) => room.cells.length && seen.has(room.id))
    for (const room of rooms) if (!keep.includes(room)) for (const [x, z] of room.cells) cells.delete(key(x, z))
    const remap = new Map(keep.map((room, i) => [room.id, i]))
    for (const c of cells.values()) if (c.kind === 'room') c.room = remap.get(c.room)!
    keep.forEach((room, i) => (room.id = i))
    rooms = keep
    // Corredores que só levavam a salas removidas continuam (viram becos)
    const seenCells = new Set<string>()
    const queue = [key(spawn.x, spawn.z)]
    seenCells.add(queue[0])
    for (let i = 0; i < queue.length; i++) {
      const [x, z] = unkey(queue[i])
      for (const s of SIDES) {
        const nk = key(x + s.dx, z + s.dz)
        if (seenCells.has(nk) || !cells.has(nk)) continue
        seenCells.add(nk)
        queue.push(nk)
      }
    }
    for (const k of [...cells.keys()]) if (!seenCells.has(k)) cells.delete(k)
    rebuildRing()
    for (const k of exits.keys()) ring.add(k)
  }

  // Galhos: becos sem saída e laços (quando o galho esbarra noutro corredor).
  const corridorKeys = [...cells].filter(([, c]) => c.kind === 'corridor').map(([k]) => k)
  const branches = int(r, 8, 16)
  for (let i = 0; i < branches && corridorKeys.length; i++) {
    let [x, z] = unkey(corridorKeys[Math.floor(r() * corridorKeys.length)])
    let dir = pick(r, SIDES)
    const len = int(r, 3, 10)
    let fresh = 0
    for (let step = 0; step < len; step++) {
      if (r() < 0.3) dir = pick(r, SIDES)
      const nx = x + dir.dx
      const nz = z + dir.dz
      if (!walkable(nx, nz, new Set())) break
      const had = cells.has(key(nx, nz))
      // Esbarrou noutro corredor depois de cavar um trecho: laço fechado, para aqui
      if (had && fresh > 2) break
      if (!had) {
        carve(nx, nz)
        fresh++
      }
      x = nx
      z = nz
    }
  }

  // Máscara de aberturas de cada peça de corredor (o "encaixe" com os vizinhos).
  for (const [k, cell] of cells) {
    if (cell.kind !== 'corridor') continue
    const [x, z] = unkey(k)
    let mask = 0
    for (const s of SIDES) if (cells.has(key(x + s.dx, z + s.dz))) mask |= s.bit
    cell.mask = mask
  }
  const deadEnds: XZ[] = []
  for (const [k, cell] of cells) if (cell.kind === 'corridor' && [1, 2, 4, 8].includes(cell.mask)) deadEnds.push(unkey(k))

  // Soleiras: cada célula de corredor colada (4-vizinha) numa sala.
  const doors: Door[] = []
  for (const room of rooms)
    for (const [x, z] of room.cells)
      for (const s of SIDES) {
        const tx = x + s.dx
        const tz = z + s.dz
        if (cells.get(key(tx, tz))?.kind === 'corridor') doors.push({ x: tx, z: tz, room: room.id, side: s.side, inner: [x, z], kind: 'arch', y: 0 })
      }

  // --- Níveis e rampas ---
  const keys = [...cells.keys()]
  const indexOf = new Map(keys.map((k, i) => [k, i]))
  const n = keys.length
  const adj: number[][] = keys.map((k) => {
    const [x, z] = unkey(k)
    const out: number[] = []
    for (const s of SIDES) {
      const j = indexOf.get(key(x + s.dx, z + s.dz))
      if (j !== undefined) out.push(j)
    }
    return out
  })
  // Células "presas" no nível de cada sala: a sala, a soleira e a célula logo
  // depois dela (a porta fica num trecho plano; a rampa começa depois).
  const pinnedBy = new Map<number, number>()
  const pinned: number[][] = rooms.map((room) => room.cells.map(([x, z]) => indexOf.get(key(x, z))!))
  for (const room of rooms) for (const i of pinned[room.id]) pinnedBy.set(i, room.id)
  for (const door of doors) {
    const s = sideDir(door.side)
    for (const [x, z] of [
      [door.x, door.z],
      [door.x + s.dx, door.z + s.dz],
    ]) {
      const i = indexOf.get(key(x, z))
      if (i === undefined || pinnedBy.has(i)) continue
      pinnedBy.set(i, door.room)
      pinned[door.room].push(i)
    }
  }

  // Distância entre salas pelo chão (para saber quanto de rampa cabe) e
  // distância de cada sala a cada célula (campo de alturas).
  const roomDist: number[][] = rooms.map(() => new Array(rooms.length).fill(Infinity))
  const dists: Int32Array[] = []
  for (const room of rooms) {
    const dist = new Int32Array(n).fill(-1)
    const queue: number[] = []
    for (const i of pinned[room.id]) {
      dist[i] = 0
      queue.push(i)
    }
    for (let qi = 0; qi < queue.length; qi++) {
      const i = queue[qi]
      for (const j of adj[i])
        if (dist[j] < 0) {
          dist[j] = dist[i] + 1
          queue.push(j)
        }
    }
    dists[room.id] = dist
    for (const other of rooms) {
      let best = Infinity
      for (const i of pinned[other.id]) if (dist[i] >= 0) best = Math.min(best, dist[i])
      roomDist[room.id][other.id] = best
    }
  }

  // Níveis aleatórios, mas SEMPRE viáveis: a diferença entre duas salas não
  // pode passar do que a distância entre elas comporta de rampa (1 meio-bloco
  // por célula). A entrada fica no nível 0.
  const levels = rooms.map((room) => (room.id === 0 ? 0 : int(r, 0, MAX_LEVEL)))
  for (let iter = 0; iter < 100; iter++) {
    let changed = false
    for (let a = 0; a < rooms.length; a++)
      for (let b = a + 1; b < rooms.length; b++) {
        const d = roomDist[a][b]
        if (!Number.isFinite(d)) continue
        const cap = Math.floor(d / LEVEL)
        if (a === 0) {
          if (levels[b] > cap) {
            levels[b] = cap
            changed = true
          }
        } else if (levels[a] - levels[b] > cap) {
          levels[a] = levels[b] + cap
          changed = true
        } else if (levels[b] - levels[a] > cap) {
          levels[b] = levels[a] + cap
          changed = true
        }
      }
    levels[0] = 0
    if (!changed) break
  }
  for (const room of rooms) {
    room.level = levels[room.id]
    room.floorY = (room.level * LEVEL) / 2
  }

  // Altura de cada célula: entre o "teto" (sala mais próxima em cima) e o
  // "piso" (sala mais próxima embaixo), a média dá uma rampa contínua que
  // nunca passa de 1 meio-bloco entre vizinhos.
  for (let i = 0; i < n; i++) {
    let upper = Infinity
    let lower = -Infinity
    for (const room of rooms) {
      const d = dists[room.id][i]
      if (d < 0) continue
      const h = room.level * LEVEL
      upper = Math.min(upper, h + d)
      lower = Math.max(lower, h - d)
    }
    cells.get(keys[i])!.h = upper <= lower ? upper : Math.round((upper + lower) / 2)
  }
  // Salas (e soleiras) ficam planas no nível delas.
  for (const room of rooms) for (const i of pinned[room.id]) cells.get(keys[i])!.h = room.level * LEVEL

  // Rede de segurança: nenhum degrau maior que 1 meio-bloco.
  for (let iter = 0; iter < 60; iter++) {
    let changed = false
    for (let i = 0; i < n; i++) {
      const hi = cells.get(keys[i])!.h
      for (const j of adj[i]) {
        const hj = cells.get(keys[j])!.h
        if (hi > hj + 1) {
          cells.get(keys[i])!.h = hj + 1
          changed = true
        } else if (hj > hi + 1) {
          cells.get(keys[j])!.h = hi + 1
          changed = true
        }
      }
    }
    if (!changed) break
  }

  // --- Piscinas: bacia rebaixada (borda rasa, meio fundo) ---
  const pools: Pool[] = []
  for (const room of rooms) {
    if (!room.pools.length) continue
    const set = new Set(room.pools.map(([x, z]) => key(x, z)))
    const base = room.level * LEVEL
    // Distância até o chão seco: 1 = borda, 2 = fundo, 3+ = mais fundo
    let bottom = base
    for (const [x, z] of room.pools) {
      let ring = 99
      for (let dz = -3; dz <= 3; dz++)
        for (let dx = -3; dx <= 3; dx++) if (!set.has(key(x + dx, z + dz))) ring = Math.min(ring, Math.max(Math.abs(dx), Math.abs(dz)))
      const depth = ring <= 1 ? 1 : ring === 2 ? 3 : 4
      const cell = cells.get(key(x, z))!
      if (cell.kind === 'room') cell.pool = true
      cell.h = base - depth
      bottom = Math.min(bottom, cell.h)
    }
    pools.push({ room: room.id, cells: room.pools, surface: room.floorY - 0.2, bottom: bottom * 0.5 })
  }

  // --- Soleiras: porta, grade ou arco ---
  // Só vira porta se a soleira for plana, tiver parede dos dois lados e
  // corredor do outro lado (corredor de 2 de largura fica com arco).
  const doorFits = (door: Door) => {
    const room = rooms[door.room]
    const s = sideDir(door.side)
    const sideways = cells.has(key(door.x - s.dz, door.z + s.dx)) || cells.has(key(door.x + s.dz, door.z - s.dx))
    const beyond = cells.get(key(door.x + s.dx, door.z + s.dz))
    if (sideways || !beyond || beyond.kind !== 'corridor') return false
    return cellCorners(cells, door.x, door.z).every((h) => Math.abs(h - room.floorY) < 1e-6)
  }
  for (const door of doors) {
    door.y = rooms[door.room].floorY
    if (doorFits(door)) door.kind = r() < 0.55 ? 'door' : 'arch'
  }

  // --- Escada em caracol ---
  // No salão de entrada e, se couber, numa sala retangular grande. O poço
  // 5×5 não pode tapar a entrada das portas nem o ponto de nascimento.
  const stairs: Stair[] = []
  const keepOut = new Set<string>()
  // Entrada de cada porta: a célula logo dentro e a seguinte ficam livres
  for (const door of doors) {
    const s = sideDir(door.side)
    keepOut.add(key(door.inner[0], door.inner[1]))
    keepOut.add(key(door.inner[0] - s.dx, door.inner[1] - s.dz))
  }
  // O jogador nasce na quina entre 4 células (x, z inteiros): elas ficam livres
  for (let dz = -1; dz <= 0; dz++) for (let dx = -1; dx <= 0; dx++) keepOut.add(key(spawn.x + dx, spawn.z + dz))
  const stairFits = (room: DungeonRoom, sx: number, sz: number) => {
    for (let x = sx; x < sx + STAIR; x++)
      for (let z = sz; z < sz + STAIR; z++) {
        const c = cells.get(key(x, z))
        if (keepOut.has(key(x, z)) || c?.kind !== 'room' || c.room !== room.id || c.pool) return false
      }
    return true
  }
  const stairCorner = (room: DungeonRoom): XZ | null => {
    const corners: XZ[] = [
      [room.x + 1, room.z + 1],
      [room.x + room.w - STAIR - 1, room.z + 1],
      [room.x + 1, room.z + room.d - STAIR - 1],
      [room.x + room.w - STAIR - 1, room.z + room.d - STAIR - 1],
    ]
    return corners.find(([sx, sz]) => stairFits(room, sx, sz)) ?? null
  }
  const stairRooms = [rooms[0], ...rooms.filter((room) => room.id !== 0 && room.shape === 'rect' && room.w >= STAIR + 2 && room.d >= STAIR + 2).slice(0, 1)]
  for (const room of stairRooms) {
    if (room.w < STAIR + 2 || room.d < STAIR + 2) continue
    const at = stairCorner(room)
    if (!at) continue
    stairs.push({ x: at[0], z: at[1], room: room.id, base: room.level * LEVEL, top: room.level * LEVEL + STAIR_STEPS })
    // Poço da escada: o patamar fica 4 blocos acima; precisa de folga em cima
    room.ceiling = Math.max(room.ceiling, STAIR_STEPS / 2 + CORRIDOR_CLEAR)
  }

  // --- Tetos ---
  // Sala: pé-direito do molde. Corredor: 3 blocos acima do ponto mais alto do
  // chão em volta (o jogador encosta nas células vizinhas). Soleira: 2 (verga).
  const maxTop = new Map<string, number>()
  for (const [k] of cells) {
    const [x, z] = unkey(k)
    maxTop.set(k, Math.max(...cellCorners(cells, x, z)))
  }
  const doorAt = new Set(doors.map((d) => key(d.x, d.z)))
  for (const [k, cell] of cells) {
    const [x, z] = unkey(k)
    let around = maxTop.get(k)!
    for (const [dx, dz] of NEIGHBORS8) {
      const t = maxTop.get(key(x + dx, z + dz))
      const nc = cells.get(key(x + dx, z + dz))
      if (t !== undefined && nc && !isPool(nc)) around = Math.max(around, t)
    }
    if (cell.kind === 'room') cell.ceil = Math.max(rooms[cell.room].floorY + rooms[cell.room].ceiling, Math.ceil(around - 1e-9) + 2)
    else if (doorAt.has(k)) {
      // Soleira: só os 4 vizinhos contam (sala e corredor; dos lados é parede)
      let near = maxTop.get(k)!
      for (const s of SIDES) near = Math.max(near, maxTop.get(key(x + s.dx, z + s.dz)) ?? -Infinity)
      cell.ceil = Math.ceil(near - 1e-9) + DOOR_CLEAR
    } else cell.ceil = Math.ceil(around - 1e-9) + CORRIDOR_CLEAR
  }

  // --- Temas ---
  // Sala do tesouro: a mais longe da entrada andando pelo chão.
  const far = dists[0]
  let treasureRoom = -1
  let farthest = -1
  for (const room of rooms.slice(1)) {
    // A alagada não serve (o tesouro ficaria no fundo da bacia)
    if (room.shape === 'flooded') continue
    const d = Math.min(...pinned[room.id].map((i) => (far[i] < 0 ? Infinity : far[i])))
    if (Number.isFinite(d) && d > farthest) {
      farthest = d
      treasureRoom = room.id
    }
  }
  const generic: RoomTheme[] = ['storage', 'storage', 'dining', 'library', 'barracks', 'empty']
  for (const room of rooms.slice(1)) {
    if (room.id === treasureRoom) room.theme = 'treasure'
    else if (room.shape === 'crypt') room.theme = 'crypt'
    else if (room.shape === 'flooded') room.theme = 'flooded'
    else if (room.shape === 'round' || room.shape === 'octagon') room.theme = r() < 0.6 ? 'shrine' : pick(r, generic)
    else room.theme = pick(r, generic)
  }
  // A sala do tesouro fica trancada por grades
  for (const door of doors) if (door.room === treasureRoom && doorFits(door)) door.kind = 'gate'

  // --- Entulho: pontas de beco e algumas células planas de corredor ---
  const rubble: XZ[] = []
  const flatCorridor = (x: number, z: number) => {
    const c = cells.get(key(x, z))
    if (c?.kind !== 'corridor' || doorAt.has(key(x, z))) return false
    if (SIDES.some((s) => doorAt.has(key(x + s.dx, z + s.dz)))) return false
    const cs = cellCorners(cells, x, z)
    return cs.every((h) => Math.abs(h - cs[0]) < 1e-6 && Math.abs(h - Math.round(h)) < 1e-6)
  }
  for (const [x, z] of deadEnds) if (r() < 0.6 && flatCorridor(x, z)) rubble.push([x, z])
  for (const k of corridorKeys) {
    if (r() > 0.03) continue
    const [x, z] = unkey(k)
    if (flatCorridor(x, z) && !rubble.some(([rx, rz]) => rx === x && rz === z)) rubble.push([x, z])
  }

  let x0 = Infinity
  let x1 = -Infinity
  let z0 = Infinity
  let z1 = -Infinity
  for (const k of cells.keys()) {
    const [x, z] = unkey(k)
    x0 = Math.min(x0, x - 1)
    x1 = Math.max(x1, x + 2)
    z0 = Math.min(z0, z - 1)
    z1 = Math.max(z1, z + 2)
  }
  const bounds = cells.size ? { x0, x1, z0, z1 } : { ...area }
  return { seed, spawn, bounds, rooms, cells, doors, stairs, pools, deadEnds, rubble, treasureRoom }
}

/** Resposta de dungeonAt: onde (x,z) cai na planta. */
export interface DungeonPlace {
  cell: FloorCell
  room: DungeonRoom | null
  /** y do topo do piso no centro da célula e do teto. */
  floor: number
  ceil: number
}

/**
 * O ponto do mundo está dentro da dungeon? Devolve a célula (e a sala) ou
 * null. Com `y`, também exige estar entre o piso (com folga) e o teto.
 * Para névoa/ambiente saberem quando o jogador entrou.
 */
export function dungeonAt(layout: DungeonLayout, x: number, z: number, y?: number): DungeonPlace | null {
  const cell = layout.cells.get(key(Math.floor(x), Math.floor(z)))
  if (!cell) return null
  const floor = cell.h * 0.5
  if (y !== undefined && (y < floor - 2 || y > cell.ceil)) return null
  return { cell, room: cell.kind === 'room' ? layout.rooms[cell.room] : null, floor, ceil: cell.ceil }
}

export type { Port, RoomShape, Side, XZ }
