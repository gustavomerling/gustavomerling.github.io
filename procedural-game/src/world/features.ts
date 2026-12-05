import type { Rng } from '../engine/rng'
import type { Side } from './corridors'
import { CELL } from './dungeon'
import { rectGap, type Rect } from './rooms'

/**
 * Peças de relevo de uma sala, em metros locais (0..W, 0..D): plataformas com escada e fossos.
 * Cada construtor só propõe; `fitsFeature` recusa o que encosta em parede, porta ou outra peça.
 */

/** Bloco que sai do chão: pegada (m) e altura do topo (m). */
export type Surface = Rect & { top: number }
/**
 * Rampa invisível sobre a escada: sobe de 0, no lado oposto a `rise`, até `top`, no lado `rise`
 * (colado na plataforma). Passa pela quina de cada degrau: o jogador sobe nela sem tropeçar nos degraus.
 */
export type Ramp = Rect & { top: number; rise: Side }
/** Plataforma e a escada que sobe até ela, do degrau mais baixo ao mais alto, com a rampa por cima. */
export type Platform = Surface & { stairs: Surface[]; ramp: Ramp }

/** Subida de cada degrau (m): abaixo do autostep do jogador (0,4 m), sobe andando. */
export const STEP_MAX_RISE = 0.35
export const STEP_RUN = 0.6
export const STAIR_WIDTH = 2
/** Faixa livre entre peças de relevo e até as paredes (m): o chão em volta fica contínuo. */
export const FEATURE_GAP = 2
export const WALL_MARGIN = 3
/** Distância mínima de uma peça até o centro de uma porta (m): quem entra não dá de cara com escada ou fosso. */
export const DOOR_CLEAR = 4
/** Fosso a pelo menos isso da parede (m), alinhado à grade. */
const PIT_MARGIN = 2 * CELL
/** Mezanino deixa essa ponta livre em cada canto da parede (m). */
const LEDGE_INSET = 4
const LEDGE_MIN_LENGTH = 8
const TRIES = 20

/** Planta da sala enquanto o relevo é sorteado. */
export type RoomPlan = { W: number; D: number; height: number; doors: { x: number; z: number; side: Side }[]; taken: Rect[] }

const OPPOSITE: Record<Side, Side> = { xMin: 'xMax', xMax: 'xMin', zMin: 'zMax', zMax: 'zMin' }

function distanceToRect(r: Rect, x: number, z: number): number {
  return Math.hypot(Math.max(r.x - x, 0, x - (r.x + r.w)), Math.max(r.z - z, 0, z - (r.z + r.d)))
}

function insideRoom(r: Rect, plan: RoomPlan, hug: Side | null): boolean {
  const m = (s: Side) => (s === hug ? 0 : WALL_MARGIN)
  return r.x >= m('xMin') && r.z >= m('zMin') && r.x + r.w <= plan.W - m('xMax') && r.z + r.d <= plan.D - m('zMax')
}

/** Todas as pegadas dentro da sala (só `hug` pode encostar na parede), longe das portas e das outras peças. */
export function fitsFeature(plan: RoomPlan, rects: Rect[], hug: Side | null = null): boolean {
  return rects.every(
    (r) =>
      insideRoom(r, plan, hug) &&
      plan.doors.every((d) => distanceToRect(r, d.x, d.z) >= DOOR_CLEAR) &&
      plan.taken.every((t) => rectGap(r, t) >= FEATURE_GAP),
  )
}

/** Retângulo do degrau `k` (1 = colado na plataforma), saindo do lado `side` a `offset` m do início dele. */
function stepRect(p: Rect, side: Side, k: number, offset: number): Rect {
  const out = k * STEP_RUN
  const inner = (k - 1) * STEP_RUN
  if (side === 'xMin') return { x: p.x - out, z: p.z + offset, w: STEP_RUN, d: STAIR_WIDTH }
  if (side === 'xMax') return { x: p.x + p.w + inner, z: p.z + offset, w: STEP_RUN, d: STAIR_WIDTH }
  if (side === 'zMin') return { x: p.x + offset, z: p.z - out, w: STAIR_WIDTH, d: STEP_RUN }
  return { x: p.x + offset, z: p.z + p.d + inner, w: STAIR_WIDTH, d: STEP_RUN }
}

/** Escada reta até o topo da plataforma: degraus iguais, cada um subindo no máximo `STEP_MAX_RISE`. */
export function buildStairs(p: Surface, side: Side, offset: number): Surface[] {
  const count = Math.ceil(p.top / STEP_MAX_RISE)
  const rise = p.top / count
  const steps: Surface[] = []
  for (let i = 0; i < count - 1; i++) steps.push({ ...stepRect(p, side, count - 1 - i, offset), top: rise * (i + 1) })
  return steps
}

function unionRect(a: Rect, b: Rect): Rect {
  const x = Math.min(a.x, b.x)
  const z = Math.min(a.z, b.z)
  return { x, z, w: Math.max(a.x + a.w, b.x + b.w) - x, d: Math.max(a.z + a.d, b.z + b.d) - z }
}

/** Rampa da escada: cobre os degraus e mais um passo à frente, onde a reta das quinas chega ao chão. */
export function buildRamp(p: Surface, side: Side, offset: number): Ramp {
  const count = Math.ceil(p.top / STEP_MAX_RISE)
  return { ...unionRect(stepRect(p, side, 1, offset), stepRect(p, side, count, offset)), top: p.top, rise: OPPOSITE[side] }
}

/** Seis cantos (x, y, z) da cunha da rampa: base no chão e a aresta alta no lado `rise`. */
export function rampCorners(r: Ramp): number[] {
  const [x0, x1, z0, z1] = [r.x, r.x + r.w, r.z, r.z + r.d]
  const ground = [x0, 0, z0, x1, 0, z0, x0, 0, z1, x1, 0, z1]
  const high: Record<Side, number[]> = {
    xMin: [x0, r.top, z0, x0, r.top, z1],
    xMax: [x1, r.top, z0, x1, r.top, z1],
    zMin: [x0, r.top, z0, x1, r.top, z0],
    zMax: [x0, r.top, z1, x1, r.top, z1],
  }
  return [...ground, ...high[r.rise]]
}

function sideLength(p: Rect, side: Side): number {
  return side === 'xMin' || side === 'xMax' ? p.d : p.w
}

const ALL_SIDES: Side[] = ['xMin', 'xMax', 'zMin', 'zMax']

/**
 * Plataforma com escada num lado e posição sorteados. Colada na parede `hug`, a escada sai pela frente
 * (o lado oposto); solta, por qualquer lado. Null se não couber.
 */
function withStairs(rng: Rng, plan: RoomPlan, p: Surface, hug: Side | null): Platform | null {
  const side = hug ? OPPOSITE[hug] : rng.pick(ALL_SIDES)
  const room = sideLength(p, side) - STAIR_WIDTH
  if (room < 0) return null
  const offset = rng.pick([0.5, room / 2, room - 0.5].filter((o) => o >= 0 && o <= room))
  const stairs = buildStairs(p, side, offset)
  const ramp = buildRamp(p, side, offset)
  return fitsFeature(plan, [p, ramp], hug) ? { ...p, stairs, ramp } : null
}

function ledgeRect(plan: RoomPlan, side: Side, depth: number): Rect {
  const { W, D } = plan
  if (side === 'xMin') return { x: 0, z: LEDGE_INSET, w: depth, d: D - 2 * LEDGE_INSET }
  if (side === 'xMax') return { x: W - depth, z: LEDGE_INSET, w: depth, d: D - 2 * LEDGE_INSET }
  if (side === 'zMin') return { x: LEDGE_INSET, z: 0, w: W - 2 * LEDGE_INSET, d: depth }
  return { x: LEDGE_INSET, z: D - depth, w: W - 2 * LEDGE_INSET, d: depth }
}

/** Mezanino colado numa parede sem porta, com escada descendo para o meio da sala. */
export function proposeLedge(rng: Rng, plan: RoomPlan): Platform | null {
  const free = ALL_SIDES.filter((s) => plan.doors.every((d) => d.side !== s))
  if (free.length === 0) return null
  const side = rng.pick(free)
  const rect = ledgeRect(plan, side, rng.range(3, 4.5))
  if (sideLength(rect, OPPOSITE[side]) < LEDGE_MIN_LENGTH) return null
  const top = Math.min(rng.range(3, 4.2), plan.height - 4)
  return withStairs(rng, plan, { ...rect, top }, side)
}

/** Peça solta no meio da sala (torre alta ou tablado baixo), com escada num lado qualquer. */
export function proposeBlock(rng: Rng, plan: RoomPlan, size: [number, number], top: number): Platform | null {
  for (let i = 0; i < TRIES; i++) {
    const w = rng.range(size[0], size[1])
    const d = rng.range(size[0], size[1])
    const p = { x: rng.range(WALL_MARGIN, plan.W - WALL_MARGIN - w), z: rng.range(WALL_MARGIN, plan.D - WALL_MARGIN - d), w, d, top }
    const found = withStairs(rng, plan, p, null)
    if (found) return found
  }
  return null
}

/** Fosso alinhado à grade (para tirar as células do chão), longe da parede e das outras peças. */
export function proposePit(rng: Rng, plan: RoomPlan): Rect | null {
  const cellsW = Math.floor(plan.W / CELL)
  const cellsD = Math.floor(plan.D / CELL)
  const margin = PIT_MARGIN / CELL
  for (let i = 0; i < TRIES; i++) {
    const w = rng.int(2, 3)
    const d = rng.int(2, 4)
    if (cellsW - 2 * margin < w || cellsD - 2 * margin < d) return null
    const x = rng.int(margin, cellsW - margin - w)
    const z = rng.int(margin, cellsD - margin - d)
    const pit = { x: x * CELL, z: z * CELL, w: w * CELL, d: d * CELL }
    if (fitsFeature(plan, [pit])) return pit
  }
  return null
}
