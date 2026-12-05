import type { Rng } from '../engine/rng'
import { CELL, type Room } from './dungeon'

/**
 * Gabaritos de sala (M3, passo 3): cobertura dentro das salas de combate.
 * Tudo em metros a partir do canto da grade (célula x → x * CELL m).
 */

/** Retângulo no chão (m): canto mínimo (x, z) e tamanho (w, d). */
export type Rect = { x: number; z: number; w: number; d: number }

/** Altura da cobertura (m): acima do pulo máximo (3 m) + autostep, para não dar para subir nem pular por cima. */
export const COVER_HEIGHT = 3.6
/** Faixa livre entre a cobertura e a parede (m): corredor de volta da sala, nenhuma porta fica bloqueada. */
export const WALL_CLEARANCE = 1.5
/** Vão mínimo entre duas peças de cobertura (m): ninguém fica preso entre elas. */
export const COVER_GAP = 1.5
/** Sala com lado menor que isso (m) não usa o gabarito de bloco central. */
const CENTER_MIN_SIDE = 14
const SCATTER_ATTEMPTS = 40

export type TemplateName = 'pillars' | 'center' | 'bars' | 'scatter'

/** Gera peças em coordenadas locais da sala (0..W, 0..D). Peças que não cabem são descartadas depois. */
type Template = (rng: Rng, W: number, D: number) => Rect[]

function centered(cx: number, cz: number, w: number, d: number): Rect {
  return { x: cx - w / 2, z: cz - d / 2, w, d }
}

/** Quatro pilares nos quartos da sala, ou só dois na diagonal. */
const pillars: Template = (rng, W, D) => {
  const s = rng.range(1.2, 2)
  const all = [
    centered(W / 4, D / 4, s, s),
    centered((3 * W) / 4, (3 * D) / 4, s, s),
    centered((3 * W) / 4, D / 4, s, s),
    centered(W / 4, (3 * D) / 4, s, s),
  ]
  return rng.next() < 0.5 ? all.slice(0, 2) : all
}

/** Um bloco grande no meio: força a circular em volta. */
const center: Template = (rng, W, D) => {
  const side = Math.min(W, D)
  return [centered(W / 2, D / 2, rng.range(2.5, side * 0.3), rng.range(2.5, side * 0.3))]
}

/** Duas muretas paralelas ao lado maior, dividindo a sala em três faixas. */
const bars: Template = (rng, W, D) => {
  const length = Math.max(W, D) * rng.range(0.35, 0.5)
  const thick = 0.8
  if (W >= D) return [centered(W / 2, D / 4, length, thick), centered(W / 2, (3 * D) / 4, length, thick)]
  return [centered(W / 4, D / 2, thick, length), centered((3 * W) / 4, D / 2, thick, length)]
}

/** Blocos soltos sorteados; os que encostam em outro ou na parede são descartados. */
const scatter: Template = (rng, W, D) => {
  const wanted = rng.int(3, 6)
  const placed: Rect[] = []
  for (let i = 0; i < SCATTER_ATTEMPTS && placed.length < wanted; i++) {
    const w = rng.range(1, 2.5)
    const d = rng.range(1, 2.5)
    const piece = { x: rng.range(0, W - w), z: rng.range(0, D - d), w, d }
    if (fitsCover(piece, W, D, placed)) placed.push(piece)
  }
  return placed
}

const TEMPLATES: Record<TemplateName, Template> = { pillars, center, bars, scatter }

/** Distância entre dois retângulos no eixo em que estão mais separados (negativa se sobrepõem). */
export function rectGap(a: Rect, b: Rect): number {
  return Math.max(b.x - (a.x + a.w), a.x - (b.x + b.w), b.z - (a.z + a.d), a.z - (b.z + b.d))
}

/** Peça dentro da sala com faixa livre até a parede e vão até as outras peças. */
export function fitsCover(piece: Rect, W: number, D: number, placed: Rect[]): boolean {
  const inside =
    piece.x >= WALL_CLEARANCE &&
    piece.z >= WALL_CLEARANCE &&
    piece.x + piece.w <= W - WALL_CLEARANCE &&
    piece.z + piece.d <= D - WALL_CLEARANCE
  return inside && placed.every((p) => rectGap(piece, p) >= COVER_GAP)
}

function templatesFor(W: number, D: number): TemplateName[] {
  const names: TemplateName[] = ['pillars', 'bars', 'scatter']
  return Math.min(W, D) >= CENTER_MIN_SIDE ? [...names, 'center'] : names
}

/** Gabarito sorteado para a sala; spawn e saída ficam vazias. */
export function pickTemplate(rng: Rng, room: Room): TemplateName | null {
  if (room.kind !== 'combat') return null
  return rng.pick(templatesFor(room.w * CELL, room.d * CELL))
}

/**
 * Cobertura da sala em metros da grade. Vale para qualquer gabarito: só entra peça que cabe.
 * `avoid` (m da grade): relevo da sala (plataformas, escadas, fossos); a cobertura fica a `COVER_GAP` dele.
 */
export function roomCover(rng: Rng, room: Room, avoid: Rect[] = []): Rect[] {
  const name = pickTemplate(rng, room)
  if (!name) return []
  const W = room.w * CELL
  const D = room.d * CELL
  const ox = room.x * CELL
  const oz = room.z * CELL
  const local = avoid.map((r) => ({ x: r.x - ox, z: r.z - oz, w: r.w, d: r.d }))
  const kept: Rect[] = []
  for (const piece of TEMPLATES[name](rng, W, D)) {
    if (fitsCover(piece, W, D, kept) && local.every((a) => rectGap(piece, a) >= COVER_GAP)) kept.push(piece)
  }
  return kept.map((p) => ({ ...p, x: p.x + ox, z: p.z + oz }))
}
