/**
 * Monta a planta (layout.ts) no mundo de blocos: chão com rampas, paredes do
 * piso até o teto em volta de tudo (inclusive pilares e nichos), tetos em
 * degraus acompanhando as rampas, a escada em caracol e montes de entulho.
 */

import type { BlockWorld, CornerHeights } from '../BlockWorld'
import { cellCorners, isPool, STAIR, STAIR_STEPS, type DungeonLayout, type DungeonRoom, type FloorCell } from './layout'
import { createRng, hash2, key, unkey } from './rng'

const NEIGHBORS8: readonly [number, number][] = [
  [-1, -1],
  [0, -1],
  [1, -1],
  [-1, 0],
  [1, 0],
  [-1, 1],
  [0, 1],
  [1, 1],
]

/** Variação de textura por bloco: a maioria igual, alguns blocos com outra semente. */
function variant(tex: string, x: number, y: number, z: number) {
  const h = hash2(x * 3 + y * 17, z * 5 - y * 11, 3)
  return h < 0.7 ? tex : `${tex}:${h < 0.85 ? 1 : 2}`
}

/** Bloco de topo da coluna (o que tem o piso). */
const topBlockOf = (corners: readonly number[]) => Math.ceil(Math.max(...corners) - 1e-9) - 1

/** Assenta uma coluna de chão com topo reto ou inclinado (cantos em altura de mundo). */
function buildFloorColumn(world: BlockWorld, x: number, z: number, corners: readonly [number, number, number, number], tex: string) {
  const baseY = topBlockOf(corners)
  // Fundação de 2 blocos abaixo do topo (as laterais ficam sólidas).
  for (let y = baseY - 2; y < baseY; y++) world.set(x, y, z, 'cave-rock', true)
  world.set(x, baseY, z, tex, true)
  const frac = corners.map((c) => Math.min(1, Math.max(0, c - baseY))) as unknown as CornerHeights
  if (!frac.every((f) => f >= 1 - 1e-9)) world.setShape(x, baseY, z, frac, true)
}

/** Textura das paredes de cada sala (cripta e câmaras em pedra velha). */
function wallTexOf(room: DungeonRoom) {
  return room.theme === 'crypt' || room.shape === 'round' ? 'old-stone' : 'stone-wall'
}

/** Textura do piso de cada sala pelo tema. */
function floorTexOf(room: DungeonRoom) {
  if (room.theme === 'library' || room.theme === 'barracks') return 'wood-planks'
  if (room.theme === 'crypt') return 'cobblestone'
  return 'old-stone'
}

/** Monta a dungeon no mundo (não limpa o mundo nem avisa onChange). */
export function buildDungeonBlocks(world: BlockWorld, layout: DungeonLayout) {
  const r = createRng(layout.seed ^ 0x9e3779b9)
  const { cells, rooms } = layout
  const cellAt = (x: number, z: number) => cells.get(key(x, z))

  // --- Texturas do piso ---
  const tex = new Map<string, string>()
  for (const [k, cell] of cells) {
    if (cell.kind === 'room') tex.set(k, cell.pool ? 'cobblestone' : floorTexOf(rooms[cell.room]))
    else tex.set(k, 'cobblestone')
  }
  // Manchas de terra em algumas salas e corredores (infiltração, entulho...).
  for (const room of rooms.slice(1)) {
    if (r() > 0.45 || room.theme === 'library') continue
    const cx = room.x + 1 + r() * (room.w - 2)
    const cz = room.z + 1 + r() * (room.d - 2)
    const radius = 1 + r() * 1.8
    for (const [x, z] of room.cells) if (Math.hypot(x + 0.5 - cx, z + 0.5 - cz) <= radius && !isPool(cellAt(x, z)!)) tex.set(key(x, z), 'dirt')
  }
  for (const [k, cell] of cells) {
    if (cell.kind !== 'corridor') continue
    const [x, z] = unkey(k)
    if (hash2(Math.floor(x / 3), Math.floor(z / 3), 9) < 0.18 && hash2(x, z, 4) < 0.7) tex.set(k, 'dirt')
  }
  // Soleiras: laje.
  for (const door of layout.doors) tex.set(key(door.x, door.z), 'old-stone')
  for (const [x, z] of layout.rubble) tex.set(key(x, z), 'dirt')

  // --- Chão: cada célula é uma coluna com topo possivelmente inclinado (rampa) ---
  const baseOf = new Map<string, number>()
  for (const [k] of cells) {
    const [x, z] = unkey(k)
    const corners = cellCorners(cells, x, z)
    baseOf.set(k, topBlockOf(corners))
    buildFloorColumn(world, x, z, corners, tex.get(k) ?? 'cobblestone')
  }

  // --- Tetos: do teto da célula até o teto mais alto em volta (sem frestas
  // quando o teto do vizinho é mais alto, ex.: rampa ou sala alta ao lado) ---
  const ceilOf = (c: FloorCell | undefined) => (c ? c.ceil : -Infinity)
  for (const [k, cell] of cells) {
    const [x, z] = unkey(k)
    let top = cell.ceil
    for (const [dx, dz] of NEIGHBORS8) top = Math.max(top, ceilOf(cellAt(x + dx, z + dz)))
    for (let y = cell.ceil; y <= top; y++) world.set(x, y, z, variant('cave-rock', x, y, z), true)
  }

  // --- Paredes: toda célula sem chão encostada (8-vizinha) em chão vira
  // coluna da fundação mais funda até o teto mais alto em volta ---
  const pillarOf = new Set<string>()
  for (const room of rooms) for (const [x, z] of room.pillars) pillarOf.add(key(x, z))
  const walls = new Map<string, { bottom: number; top: number; tex: string }>()
  for (const [k, cell] of cells) {
    const [x, z] = unkey(k)
    for (const [dx, dz] of NEIGHBORS8) {
      const wk = key(x + dx, z + dz)
      if (cells.has(wk)) continue
      const bottom = baseOf.get(k)! - 2
      const t = cell.kind === 'room' ? wallTexOf(rooms[cell.room]) : 'old-stone'
      const w = walls.get(wk)
      if (!w) walls.set(wk, { bottom, top: cell.ceil, tex: t })
      else {
        w.bottom = Math.min(w.bottom, bottom)
        w.top = Math.max(w.top, cell.ceil)
        // Parede de sala ganha da de corredor (a sala dá o tom)
        if (cell.kind === 'room') w.tex = t
      }
    }
  }
  for (const [wk, w] of walls) {
    const [x, z] = unkey(wk)
    const t = pillarOf.has(wk) ? 'stone-wall' : w.tex
    for (let y = w.bottom; y <= w.top; y++) world.set(x, y, z, variant(t, x, y, z), true)
  }

  // --- Escada em caracol ---
  // Anel 5×5 de 2 células de largura em volta de um pilar 1×1. A altura vem
  // do SETOR angular (24 fatias de 15°), então células vizinhas nunca diferem
  // mais de meio bloco. O primeiro degrau fica no canto sudeste e o patamar é
  // a fatia que sobra.
  const RING: [number, number][] = []
  for (let x = 0; x < STAIR; x++) for (let z = 0; z < STAIR; z++) if (!(x === 2 && z === 2)) RING.push([x, z])
  const SECTORS = 24
  const TAU = Math.PI * 2
  const ENTRY_ANGLE = Math.PI / 4 // canto sudeste
  const sectorOf = (rx: number, rz: number) => {
    const angle = Math.atan2(rz - 2, rx - 2)
    return Math.floor(((((angle - ENTRY_ANGLE) % TAU) + TAU) % TAU) / (TAU / SECTORS))
  }
  /** Altura do degrau (meios-blocos) do setor: 8 degraus espalhados pelos 24 setores. */
  const stepOf = (sector: number) => Math.min(STAIR_STEPS, Math.ceil(((sector + 1) * STAIR_STEPS) / SECTORS))

  for (const stair of layout.stairs) {
    const floorTop = stair.base * 0.5
    /** Coluna maciça do piso da sala até o topo (degraus). */
    const column = (x: number, z: number, topHalf: number, t: string) => {
      const top = topHalf * 0.5
      const baseY = Math.ceil(top) - 1
      for (let y = floorTop; y < baseY; y++) world.set(x, y, z, t, true)
      world.set(x, baseY, z, t, true)
      const frac = top - baseY
      if (frac < 1 - 1e-9) world.setShape(x, baseY, z, [frac, frac, frac, frac] as unknown as CornerHeights, true)
    }
    /** Laje do patamar: só o piso no alto, deixando passar por baixo. */
    const slab = (x: number, z: number, topHalf: number, t: string) => {
      const top = topHalf * 0.5
      const baseY = Math.ceil(top) - 1
      world.set(x, baseY, z, t, true)
      const frac = top - baseY
      if (frac < 1 - 1e-9) world.setShape(x, baseY, z, [frac, frac, frac, frac] as unknown as CornerHeights, true)
    }
    for (const [rx, rz] of RING) {
      const step = stepOf(sectorOf(rx, rz))
      if (step >= STAIR_STEPS) slab(stair.x + rx, stair.z + rz, stair.top, 'old-stone')
      else column(stair.x + rx, stair.z + rz, stair.base + step, 'old-stone')
    }
    // Pilar central do piso até o teto (segura o patamar e o teto alto)
    const cx = stair.x + 2
    const cz = stair.z + 2
    const ceil = cellAt(cx, cz)?.ceil ?? stair.top * 0.5 + 3
    for (let y = floorTop; y < ceil; y++) world.set(cx, y, cz, variant('stone-wall', cx, y, cz), true)
  }

  // --- Entulho: montinho baixo e torto de pedra solta (dá para pisar em cima) ---
  for (const [x, z] of layout.rubble) {
    const cell = cellAt(x, z)
    if (!cell) continue
    const y = Math.round(cell.h * 0.5)
    world.set(x, y, z, 'cave-rock', true)
    const c = () => 0.12 + hash2(x, z, r() * 100) * 0.33
    world.setShape(x, y, z, [c(), c(), c(), c()] as unknown as CornerHeights, true)
  }
}
