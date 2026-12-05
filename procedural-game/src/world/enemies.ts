import type { Rng } from '../engine/rng'
import type { Door } from './corridors'
import { BASE_THREAT, type Threat } from './difficulty'
import { CELL, roomCenter, type Dungeon, type Room } from './dungeon'
import type { Rect } from './rooms'
import type { Surface } from './features'
import type { EnemySpawn } from './stage'
import { terrainFootprints, type RoomTerrain } from './terrain'

/**
 * Inimigos por sala de combate (M3, passo 5). Spawn e saída ficam vazias.
 * No chão, cada ponto fica longe da parede, da cobertura, do relevo e das portas;
 * em cima de plataforma, longe da beira. Sempre longe das portas:
 * quem entra na sala não dá de cara com um conjurador encostado na porta.
 */

/** Folga até a parede (m): raio do conjurador (0,45) + margem. */
export const ENEMY_WALL_GAP = 1
/** Folga até a cobertura (m): o corpo não encosta no bloco. */
export const ENEMY_COVER_GAP = 0.8
/** Distância mínima até o centro de uma porta da sala (m). */
export const ENEMY_DOOR_DISTANCE = 4.5
/** Distância mínima entre dois inimigos (m). */
export const ENEMY_SPACING = 2.5
/** Quantos inimigos no máximo numa sala no andar 1. Mais fundo, o teto sobe `threat.extraEnemies`. */
export const ENEMIES_MAX = 4
/** Teto absoluto por sala, em qualquer andar. */
export const ENEMIES_CAP = 6
/** Área (m²) que vale um inimigo a mais além do sorteio base (1 ou 2). */
const AREA_PER_EXTRA = 400
/** Tentativas por inimigo. */
const PLACE_ATTEMPTS = 40
/** Folga do conjurador até a beira da plataforma (m): não nasce com o pé no vazio. */
export const DECK_INSET = 1

/** Teto de inimigos por sala no andar da ameaça. */
export function roomEnemyCap(threat: Threat): number {
  return Math.min(ENEMIES_CAP, ENEMIES_MAX + Math.ceil(threat.extraEnemies))
}

/**
 * Quantos inimigos a sala pede: 1–2 numa sala pequena, até `ENEMIES_MAX` numa grande (andar 1).
 * Mais fundo, cada sala pede `threat.extraEnemies` a mais; a parte fracionária vira chance, decidida
 * por um sorteio da sala (`roll`). Os dois sorteios acontecem em qualquer andar, então os pontos
 * sorteados depois são os mesmos, e com o mesmo `roll` um extra maior nunca dá menos inimigos.
 */
export function enemyBudget(rng: Rng, room: Room, threat: Threat = BASE_THREAT): number {
  const area = room.w * CELL * room.d * CELL
  const base = rng.int(1, 2) + Math.floor(area / AREA_PER_EXTRA)
  const roll = rng.next()
  const extra = Math.max(0, Math.ceil(threat.extraEnemies - roll))
  return Math.min(roomEnemyCap(threat), base + extra)
}

/** O chefe: no centro da sala de saída (onde o portal aparece quando ele morre). */
export function bossSpawn(dungeon: Dungeon): EnemySpawn {
  const c = roomCenter(dungeon.rooms[dungeon.exit])
  return { x: c.x * CELL, z: c.z * CELL, y: 0, room: dungeon.exit, kind: 'boss' }
}

/** Distância de um ponto até um retângulo (0 se dentro). */
export function distanceToRect(r: Rect, x: number, z: number): number {
  const dx = Math.max(r.x - x, 0, x - (r.x + r.w))
  const dz = Math.max(r.z - z, 0, z - (r.z + r.d))
  return Math.hypot(dx, dz)
}

/** Centro da célula da porta (m). */
export function doorCenter(door: Door): { x: number; z: number } {
  return { x: (door.x + 0.5) * CELL, z: (door.z + 0.5) * CELL }
}

/** O que o sorteio lê do andar: salas e portas, cobertura e relevo por sala e a dificuldade. */
export type EnemyFloor = { dungeon: Dungeon; cover: Rect[][]; terrain: RoomTerrain[]; threat: Threat }

type Spot = { x: number; z: number; y: number }
type Limits = { blocked: Rect[]; doors: { x: number; z: number }[]; placed: Spot[] }

const NO_DECKS: Surface[] = []

function spacedOut(p: Spot, limits: Limits): boolean {
  if (limits.doors.some((d) => Math.hypot(d.x - p.x, d.z - p.z) < ENEMY_DOOR_DISTANCE)) return false
  return limits.placed.every((e) => Math.hypot(e.x - p.x, e.z - p.z) >= ENEMY_SPACING)
}

/** No chão: longe da cobertura, das plataformas, escadas e fossos, das portas e dos outros. */
function fitsFloor(p: Spot, limits: Limits): boolean {
  return limits.blocked.every((r) => distanceToRect(r, p.x, p.z) >= ENEMY_COVER_GAP) && spacedOut(p, limits)
}

/** Plataformas com topo largo o bastante para um conjurador ficar longe da beira. */
function decksOf(t: RoomTerrain): Surface[] {
  return t.platforms.filter((p) => p.w > 2 * DECK_INSET + 0.5 && p.d > 2 * DECK_INSET + 0.5)
}

function deckSpot(rng: Rng, decks: Surface[]): Spot {
  const deck = rng.pick(decks)
  return {
    x: rng.range(deck.x + DECK_INSET, deck.x + deck.w - DECK_INSET),
    z: rng.range(deck.z + DECK_INSET, deck.z + deck.d - DECK_INSET),
    y: deck.top,
  }
}

function floorSpot(rng: Rng, room: Room): Spot {
  return {
    x: rng.range(room.x * CELL + ENEMY_WALL_GAP, (room.x + room.w) * CELL - ENEMY_WALL_GAP),
    z: rng.range(room.z * CELL + ENEMY_WALL_GAP, (room.z + room.d) * CELL - ENEMY_WALL_GAP),
    y: 0,
  }
}

/** Um inimigo: em cima de plataforma ou no chão, com algumas tentativas. Desiste se a sala estiver cheia. */
function placeOne(rng: Rng, room: Room, decks: Surface[], limits: Limits) {
  for (let i = 0; i < PLACE_ATTEMPTS; i++) {
    const p = decks.length > 0 ? deckSpot(rng, decks) : floorSpot(rng, room)
    const fits = decks.length > 0 ? spacedOut(p, limits) : fitsFloor(p, limits)
    if (fits) return void limits.placed.push(p)
  }
}

/**
 * Pontos de inimigo da sala `index`, em metros da grade. Com plataforma, alternam: o 1º, 3º, 5º... nascem
 * em cima dela, os outros no chão. Um de cada vez e em ordem: o andar fundo, que pede mais, começa pelos
 * mesmos pontos do andar 1. Sorteio com rejeição: sala apertada sai com menos.
 */
export function roomEnemies(rng: Rng, floor: EnemyFloor, index: number): EnemySpawn[] {
  const { dungeon, threat } = floor
  const room = dungeon.rooms[index]
  if (room.kind !== 'combat') return []
  const wanted = enemyBudget(rng, room, threat)
  const decks = decksOf(floor.terrain[index])
  const doors = dungeon.corridors.flatMap((c) => c.doors).filter((d) => d.room === index)
  const blocked = [...floor.cover[index], ...terrainFootprints(floor.terrain[index])]
  const limits: Limits = { blocked, doors: doors.map(doorCenter), placed: [] }
  for (let k = 0; k < wanted; k++) placeOne(rng, room, k % 2 === 0 ? decks : NO_DECKS, limits)
  return limits.placed.map((p) => ({ x: p.x, z: p.z, y: p.y, room: index }))
}
