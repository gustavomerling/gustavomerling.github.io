import type { Corridor } from '../world/corridors'
import { CELL, MAP_CELLS, type Room, type RoomKind } from '../world/dungeon'
import type { Level } from '../world/level'
import type { Rect } from '../world/rooms'
import { raisedSurfaces, type RoomTerrain } from '../world/terrain'

/** Desenho 2D, visto de cima, do layout da masmorra (debug). x → direita, z → baixo. */

export const ROOM_COLORS: Record<RoomKind, string> = {
  spawn: '#3fb27f',
  combat: '#4d6a9a',
  exit: '#d9a13b',
  shop: '#b07be0',
}
const BACKGROUND = '#15171c'
const GRID = '#ffffff10'
const CORRIDOR = '#8a8f99'
const DOOR = '#ff6b5a'
const LABEL = '#e6e8eb'
export const COVER_COLOR = '#1d2433'
const RAISED_COLOR = '#b3a690'
const PIT_COLOR = '#ff5a1a'

export type DrawOptions = { cell: number; showGrid: boolean; showLabels: boolean }

function drawGrid(ctx: CanvasRenderingContext2D, cell: number): void {
  const size = MAP_CELLS * cell
  ctx.strokeStyle = GRID
  ctx.lineWidth = 1
  ctx.beginPath()
  for (let i = 0; i <= MAP_CELLS; i++) {
    const p = i * cell + 0.5
    ctx.moveTo(p, 0)
    ctx.lineTo(p, size)
    ctx.moveTo(0, p)
    ctx.lineTo(size, p)
  }
  ctx.stroke()
}

function drawRoom(ctx: CanvasRenderingContext2D, room: Room, cell: number): void {
  ctx.fillStyle = ROOM_COLORS[room.kind]
  ctx.fillRect(room.x * cell, room.z * cell, room.w * cell, room.d * cell)
  ctx.strokeStyle = '#00000080'
  ctx.lineWidth = 2
  ctx.strokeRect(room.x * cell + 1, room.z * cell + 1, room.w * cell - 2, room.d * cell - 2)
}

function drawCorridor(ctx: CanvasRenderingContext2D, corridor: Corridor, cell: number): void {
  ctx.fillStyle = CORRIDOR
  for (const c of corridor.cells) ctx.fillRect(c.x * cell, c.z * cell, cell, cell)
  ctx.fillStyle = DOOR
  const inset = Math.max(1, cell * 0.2)
  for (const d of corridor.doors) {
    ctx.fillRect(d.x * cell + inset, d.z * cell + inset, cell - inset * 2, cell - inset * 2)
  }
}

function drawLabels(ctx: CanvasRenderingContext2D, rooms: Room[], cell: number): void {
  ctx.fillStyle = LABEL
  ctx.font = `600 ${Math.max(10, cell)}px system-ui, sans-serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  rooms.forEach((r, i) => {
    const tag = r.kind === 'spawn' ? 'S' : r.kind === 'exit' ? 'E' : String(i)
    ctx.fillText(tag, (r.x + r.w / 2) * cell, (r.z + r.d / 2) * cell)
  })
}

/** Retângulos em metros: CELL m = `cell` px. */
function drawRects(ctx: CanvasRenderingContext2D, rects: Rect[], cell: number, color: string): void {
  const k = cell / CELL
  ctx.fillStyle = color
  for (const r of rects) ctx.fillRect(r.x * k, r.z * k, r.w * k, r.d * k)
}

/** Plataformas e escadas em bege, fossos de lava em laranja. */
function drawTerrain(ctx: CanvasRenderingContext2D, t: RoomTerrain, cell: number): void {
  drawRects(ctx, raisedSurfaces(t), cell, RAISED_COLOR)
  drawRects(ctx, t.pits, cell, PIT_COLOR)
}

export function drawDungeon(ctx: CanvasRenderingContext2D, level: Level, options: DrawOptions): void {
  const { cell } = options
  const { dungeon } = level
  ctx.fillStyle = BACKGROUND
  ctx.fillRect(0, 0, MAP_CELLS * cell, MAP_CELLS * cell)
  if (options.showGrid) drawGrid(ctx, cell)
  for (const corridor of dungeon.corridors) drawCorridor(ctx, corridor, cell)
  for (const room of dungeon.rooms) drawRoom(ctx, room, cell)
  for (const t of level.terrain) drawTerrain(ctx, t, cell)
  for (const cover of level.cover) drawRects(ctx, cover, cell, COVER_COLOR)
  if (options.showLabels) drawLabels(ctx, dungeon.rooms, cell)
}
