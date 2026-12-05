import type { EncounterState } from '../game/encounters'
import type { ExplorationState } from '../game/exploration'
import { CELL, MAP_CELLS, type Room } from '../world/dungeon'
import type { Level } from '../world/level'
import type { Rect } from '../world/rooms'
import { raisedSurfaces } from '../world/terrain'

/**
 * Minimapa visto de cima (x → direita, z → baixo). Só aparece o que o jogador já pisou (`game/exploration`).
 * Fundo redesenhado só quando algo novo é descoberto; sala trancada e jogador a cada frame.
 */

/** Pixels por célula da grade. */
export const MINIMAP_CELL = 3
export const MINIMAP_SIZE = MAP_CELLS * MINIMAP_CELL
const K = MINIMAP_CELL / CELL

const COLORS = {
  corridor: '#6d727c',
  combat: '#3e5478',
  spawn: '#3fb27f',
  exit: '#e0a83c',
  shop: '#9a6bd0',
  cover: '#1d2433',
  raised: '#8f877a',
  pit: '#ff5a1a',
  active: '#e0483acc',
  cleared: '#7fa6d955',
  gate: '#ff3a2a',
  player: '#ffffff',
  label: '#ffffff',
}

function fillRect(ctx: CanvasRenderingContext2D, r: Rect) {
  ctx.fillRect(r.x * K, r.z * K, r.w * K, r.d * K)
}

function roomRect(room: Room): Rect {
  return { x: room.x * CELL, z: room.z * CELL, w: room.w * CELL, d: room.d * CELL }
}

function label(ctx: CanvasRenderingContext2D, room: Room, text: string) {
  const x = (room.x + room.w / 2) * MINIMAP_CELL
  const z = (room.z + room.d / 2) * MINIMAP_CELL
  ctx.font = '700 9px system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.lineWidth = 3
  ctx.strokeStyle = '#000000cc'
  ctx.strokeText(text, x, z)
  ctx.fillStyle = COLORS.label
  ctx.fillText(text, x, z)
}

/** Corredores e salas já pisados (início verde, saída dourada, loja roxa), plataformas, fossos e cobertura deles, e os rótulos INÍCIO, SAÍDA e LOJA. */
export function drawMinimapBase(ctx: CanvasRenderingContext2D, level: Level, seen: ExplorationState) {
  const { rooms, corridors, spawn, exit } = level.dungeon
  ctx.clearRect(0, 0, MINIMAP_SIZE, MINIMAP_SIZE)
  ctx.fillStyle = COLORS.corridor
  corridors.forEach((c, i) => {
    if (!seen.corridors[i]) return
    for (const cell of c.cells) ctx.fillRect(cell.x * MINIMAP_CELL, cell.z * MINIMAP_CELL, MINIMAP_CELL, MINIMAP_CELL)
  })
  rooms.forEach((room, i) => {
    if (!seen.rooms[i]) return
    ctx.fillStyle = COLORS[room.kind]
    fillRect(ctx, roomRect(room))
    ctx.fillStyle = COLORS.raised
    for (const r of raisedSurfaces(level.terrain[i])) fillRect(ctx, r)
    ctx.fillStyle = COLORS.pit
    for (const r of level.terrain[i].pits) fillRect(ctx, r)
    ctx.fillStyle = COLORS.cover
    for (const r of level.cover[i]) fillRect(ctx, r)
  })
  if (seen.rooms[spawn]) label(ctx, rooms[spawn], 'INÍCIO')
  if (seen.rooms[exit]) label(ctx, rooms[exit], level.final ? 'CHEFE' : 'SAÍDA')
  if (level.shop && seen.rooms[level.shop.room]) label(ctx, rooms[level.shop.room], 'LOJA')
}

/** Sala trancada em vermelho com os portões, salas limpas clareadas. */
function drawEncounters(ctx: CanvasRenderingContext2D, encounters: EncounterState, level: Level) {
  for (let i = 0; i < encounters.rooms.length; i++) {
    const r = encounters.rooms[i]
    if (level.dungeon.rooms[i].kind !== 'combat' || r.phase === 'idle') continue
    ctx.fillStyle = r.phase === 'active' ? COLORS.active : COLORS.cleared
    fillRect(ctx, r.area)
    if (r.phase !== 'active') continue
    ctx.fillStyle = COLORS.gate
    for (const g of r.gates) fillRect(ctx, g)
  }
}

/** Seta do jogador: ponta na direção da mira (`dirX`, `dirZ` no chão). */
function drawPlayer(ctx: CanvasRenderingContext2D, x: number, z: number, angle: number) {
  ctx.save()
  ctx.translate(x * K, z * K)
  ctx.rotate(angle)
  ctx.beginPath()
  ctx.moveTo(6, 0)
  ctx.lineTo(-4, 4)
  ctx.lineTo(-2, 0)
  ctx.lineTo(-4, -4)
  ctx.closePath()
  ctx.fillStyle = COLORS.player
  ctx.strokeStyle = '#000000'
  ctx.lineWidth = 1.5
  ctx.stroke()
  ctx.fill()
  ctx.restore()
}

export type MinimapFrame = { level: Level; encounters: EncounterState; x: number; z: number; dirX: number; dirZ: number }

export function drawMinimapFrame(ctx: CanvasRenderingContext2D, base: CanvasImageSource, f: MinimapFrame) {
  ctx.clearRect(0, 0, MINIMAP_SIZE, MINIMAP_SIZE)
  ctx.drawImage(base, 0, 0, MINIMAP_SIZE, MINIMAP_SIZE)
  drawEncounters(ctx, f.encounters, f.level)
  drawPlayer(ctx, f.x, f.z, Math.atan2(f.dirZ, f.dirX))
}
