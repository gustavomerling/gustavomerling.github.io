import { createRng, type Rng } from '../engine/rng'
import { CELL, type Dungeon, type Room } from './dungeon'
import { CORRIDOR_HEIGHT, PIT_DEPTH, type RoomTerrain } from './terrain'

/**
 * Luzes do nível (com teto, a luz de fora não entra): lâmpadas no teto de cada sala, numa cor própria
 * da sala, lâmpadas nos corredores e o brilho da lava no fundo dos fossos. Dados puros; o render
 * acende só as mais próximas da câmera.
 */

/** Ponto de luz (m). `intensity` em candela (decaimento físico, 2); `range` corta a luz além disso. */
export type LightSpot = {
  x: number
  y: number
  z: number
  color: number
  intensity: number
  range: number
  /** Tem luminária visível (a lava não tem: o brilho vem do chão). */
  fixture: boolean
}

/** Sal do RNG das cores: mudar a luz não mexe em mais nada. */
const LIGHT_SALT = 0x2545f491
/** Distância entre lâmpadas no teto de uma sala (m). */
const ROOM_LAMP_SPACING = 11
/** Lâmpada logo abaixo do teto (m). */
const LAMP_DROP = 0.7
/** Intensidade por m² de pé-direito: sala alta pede lâmpada mais forte para o chão não ficar escuro. */
const ROOM_POWER = 1.6
const ROOM_REACH = 2.4
/** Uma lâmpada a cada tantas células de corredor. */
const CORRIDOR_LAMP_EVERY = 5
const CORRIDOR_LAMP = { color: 0xffb070, intensity: 14, range: 9 }
const LAVA_LIGHT = { color: 0xff5a1a, intensity: 70, range: 13 }

/** Cores possíveis de uma sala de combate: tocha, branco quente, frio, arcano, esverdeado. */
const COMBAT_TINTS = [0xffa25a, 0xffd59a, 0x9ab8ff, 0xc89bff, 0x8cf0c0]
const SPAWN_TINT = 0xffe2b0
const EXIT_TINT = 0x9fd8ff
/** Loja: dourado, para destacar das salas de combate. */
const SHOP_TINT = 0xffc95a

function roomTint(rng: Rng, room: Room): number {
  if (room.kind === 'spawn') return SPAWN_TINT
  if (room.kind === 'exit') return EXIT_TINT
  if (room.kind === 'shop') return SHOP_TINT
  return rng.pick(COMBAT_TINTS)
}

/** Grade de lâmpadas no teto da sala, espaçadas por igual. */
function roomLamps(room: Room, height: number, color: number): LightSpot[] {
  const W = room.w * CELL
  const D = room.d * CELL
  const nx = Math.max(1, Math.round(W / ROOM_LAMP_SPACING))
  const nz = Math.max(1, Math.round(D / ROOM_LAMP_SPACING))
  const lamps: LightSpot[] = []
  for (let i = 0; i < nx; i++) {
    for (let j = 0; j < nz; j++) {
      lamps.push({
        x: room.x * CELL + ((i + 0.5) / nx) * W,
        y: height - LAMP_DROP,
        z: room.z * CELL + ((j + 0.5) / nz) * D,
        color,
        intensity: ROOM_POWER * height * height,
        range: height * ROOM_REACH,
        fixture: true,
      })
    }
  }
  return lamps
}

/** Lâmpadas ao longo do corredor; corredor curto ganha uma no meio. */
function corridorLamps(dungeon: Dungeon): LightSpot[] {
  return dungeon.corridors.flatMap((c) => {
    const picks = c.cells.filter((_, i) => i % CORRIDOR_LAMP_EVERY === Math.floor(CORRIDOR_LAMP_EVERY / 2))
    const cells = picks.length > 0 ? picks : [c.cells[Math.floor(c.cells.length / 2)]]
    return cells.map((cell) => ({
      x: (cell.x + 0.5) * CELL,
      y: CORRIDOR_HEIGHT - LAMP_DROP / 2,
      z: (cell.z + 0.5) * CELL,
      ...CORRIDOR_LAMP,
      fixture: true,
    }))
  })
}

function lavaGlow(terrain: RoomTerrain[]): LightSpot[] {
  return terrain.flatMap((t) =>
    t.pits.map((p) => ({ x: p.x + p.w / 2, y: -PIT_DEPTH + 1.5, z: p.z + p.d / 2, ...LAVA_LIGHT, fixture: false })),
  )
}

export function levelLights(seed: number, dungeon: Dungeon, terrain: RoomTerrain[]): LightSpot[] {
  const rng = createRng((seed ^ LIGHT_SALT) >>> 0)
  const rooms = dungeon.rooms.flatMap((room, i) => roomLamps(room, terrain[i].height, roomTint(rng, room)))
  return [...rooms, ...corridorLamps(dungeon), ...lavaGlow(terrain)]
}
