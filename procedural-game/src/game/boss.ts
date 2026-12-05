import type { Vec3 } from '../engine/vec'
import type { EnemySpawn } from '../world/stage'
import type { EnemyContext, EnemyState } from './enemy'
import type { ShotSpec } from './projectiles'

/**
 * Chefe do último andar: o Arquimago. Fica no centro da sala de saída e alterna três ataques,
 * cada um com um aviso longo (a esfera dele cresce) e um respiro depois:
 * - leque: projéteis abertos em volta da mira (sai do leque correndo ou passa entre dois);
 * - rajada: tiros seguidos na mira (strafe contínuo);
 * - anel: projéteis em todas as direções na altura do peito (fique no vão entre dois).
 * Abaixo de `enrageAt` da vida ele fica furioso: respiro menor, leque e anel mais cheios,
 * e solta orbes de vida uma vez (o combate chama `checkEnrage`).
 * Mutável de propósito: o painel de ajuste (só no dev) escreve aqui ao vivo.
 */
export const BOSS = {
  maxHp: 420,
  /** Aviso antes de cada ataque (s): mais longo que o do conjurador, os ataques são maiores. */
  windup: 0.8,
  /** Respiro entre um ataque e o aviso do próximo (s). */
  pause: 1.4,
  boltSpeed: 10,
  boltRadius: 0.4,
  boltDamage: 12,
  boltLife: 6,
  fanCount: 5,
  /** Ângulo entre dois projéteis vizinhos do leque (graus). */
  fanStep: 12,
  burstCount: 4,
  /** Intervalo entre os tiros da rajada (s). */
  burstGap: 0.22,
  ringCount: 14,
  /** Fração da vida em que ele fica furioso. */
  enrageAt: 0.5,
  /** Furioso: multiplica o respiro e soma projéteis ao leque e ao anel. */
  enragePause: 0.6,
  enrageFan: 2,
  enrageRing: 6,
  /** Orbes de vida que ele solta ao ficar furioso: o respiro da luta. */
  enrageOrbs: 2,
}

export type BossConfig = typeof BOSS

export const BOSS_DEFAULTS: Readonly<BossConfig> = Object.freeze({ ...BOSS })

/** Corpo do chefe (m): bem maior que o conjurador, alvo fácil e silhueta que se lê de longe. */
export const BOSS_RADIUS = 0.9
export const BOSS_HEIGHT = 3.4
/** De onde saem o leque e a rajada, a partir do pé (m). */
export const BOSS_HAND_HEIGHT = 2.4
/** O anel sai na altura do peito do jogador, mas nunca abaixo disto (m). */
const RING_MIN_HEIGHT = 0.8
/** Giro do anel a cada vez (rad): os vãos mudam de lugar, ninguém decora um canto seguro. */
const RING_TWIST = 2.39996

export type BossAttack = 'fan' | 'burst' | 'ring'
/** A ordem dos ataques: repete do começo depois do último. */
export const BOSS_CYCLE: readonly BossAttack[] = ['fan', 'burst', 'ring']

export function createBoss(spawn: EnemySpawn): EnemyState {
  const y = spawn.y ?? 0
  return {
    kind: 'boss',
    body: { x: spawn.x, z: spawn.z, bottom: y, top: y + BOSS_HEIGHT, radius: BOSS_RADIUS },
    hp: BOSS.maxHp,
    maxHp: BOSS.maxHp,
    alive: true,
    deadFor: 0,
    // Ao acordar, um respiro antes do primeiro aviso: o jogador entra na sala e se situa.
    cooldown: BOSS.pause,
    windup: 0,
    windupMax: BOSS.windup,
    flash: 0,
    awake: spawn.room === undefined,
    pattern: 0,
    volley: 0,
    enraged: false,
  }
}

const origin: Vec3 = { x: 0, y: 0, z: 0 }
const aim: Vec3 = { x: 0, y: 0, z: 0 }
const dir: Vec3 = { x: 0, y: 0, z: 0 }
const bolt: ShotSpec = { owner: 'boss', speed: 0, radius: 0, damage: 0, life: 0 }

function writeBolt() {
  bolt.speed = BOSS.boltSpeed
  bolt.radius = BOSS.boltRadius
  bolt.damage = BOSS.boltDamage
  bolt.life = BOSS.boltLife
}

/** Dispara de perto do corpo, na direção `d` (normalizada), a partir do centro em `origin`. */
function fireFrom(e: EnemyState, ctx: EnemyContext, d: Vec3) {
  const out = e.body.radius + BOSS.boltRadius + 0.05
  const x = origin.x
  const y = origin.y
  const z = origin.z
  origin.x += d.x * out
  origin.y += d.y * out
  origin.z += d.z * out
  ctx.fire(bolt, origin, d)
  origin.x = x
  origin.y = y
  origin.z = z
}

/** Mira da mão até o peito do jogador. */
function aimAtTarget(e: EnemyState, ctx: EnemyContext) {
  origin.x = e.body.x
  origin.y = e.body.bottom + BOSS_HAND_HEIGHT
  origin.z = e.body.z
  const dx = ctx.target.x - origin.x
  const dy = ctx.target.y - origin.y
  const dz = ctx.target.z - origin.z
  const len = Math.hypot(dx, dy, dz) || 1
  aim.x = dx / len
  aim.y = dy / len
  aim.z = dz / len
}

/** Gira a mira em torno do eixo vertical por `angle` (rad). */
function turnAim(angle: number) {
  const c = Math.cos(angle)
  const s = Math.sin(angle)
  dir.x = aim.x * c - aim.z * s
  dir.y = aim.y
  dir.z = aim.x * s + aim.z * c
}

/** Projéteis do leque e do anel agora (furioso tem mais). */
export function fanCount(e: EnemyState): number {
  return BOSS.fanCount + (e.enraged ? BOSS.enrageFan : 0)
}

export function ringCount(e: EnemyState): number {
  return BOSS.ringCount + (e.enraged ? BOSS.enrageRing : 0)
}

function fireFan(e: EnemyState, ctx: EnemyContext) {
  aimAtTarget(e, ctx)
  const n = fanCount(e)
  const step = (BOSS.fanStep * Math.PI) / 180
  for (let i = 0; i < n; i++) {
    turnAim((i - (n - 1) / 2) * step)
    fireFrom(e, ctx, dir)
  }
}

function fireAimed(e: EnemyState, ctx: EnemyContext) {
  aimAtTarget(e, ctx)
  fireFrom(e, ctx, aim)
}

function fireRing(e: EnemyState, ctx: EnemyContext) {
  origin.x = e.body.x
  origin.y = Math.max(e.body.bottom + RING_MIN_HEIGHT, ctx.target.y)
  origin.z = e.body.z
  const n = ringCount(e)
  const twist = e.pattern * RING_TWIST
  for (let i = 0; i < n; i++) {
    const a = twist + (i / n) * Math.PI * 2
    dir.x = Math.cos(a)
    dir.y = 0
    dir.z = Math.sin(a)
    fireFrom(e, ctx, dir)
  }
}

function pause(e: EnemyState): number {
  return BOSS.pause * (e.enraged ? BOSS.enragePause : 1)
}

/** Fim do aviso: solta o ataque da vez e passa para o próximo do ciclo. */
function unleash(e: EnemyState, ctx: EnemyContext) {
  const attack = BOSS_CYCLE[e.pattern % BOSS_CYCLE.length]
  writeBolt()
  if (attack === 'fan') fireFan(e, ctx)
  else if (attack === 'ring') fireRing(e, ctx)
  else fireAimed(e, ctx)
  e.pattern += 1
  e.volley = attack === 'burst' ? BOSS.burstCount - 1 : 0
  e.cooldown = e.volley > 0 ? BOSS.burstGap : pause(e)
}

/** Resto da rajada: um tiro a cada `burstGap`, sem aviso entre eles. */
function stepVolley(e: EnemyState, ctx: EnemyContext, dt: number) {
  e.cooldown -= dt
  if (e.cooldown > 0) return
  writeBolt()
  fireAimed(e, ctx)
  e.volley -= 1
  e.cooldown = e.volley > 0 ? BOSS.burstGap : pause(e)
}

/** Um passo do chefe: rajada em curso → aviso → ataque → respiro. Não precisa ver o jogador: a sala é dele. */
export function stepBoss(e: EnemyState, ctx: EnemyContext, dt: number) {
  e.flash = Math.max(0, e.flash - dt)
  if (!e.alive) {
    e.deadFor += dt
    return
  }
  if (!e.awake) return
  if (e.volley > 0) return stepVolley(e, ctx, dt)
  if (e.windup > 0) {
    e.windup -= dt
    if (e.windup > 0) return
    e.windup = 0
    return unleash(e, ctx)
  }
  e.cooldown = Math.max(0, e.cooldown - dt)
  if (e.cooldown > 0) return
  e.windup = BOSS.windup
  e.windupMax = BOSS.windup
}

/** Depois de um golpe: true uma vez só, quando a vida cai abaixo de `enrageAt` (vivo). */
export function checkEnrage(e: EnemyState): boolean {
  if (e.kind !== 'boss' || e.enraged || !e.alive || e.hp > e.maxHp * BOSS.enrageAt) return false
  e.enraged = true
  return true
}
