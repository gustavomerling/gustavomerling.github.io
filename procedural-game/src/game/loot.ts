import type { Rng } from '../engine/rng'
import type { Capsule, Vec3 } from '../engine/vec'
import type { Block, Stage } from '../world/stage'
import { sphereHitsStage } from './collision'

/**
 * Pickups que caem dos inimigos: moedas de ouro e orbes de vida.
 * Pool de tamanho fixo (nada é criado no jogo). Cada pickup salta do corpo do inimigo até um ponto
 * de pouso escolhido na hora da morte, sempre no mesmo chão do inimigo (não cai do mezanino nem no fosso).
 * Perto do jogador, o pickup é puxado até ele (ímã) e coletado. Vida cheia: o orbe fica no chão.
 */

export type PickupKind = 'gold' | 'health'

export type Pickup = {
  active: boolean
  kind: PickupKind
  /** Ouro somado ou vida curada ao coletar. */
  value: number
  /** Posição atual (centro). Em repouso fica `LOOT.hover` acima do chão. */
  pos: Vec3
  from: Vec3
  to: Vec3
  /** Segundos desde que caiu: < `LOOT.popTime` = ainda saltando. */
  age: number
  /** Puxado pelo ímã: a partir daí segue o jogador até ser coletado. */
  pulled: boolean
}

export type LootPool = { items: Pickup[] }

/** O que coletar rendeu neste passo; o combate soma nos eventos. */
export type LootGain = { gold: number; healed: number }

export const LOOT = {
  /** Moedas por inimigo (min, max) e valor de cada uma. */
  coinsMin: 2,
  coinsMax: 4,
  coinValue: 5,
  /** Chance de um orbe de vida por inimigo e quanto ele cura. */
  healthChance: 0.3,
  healthValue: 20,
  /** Quão longe do corpo as moedas pousam (m). */
  scatterMin: 0.6,
  scatterMax: 1.4,
  popTime: 0.45,
  popHeight: 1.1,
  hover: 0.35,
  /** Raio (m) em que o ímã começa a puxar, velocidade do puxão e distância de coleta. */
  magnetRadius: 2.6,
  magnetSpeed: 11,
  collectRadius: 0.8,
}

const POOL_SIZE = 96
/** De onde a pilha salta, a partir do pé do inimigo (m). */
const DROP_HEIGHT = 1
const PICKUP_RADIUS = 0.25
/** Diferença de altura (m) que ainda conta como o mesmo chão. */
const SAME_GROUND = 0.05
/** Tentativas de achar um ponto de pouso livre antes de largar no pé do inimigo. */
const SCATTER_TRIES = 4

export function createLootPool(): LootPool {
  const items = Array.from({ length: POOL_SIZE }, (): Pickup => ({
    active: false,
    kind: 'gold',
    value: 0,
    pos: { x: 0, y: 0, z: 0 },
    from: { x: 0, y: 0, z: 0 },
    to: { x: 0, y: 0, z: 0 },
    age: 0,
    pulled: false,
  }))
  return { items }
}

export function clearLoot(pool: LootPool) {
  for (const p of pool.items) p.active = false
}

function containsXZ(b: Block, x: number, z: number): boolean {
  return Math.abs(x - b.position[0]) <= b.size[0] / 2 && Math.abs(z - b.position[2]) <= b.size[2] / 2
}

/** Altura do chão mais alto em (x, z) que não passa de `y`. Sem nenhum bloco embaixo: o fundo do mundo. */
export function groundBelow(stage: Stage, x: number, z: number, y: number): number {
  let ground = stage.floorY ?? 0
  for (const b of stage.blocks) {
    const top = b.position[1] + b.size[1] / 2
    if (top <= y + SAME_GROUND && top > ground && containsXZ(b, x, z)) ground = top
  }
  return ground
}

const probe: Vec3 = { x: 0, y: 0, z: 0 }

/** Dá para pousar em (x, z) no chão `y`: mesmo chão, nada no caminho nem no lugar. */
function canLand(stage: Stage, origin: Vec3, x: number, z: number): boolean {
  const y = origin.y
  if (Math.abs(groundBelow(stage, x, z, y) - y) > SAME_GROUND) return false
  for (const t of [0.5, 1]) {
    probe.x = origin.x + (x - origin.x) * t
    probe.y = y + LOOT.hover
    probe.z = origin.z + (z - origin.z) * t
    if (sphereHitsStage(stage, probe, PICKUP_RADIUS)) return false
  }
  return true
}

/** Escolhe onde o pickup pousa: um ponto em volta do pé, ou o próprio pé se nenhum servir. */
function landingSpot(stage: Stage, rng: Rng, feet: Vec3, out: Vec3) {
  out.x = feet.x
  out.z = feet.z
  for (let i = 0; i < SCATTER_TRIES; i++) {
    const angle = rng.range(0, Math.PI * 2)
    const dist = rng.range(LOOT.scatterMin, LOOT.scatterMax)
    const x = feet.x + Math.cos(angle) * dist
    const z = feet.z + Math.sin(angle) * dist
    if (canLand(stage, feet, x, z)) {
      out.x = x
      out.z = z
      break
    }
  }
  out.y = feet.y + LOOT.hover
}

function spawnPickup(pool: LootPool, kind: PickupKind, value: number): Pickup | null {
  const p = pool.items.find((item) => !item.active)
  if (!p) return null
  p.active = true
  p.kind = kind
  p.value = value
  p.age = 0
  p.pulled = false
  return p
}

const feet: Vec3 = { x: 0, y: 0, z: 0 }

function dropOne(pool: LootPool, ctx: { stage: Stage; rng: Rng }, kind: PickupKind, value: number) {
  const p = spawnPickup(pool, kind, value)
  if (!p) return
  p.from.x = feet.x
  p.from.y = feet.y + DROP_HEIGHT
  p.from.z = feet.z
  landingSpot(ctx.stage, ctx.rng, feet, p.to)
  p.pos.x = p.from.x
  p.pos.y = p.from.y
  p.pos.z = p.from.z
}

function placeFeet(body: Capsule) {
  feet.x = body.x
  feet.y = body.bottom
  feet.z = body.z
}

/** `count` orbes de vida em volta do corpo (o chefe furioso solta assim). */
export function dropOrbs(pool: LootPool, ctx: { stage: Stage; rng: Rng }, body: Capsule, count: number) {
  placeFeet(body)
  for (let i = 0; i < count; i++) dropOne(pool, ctx, 'health', LOOT.healthValue)
}

/** Inimigo morreu: solta moedas e, com sorte, um orbe de vida. Pool cheio: o resto se perde. */
export function dropLoot(pool: LootPool, ctx: { stage: Stage; rng: Rng }, body: Capsule) {
  placeFeet(body)
  const coins = ctx.rng.int(LOOT.coinsMin, LOOT.coinsMax)
  for (let i = 0; i < coins; i++) dropOne(pool, ctx, 'gold', LOOT.coinValue)
  if (ctx.rng.next() < LOOT.healthChance) dropOne(pool, ctx, 'health', LOOT.healthValue)
}

/** Salto em arco de `from` até `to`. */
function stepPop(p: Pickup) {
  const k = Math.min(1, p.age / LOOT.popTime)
  p.pos.x = p.from.x + (p.to.x - p.from.x) * k
  p.pos.z = p.from.z + (p.to.z - p.from.z) * k
  p.pos.y = p.from.y + (p.to.y - p.from.y) * k + Math.sin(Math.PI * k) * LOOT.popHeight
}

/** Puxa na direção do peito do jogador. Devolve a distância que falta. */
function pull(p: Pickup, target: Vec3, dt: number): number {
  const dx = target.x - p.pos.x
  const dy = target.y - p.pos.y
  const dz = target.z - p.pos.z
  const dist = Math.hypot(dx, dy, dz)
  const move = Math.min(dist, LOOT.magnetSpeed * dt)
  if (dist > 0) {
    p.pos.x += (dx / dist) * move
    p.pos.y += (dy / dist) * move
    p.pos.z += (dz / dist) * move
  }
  return dist - move
}

const chest: Vec3 = { x: 0, y: 0, z: 0 }

function collect(p: Pickup, gain: LootGain) {
  p.active = false
  if (p.kind === 'gold') gain.gold += p.value
  else gain.healed += p.value
}

/** Um pickup: salta, espera, é puxado e coletado. Orbe de vida com a vida cheia não é puxado. */
function stepPickup(p: Pickup, canHeal: boolean, dt: number, gain: LootGain) {
  p.age += dt
  if (p.age < LOOT.popTime) return stepPop(p)
  if (!p.pulled) {
    stepPop(p)
    const near = Math.hypot(chest.x - p.pos.x, chest.y - p.pos.y, chest.z - p.pos.z) < LOOT.magnetRadius
    p.pulled = near && (p.kind === 'gold' || canHeal)
    if (!p.pulled) return
  }
  if (pull(p, chest, dt) < LOOT.collectRadius) collect(p, gain)
}

/** Quem coleta: o corpo do jogador e se ele pode curar (vida abaixo do máximo). `CombatState` satisfaz. */
export type Collector = { player: Capsule; canHeal: boolean }

/** Um passo de todos os pickups. Soma o coletado em `gain`. */
export function stepLoot(pool: LootPool, who: Collector, dt: number, gain: LootGain) {
  const { player, canHeal } = who
  chest.x = player.x
  chest.y = (player.bottom + player.top) / 2
  chest.z = player.z
  for (const p of pool.items) if (p.active) stepPickup(p, canHeal, dt, gain)
}
