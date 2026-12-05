import { createRng, type Rng } from '../engine/rng'
import { routeCorridors, type Corridor } from './corridors'
import { hopDistances, minimumSpanningTree, type Edge, type WeightedEdge } from './graph'

/**
 * Layout da masmorra (M3, passo 1): salas retangulares numa grade e o grafo de ligações.
 * Tudo em células; `CELL` converte para metros. Altura e relevo das salas ficam em `world/terrain`.
 */

/** Lado de uma célula da grade (m). */
export const CELL = 2
/** Lado do mapa (células). */
export const MAP_CELLS = 80
/** Lado mínimo e máximo de uma sala (células). */
export const ROOM_MIN = 8
export const ROOM_MAX = 18
/** Células livres entre duas salas: espaço para o corredor. */
export const ROOM_GAP = 3
export const ROOM_COUNT_MIN = 6
export const ROOM_COUNT_MAX = 10
/** Chance de uma ligação fora da árvore virar loop, e quantos loops no máximo. */
const LOOP_CHANCE = 0.35
const LOOP_MAX = 2
/** Só liga em loop salas cujos vizinhos mais próximos são elas (evita corredor cruzando o mapa). */
const LOOP_NEIGHBORS = 3
const PLACE_ATTEMPTS = 400
/** Layouts tentados até toda ligação da árvore caber num corredor em L (na prática, quase sempre o 1º). */
const LAYOUT_ATTEMPTS = 20

/** `shop` só aparece a partir do andar 2, marcada por `world/shop` em cima de uma sala de combate. */
export type RoomKind = 'spawn' | 'combat' | 'exit' | 'shop'

/** Retângulo na grade: canto mínimo (x, z) e tamanho (w, d), em células. */
export type Room = { x: number; z: number; w: number; d: number; kind: RoomKind }

export type Dungeon = {
  rooms: Room[]
  /** Ligações entre salas por índice; cada uma vira um corredor. */
  edges: Edge[]
  /** Um corredor por ligação, na mesma ordem de `edges`. */
  corridors: Corridor[]
  spawn: number
  exit: number
}

export function roomCenter(room: Room): { x: number; z: number } {
  return { x: room.x + room.w / 2, z: room.z + room.d / 2 }
}

/** Verdadeiro se as salas se tocam ou ficam a menos de `gap` células uma da outra (em x ou em z). */
export function roomsOverlap(a: Room, b: Room, gap = ROOM_GAP): boolean {
  return a.x < b.x + b.w + gap && b.x < a.x + a.w + gap && a.z < b.z + b.d + gap && b.z < a.z + a.d + gap
}

function placeRooms(rng: Rng): Room[] {
  const wanted = rng.int(ROOM_COUNT_MIN, ROOM_COUNT_MAX)
  const rooms: Room[] = []
  for (let i = 0; i < PLACE_ATTEMPTS && rooms.length < wanted; i++) {
    const w = rng.int(ROOM_MIN, ROOM_MAX)
    const d = rng.int(ROOM_MIN, ROOM_MAX)
    const room: Room = { x: rng.int(0, MAP_CELLS - w), z: rng.int(0, MAP_CELLS - d), w, d, kind: 'combat' }
    if (rooms.every((r) => !roomsOverlap(r, room))) rooms.push(room)
  }
  return rooms
}

function allPairs(rooms: Room[]): WeightedEdge[] {
  const edges: WeightedEdge[] = []
  for (let a = 0; a < rooms.length; a++) {
    for (let b = a + 1; b < rooms.length; b++) {
      const ca = roomCenter(rooms[a])
      const cb = roomCenter(rooms[b])
      edges.push({ a, b, weight: Math.hypot(ca.x - cb.x, ca.z - cb.z) })
    }
  }
  return edges
}

function isNearPair(edge: WeightedEdge, pairs: WeightedEdge[]): boolean {
  const nearest = (node: number) =>
    pairs
      .filter((e) => e.a === node || e.b === node)
      .sort((x, y) => x.weight - y.weight)
      .slice(0, LOOP_NEIGHBORS)
  return nearest(edge.a).includes(edge) || nearest(edge.b).includes(edge)
}

/** MST garante tudo alcançável; algumas arestas curtas extras viram loops (escolha de caminho). */
function connectRooms(rng: Rng, rooms: Room[]): Edge[] {
  const pairs = allPairs(rooms)
  const tree = minimumSpanningTree(rooms.length, pairs)
  const extras = pairs
    .filter((e) => !tree.includes(e) && isNearPair(e, pairs))
    .sort((x, y) => x.weight - y.weight)
  const loops: WeightedEdge[] = []
  for (const edge of extras) {
    if (loops.length >= LOOP_MAX) break
    if (rng.next() < LOOP_CHANCE) loops.push(edge)
  }
  return [...tree, ...loops].map((e): Edge => [e.a, e.b])
}

function degrees(count: number, edges: Edge[]): number[] {
  const deg = new Array<number>(count).fill(0)
  for (const [a, b] of edges) {
    deg[a]++
    deg[b]++
  }
  return deg
}

/** Spawn com duas saídas ou mais (primeira decisão); saída = sala mais longe do spawn em saltos. */
function pickSpawnAndExit(rng: Rng, rooms: Room[], edges: Edge[]): { spawn: number; exit: number } {
  const deg = degrees(rooms.length, edges)
  const forks = rooms.map((_, i) => i).filter((i) => deg[i] >= 2)
  const spawn = rng.pick(forks)
  const hops = hopDistances(rooms.length, edges, spawn)
  let exit = spawn
  for (let i = 0; i < rooms.length; i++) if (hops[i] > hops[exit]) exit = i
  return { spawn, exit }
}

type Layout = { rooms: Room[]; edges: Edge[]; corridors: Corridor[] }

/** Loop sem corredor em L é descartado; se cair ligação da árvore (sala isolada), devolve null. */
function layoutOnce(rng: Rng): Layout | null {
  const rooms = placeRooms(rng)
  const routed = routeCorridors(rng, rooms, connectRooms(rng, rooms), MAP_CELLS)
  const corridors = routed.filter((c): c is Corridor => c !== null)
  const edges = corridors.map((c): Edge => [c.a, c.b])
  return hopDistances(rooms.length, edges, 0).includes(-1) ? null : { rooms, edges, corridors }
}

function layout(rng: Rng): Layout {
  for (let i = 0; i < LAYOUT_ATTEMPTS; i++) {
    const result = layoutOnce(rng)
    if (result) return result
  }
  throw new Error('generateDungeon: nenhum layout com corredores em L')
}

export function generateDungeon(seed: number): Dungeon {
  const rng = createRng(seed)
  const { rooms: placed, edges, corridors } = layout(rng)
  const { spawn, exit } = pickSpawnAndExit(rng, placed, edges)
  const rooms = placed.map((room, i): Room => {
    if (i === spawn) return { ...room, kind: 'spawn' }
    if (i === exit) return { ...room, kind: 'exit' }
    return room
  })
  return { rooms, edges, corridors, spawn, exit }
}
