/**
 * Mobília da dungeon: portas nas soleiras, tochas nos corredores e nas
 * salas, lampiões pendurados, e a decoração de cada sala pelo tema
 * (depósito, refeitório, biblioteca, alojamento, cripta, santuário, tesouro).
 *
 * Regra de ouro: a entrada de cada porta e o caminho entre as portas de uma
 * sala ficam LIVRES; a escada e o ponto de nascimento também.
 */

import * as THREE from 'three'
import { findFurniture } from '../../assets/furniture'
import type { Cell } from '../BlockWorld'
import type { FurnitureLayer } from '../FurnitureLayer'
import type { ItemLayer } from '../ItemLayer'
import type { PropLayer } from '../PropLayer'
import { STAIR, type DungeonLayout, type DungeonRoom, type FloorCell } from './layout'
import { createRng, key, pick, shuffle, unkey } from './rng'
import { SIDES, sideDir, type XZ } from './templates'

/** Rotação do móvel (0..3) para a frente dele apontar para (dx, dz). */
function rotFacing(dx: number, dz: number) {
  if (dz > 0) return 0
  if (dx > 0) return 1
  if (dz < 0) return 2
  return 3
}

/** Distância mínima entre tochas de corredor. */
const CORRIDOR_TORCH_GAP = 8
/** Distância mínima entre tochas dentro de uma sala. */
const ROOM_TORCH_GAP = 4.5

/**
 * Coloca portas, luzes, móveis e objetos da dungeon nas camadas. Chame depois
 * de buildDungeonMap e de limpar as camadas. Determinístico pela seed.
 */
export function decorateDungeon(layout: DungeonLayout, props: PropLayer, furniture: FurnitureLayer, items: ItemLayer) {
  const r = createRng(layout.seed ^ 0x51ed27)
  const { cells, rooms } = layout
  const cellAt = (x: number, z: number): FloorCell | undefined => cells.get(key(x, z))
  const isFloor = (x: number, z: number) => cells.has(key(x, z))

  /** Células tomadas por móveis (bloqueiam). */
  const used = new Set<string>()
  /** Células que precisam ficar livres (portas, caminhos, escada, spawn). */
  const reserved = new Set<string>()
  /** Células com tocha na parede ao lado (móvel alto não vai ali). */
  const torchCells = new Set<string>()

  const placeFurniture = (id: string, x: number, y: number, z: number, rot: number, open = false) => {
    const def = findFurniture(id)
    if (!def) return false
    const [w, , d] = def.size
    const [W, D] = rot % 2 ? [d, w] : [w, d]
    furniture.set([x, y, z], rot, id, true, open)
    for (let dx = 0; dx < W; dx++) for (let dz = 0; dz < D; dz++) used.add(key(x + dx, z + dz))
    return true
  }
  const addItem = (id: string, x: number, y: number, z: number, yaw = r() * Math.PI * 2) => {
    items.add(new THREE.Vector3(x, y, z), yaw, id, true)
  }
  const torch = (cell: Cell, normal: Cell) => props.set(cell, normal, 'wall-torch', true)

  // --- Portas nas soleiras ---
  for (const door of layout.doors) {
    if (door.kind === 'arch') continue
    const s = sideDir(door.side)
    placeFurniture(door.kind === 'gate' ? 'iron-gate' : 'wooden-door', door.x, door.y, door.z, s.dx === 0 ? 0 : 1)
  }

  // --- Áreas reservadas ---
  for (const door of layout.doors) {
    const s = sideDir(door.side)
    reserved.add(key(door.inner[0], door.inner[1]))
    reserved.add(key(door.inner[0] - s.dx, door.inner[1] - s.dz))
  }
  for (const stair of layout.stairs)
    for (let x = stair.x - 1; x <= stair.x + STAIR; x++) for (let z = stair.z - 1; z <= stair.z + STAIR; z++) reserved.add(key(x, z))
  for (let x = layout.spawn.x - 2; x <= layout.spawn.x + 1; x++) for (let z = layout.spawn.z - 2; z <= layout.spawn.z + 1; z++) reserved.add(key(x, z))

  /** Célula de chão seco e plana da sala, no piso dela. */
  const roomFloor = (room: DungeonRoom, x: number, z: number) => {
    const c = cellAt(x, z)
    return !!c && c.kind === 'room' && c.room === room.id && !c.pool && c.h * 0.5 === room.floorY
  }
  // Caminho entre as portas de cada sala (BFS pelo chão da sala, desviando da escada)
  for (const room of rooms) {
    const entries = layout.doors.filter((d) => d.room === room.id).map((d) => d.inner)
    if (room.id === 0) entries.push([layout.spawn.x, layout.spawn.z])
    for (const stair of layout.stairs) if (stair.room === room.id) entries.push([stair.x + STAIR, stair.z + STAIR])
    if (entries.length < 2) continue
    const [sx, sz] = entries[0]
    const prev = new Map<string, string | null>([[key(sx, sz), null]])
    const queue: XZ[] = [[sx, sz]]
    const stairCell = (x: number, z: number) => layout.stairs.some((s) => x >= s.x && x < s.x + STAIR && z >= s.z && z < s.z + STAIR)
    for (let i = 0; i < queue.length; i++) {
      const [x, z] = queue[i]
      for (const s of SIDES) {
        const nx = x + s.dx
        const nz = z + s.dz
        const k = key(nx, nz)
        if (prev.has(k) || !roomFloor(room, nx, nz) || stairCell(nx, nz)) continue
        prev.set(k, key(x, z))
        queue.push([nx, nz])
      }
    }
    for (const [ex, ez] of entries.slice(1)) {
      let k: string | null | undefined = key(ex, ez)
      if (!prev.has(k)) continue
      while (k) {
        reserved.add(k)
        k = prev.get(k)
      }
    }
  }

  /** Lados (dx, dz) da célula que dão para parede (sem chão). */
  const wallSides = (x: number, z: number) => SIDES.filter((s) => !isFloor(x + s.dx, z + s.dz))

  // --- Tochas nos corredores: espaçadas, sempre numa parede ---
  const torches: XZ[] = []
  const farFromTorches = (x: number, z: number, gap: number) => torches.every(([tx, tz]) => Math.hypot(tx - x, tz - z) >= gap)
  const doorCells = new Set(layout.doors.map((d) => key(d.x, d.z)))
  {
    // Ordem de visita: BFS a partir do spawn (as tochas seguem o caminho)
    const start = key(layout.spawn.x, layout.spawn.z)
    const seen = new Set([start])
    const queue = [start]
    for (let i = 0; i < queue.length; i++) {
      const [x, z] = unkey(queue[i])
      const c = cellAt(x, z)!
      if (c.kind === 'corridor' && !doorCells.has(queue[i]) && !SIDES.some((s) => doorCells.has(key(x + s.dx, z + s.dz)))) {
        const sides = wallSides(x, z)
        if (sides.length && farFromTorches(x, z, CORRIDOR_TORCH_GAP)) {
          const s = sides[Math.floor(r() * sides.length)]
          const y = Math.round(c.h * 0.5 + 1.05)
          torch([x + s.dx, y, z + s.dz], [-s.dx, 0, -s.dz])
          torches.push([x, z])
        }
      }
      for (const s of SIDES) {
        const nk = key(x + s.dx, z + s.dz)
        if (seen.has(nk) || !cells.has(nk)) continue
        seen.add(nk)
        queue.push(nk)
      }
    }
  }

  // --- Tochas nas salas: ladeando portas e espalhadas pelas paredes ---
  for (const room of rooms) {
    const y = room.floorY + 1
    const want = Math.max(2, Math.round(room.cells.length / 22))
    let placed = 0
    const tryTorch = (x: number, z: number, s: { dx: number; dz: number }) => {
      if (!roomFloor(room, x, z) || torchCells.has(key(x, z)) || isFloor(x + s.dx, z + s.dz)) return false
      if (!farFromTorches(x, z, ROOM_TORCH_GAP)) return false
      torch([x + s.dx, y, z + s.dz], [-s.dx, 0, -s.dz])
      torches.push([x, z])
      torchCells.add(key(x, z))
      placed++
      return true
    }
    // Ao lado das portas, do lado de dentro
    for (const door of shuffle(r, layout.doors.filter((d) => d.room === room.id))) {
      if (placed >= want || r() < 0.4) continue
      const s = sideDir(door.side)
      const [ix, iz] = door.inner
      const side = r() < 0.5 ? 1 : -1
      if (!tryTorch(ix - s.dz * side, iz + s.dx * side, s)) tryTorch(ix + s.dz * side, iz - s.dx * side, s)
    }
    // Resto da parede
    const perimeter = shuffle(
      r,
      room.cells.filter(([x, z]) => roomFloor(room, x, z) && wallSides(x, z).length),
    )
    for (const [x, z] of perimeter) {
      if (placed >= want) break
      const sides = wallSides(x, z)
      tryTorch(x, z, sides[Math.floor(r() * sides.length)])
    }
    // Lampião pendurado no meio das salas altas (dois nos salões grandes)
    if (room.ceiling >= 5 && room.theme !== 'crypt') {
      const cx = room.x + room.w / 2
      const cz = room.z + room.d / 2
      const spots: [number, number][] = room.cells.length > 90 ? [
        [cx - room.w / 4, cz - room.d / 4],
        [cx + room.w / 4, cz + room.d / 4],
      ] : [[cx, cz]]
      for (const [px, pz] of spots) {
        const best = [...room.cells].sort((a, b) => Math.hypot(a[0] + 0.5 - px, a[1] + 0.5 - pz) - Math.hypot(b[0] + 0.5 - px, b[1] + 0.5 - pz))[0]
        const c = best && cellAt(best[0], best[1])
        if (c) props.set([best[0], c.ceil, best[1]], [0, -1, 0], 'hanging-lantern', true)
      }
    }
  }

  // --- Decoração por tema ---
  for (const room of rooms) decorateRoom(room)

  function decorateRoom(room: DungeonRoom) {
    const y = room.floorY
    const free = (x: number, z: number) => roomFloor(room, x, z) && !reserved.has(key(x, z)) && !used.has(key(x, z))
    const freeTall = (x: number, z: number) => free(x, z) && !torchCells.has(key(x, z))
    /** Células livres encostadas na parede, com o lado da parede. */
    const wallSpots = () =>
      shuffle(
        r,
        room.cells
          .filter(([x, z]) => free(x, z))
          .flatMap(([x, z]) => {
            const sides = wallSides(x, z)
            return sides.length ? [{ x, z, s: sides[Math.floor(r() * sides.length)] }] : []
          }),
      )
    /** Células livres do miolo (sem parede em volta), mais perto do centro primeiro. */
    const interior = () => {
      const cx = room.x + room.w / 2
      const cz = room.z + room.d / 2
      return room.cells
        .filter(([x, z]) => free(x, z) && wallSides(x, z).length === 0)
        .sort((a, b) => Math.hypot(a[0] + 0.5 - cx, a[1] + 0.5 - cz) - Math.hypot(b[0] + 0.5 - cx, b[1] + 0.5 - cz))
    }
    /** Móvel de frente para a sala, costas na parede. */
    const againstWall = (id: string, spot: { x: number; z: number; s: { dx: number; dz: number } }, open = false) =>
      placeFurniture(id, spot.x, y, spot.z, rotFacing(-spot.s.dx, -spot.s.dz), open)
    /**
     * Móvel de 2 células encostado na parede: a segunda célula segue a parede.
     * Rot 0/2 ocupa (x, x+1); rot 1/3 ocupa (z, z+1).
     */
    const againstWall2 = (id: string, maxTries = 30): { x: number; z: number; rot: number } | null => {
      for (const spot of wallSpots().slice(0, maxTries)) {
        const { x, z, s } = spot
        const rot = rotFacing(-s.dx, -s.dz)
        const [ox, oz] = rot % 2 ? [0, 1] : [1, 0]
        if (!free(x + ox, z + oz) || isFloor(x + ox + s.dx, z + oz + s.dz)) continue
        placeFurniture(id, x, y, z, rot)
        return { x, z, rot }
      }
      return null
    }
    /** Mesa comprida com bancos dos dois lados, no miolo. Devolve o centro do tampo. */
    const diningSet = (): [number, number, number] | null => {
      const alongX = room.w >= room.d
      for (const [x, z] of interior()) {
        if (alongX) {
          const need: XZ[] = [
            [x, z], [x + 1, z], [x, z - 1], [x + 1, z - 1], [x, z + 1], [x + 1, z + 1],
          ]
          if (!need.every(([a, b]) => free(a, b))) continue
          placeFurniture('long-table', x, y, z, 0)
          placeFurniture('wooden-bench', x, y, z - 1, 0)
          placeFurniture('wooden-bench', x, y, z + 1, 2)
          return [x + 1, z + 0.5, 0]
        }
        const need: XZ[] = [
          [x, z], [x, z + 1], [x - 1, z], [x - 1, z + 1], [x + 1, z], [x + 1, z + 1],
        ]
        if (!need.every(([a, b]) => free(a, b))) continue
        placeFurniture('long-table', x, y, z, 1)
        placeFurniture('wooden-bench', x - 1, y, z, 1)
        placeFurniture('wooden-bench', x + 1, y, z, 3)
        return [x + 0.5, z + 1, 1]
      }
      return null
    }
    /** Objetos espalhados sobre um tampo (centro cx,cz; meia-largura hx,hz). */
    const onTop = (ids: string[], cx: number, cz: number, hx: number, hz: number, top: number) => {
      for (const id of ids) addItem(id, cx + (r() * 2 - 1) * hx, y + top, cz + (r() * 2 - 1) * hz)
    }
    /** Mesinha com cadeira virada para ela. */
    const deskWithChair = (): [number, number] | null => {
      for (const [x, z] of interior()) {
        const s = pick(r, SIDES)
        if (!free(x + s.dx, z + s.dz)) continue
        placeFurniture('wooden-table', x, y, z, 0)
        placeFurniture('wooden-chair', x + s.dx, y, z + s.dz, rotFacing(-s.dx, -s.dz))
        return [x + 0.5, z + 0.5]
      }
      return null
    }
    const candelabraInCorner = (n: number) => {
      let left = n
      for (const spot of wallSpots()) {
        if (left <= 0) break
        if (wallSides(spot.x, spot.z).length < 2 || !freeTall(spot.x, spot.z)) continue
        againstWall('candelabra', spot)
        left--
      }
    }

    switch (room.theme) {
      case 'entrance': {
        let n = 0
        for (const spot of wallSpots()) {
          if (n >= 6) break
          if (r() < 0.5) continue
          const id = pick(r, ['crate', 'crate', 'barrel'])
          againstWall(id, spot)
          if (id === 'crate' && r() < 0.35) placeFurniture('crate', spot.x, y + 1, spot.z, (spot.x + spot.z) & 3)
          n++
        }
        candelabraInCorner(2)
        break
      }
      case 'storage': {
        const spots = wallSpots()
        for (const spot of spots.slice(0, Math.ceil(spots.length * 0.5))) {
          const roll = r()
          if (roll < 0.38) {
            againstWall('barrel', spot)
          } else if (roll < 0.78) {
            againstWall('crate', spot)
            if (r() < 0.35) placeFurniture('crate', spot.x, y + 1, spot.z, (spot.x * 7 + spot.z) & 3)
            else if (r() < 0.25) addItem(pick(r, ['jug', 'bowl', 'candle']), spot.x + 0.5, y + 1.1, spot.z + 0.5)
          } else againstWall('chest', spot)
        }
        break
      }
      case 'dining': {
        const t = diningSet()
        if (t) {
          const [cx, cz, rot] = t
          const [hx, hz] = rot ? [0.25, 0.75] : [0.75, 0.25]
          onTop(['plate', 'plate', 'goblet', 'goblet', 'bowl', 'jug', 'candle', 'candle'], cx, cz, hx, hz, 0.9)
        } else {
          const d = deskWithChair()
          if (d) onTop(['plate', 'goblet', 'candle'], d[0], d[1], 0.25, 0.25, 0.9)
        }
        // Salão grande: segunda mesa
        const t2 = room.cells.length > 70 ? diningSet() : null
        if (t2) onTop(['plate', 'goblet', 'jug', 'bowl'], t2[0], t2[1], t2[2] ? 0.25 : 0.75, t2[2] ? 0.75 : 0.25, 0.9)
        for (const spot of wallSpots().slice(0, 3)) againstWall('barrel', spot)
        candelabraInCorner(1)
        break
      }
      case 'library': {
        const spots = wallSpots()
        let shelves = 0
        for (const spot of spots) {
          if (r() > 0.7 || !freeTall(spot.x, spot.z)) continue
          againstWall('bookshelf', spot)
          shelves++
          if (r() < 0.3) addItem(pick(r, ['book-stack', 'book', 'scroll']), spot.x + 0.5, y + 2.1, spot.z + 0.5)
        }
        const d = deskWithChair()
        if (d) onTop(['open-book', 'inkwell', 'candle', 'scroll'], d[0], d[1], 0.28, 0.28, 0.9)
        if (shelves > 6) {
          const d2 = deskWithChair()
          if (d2) onTop(['book-stack', 'candle', 'open-scroll'], d2[0], d2[1], 0.28, 0.28, 0.9)
        }
        // Livros largados no chão
        for (const [x, z] of shuffle(r, room.cells.filter(([x, z]) => free(x, z))).slice(0, 3))
          addItem(pick(r, ['book', 'open-book', 'scroll', 'open-scroll']), x + 0.2 + r() * 0.6, y + 0.02, z + 0.2 + r() * 0.6)
        break
      }
      case 'barracks': {
        // Camas de pé para a sala, cabeceira na parede
        let beds = 0
        for (const spot of wallSpots()) {
          if (beds >= 6) break
          const { x, z, s } = spot
          const fx = x - s.dx
          const fz = z - s.dz
          if (!free(fx, fz) || r() < 0.3) continue
          // Cama: rot 0 = cabeceira em -Z, ocupa (z, z+1)
          if (s.dz < 0) placeFurniture('bed', x, y, z, 0)
          else if (s.dz > 0) placeFurniture('bed', x, y, z - 1, 2)
          else if (s.dx < 0) placeFurniture('bed', x, y, z, 1)
          else placeFurniture('bed', x - 1, y, z, 3)
          beds++
        }
        for (const spot of wallSpots().slice(0, 2)) againstWall('chest', spot)
        const d = deskWithChair()
        if (d) onTop(['candle', 'jug', 'goblet'], d[0], d[1], 0.25, 0.25, 0.9)
        break
      }
      case 'crypt': {
        // Velas e oferendas nos nichos; altar numa ponta
        for (const [x, z] of room.alcoves) {
          if (!free(x, z)) continue
          if (r() < 0.55) addItem('candle', x + 0.5, y + 0.02, z + 0.5)
          if (r() < 0.3) addItem(pick(r, ['coins', 'scroll', 'goblet']), x + 0.3 + r() * 0.4, y + 0.02, z + 0.3 + r() * 0.4)
        }
        const altar = againstWall2('altar')
        if (altar) {
          const [cx, cz] = altar.rot % 2 ? [altar.x + 0.5, altar.z + 1] : [altar.x + 1, altar.z + 0.5]
          onTop(['goblet', 'book'], cx, cz, 0.3, 0.3, 1.0)
        }
        break
      }
      case 'shrine': {
        const altar = againstWall2('altar')
        if (altar) {
          const [cx, cz] = altar.rot % 2 ? [altar.x + 0.5, altar.z + 1] : [altar.x + 1, altar.z + 0.5]
          onTop(['goblet', 'open-book'], cx, cz, 0.3, 0.3, 1.0)
        }
        // Colunas soltas em volta do centro (só nas redondas; a octogonal já tem pilares)
        if (room.shape === 'round') {
          const cx = room.x + (room.w - 1) / 2
          const cz = room.z + (room.d - 1) / 2
          const k = Math.max(2, Math.floor(room.w / 4))
          for (const [dx, dz] of [
            [-k, -k], [k, -k], [-k, k], [k, k],
          ]) {
            const x = Math.round(cx + dx)
            const z = Math.round(cz + dz)
            if (freeTall(x, z) && room.ceiling >= 3) placeFurniture('stone-column', x, y, z, 0)
          }
        }
        candelabraInCorner(2)
        break
      }
      case 'treasure': {
        // Trono na parede, baús (alguns abertos) e moedas pelo chão
        const spots = wallSpots()
        const throne = spots.find((sp) => freeTall(sp.x, sp.z))
        if (throne) againstWall('throne', throne)
        let chests = 0
        for (const spot of wallSpots()) {
          if (chests >= 5) break
          if (r() < 0.35) continue
          const open = r() < 0.5
          againstWall('chest', spot, open)
          addItem('coins', spot.x + 0.5, y + 0.75, spot.z + 0.5)
          chests++
        }
        for (const [x, z] of shuffle(r, room.cells.filter(([x, z]) => free(x, z))).slice(0, 8)) {
          addItem('coins', x + 0.2 + r() * 0.6, y + 0.02, z + 0.2 + r() * 0.6)
          if (r() < 0.25) addItem('goblet', x + 0.2 + r() * 0.6, y + 0.02, z + 0.2 + r() * 0.6)
        }
        candelabraInCorner(2)
        break
      }
      case 'flooded': {
        for (const spot of wallSpots().slice(0, 2)) againstWall(r() < 0.5 ? 'barrel' : 'crate', spot)
        break
      }
      default: {
        // Sala vazia: um caixote quebrado aqui, uma vela esquecida ali
        for (const spot of wallSpots().slice(0, 2)) againstWall(r() < 0.5 ? 'crate' : 'stool', spot)
        const spot = wallSpots()[0]
        if (spot) addItem('candle', spot.x + 0.5, y + 0.02, spot.z + 0.5)
      }
    }
  }

  props.onChange?.()
  items.onChange?.()
  // Por último: o aviso dos móveis também pede para os objetos assentarem
  furniture.onChange?.()
}

