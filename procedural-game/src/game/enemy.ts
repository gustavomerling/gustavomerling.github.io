import type { Rng } from '../engine/rng'
import type { Capsule, Vec3 } from '../engine/vec'
import { BASE_THREAT, type Threat } from '../world/difficulty'
import type { EnemyKind, EnemySpawn, Stage } from '../world/stage'
import { hasLineOfSight } from './collision'
import type { ShotSpec } from './projectiles'

/**
 * Conjurador: fica parado e atira projéteis lentos na direção do jogador.
 * Antes de cada disparo ele brilha (`windup`): é o aviso que deixa o jogador esquivar.
 * Mutável de propósito: o painel de ajuste (só no dev) escreve aqui ao vivo.
 * Valores do andar 1: mais fundo, `Stage.threat` multiplica velocidade do projétil e intervalo de disparo.
 */
export const CASTER = {
  maxHp: 36,
  /** Aviso antes do disparo (s). */
  windup: 0.5,
  /** Intervalo médio entre disparos (s). Cada intervalo varia ±25% para não virar metrônomo. */
  fireInterval: 1.8,
  /** Só atira se o jogador estiver mais perto que isso (m). */
  range: 32,
  /** Velocidade do projétil (m/s): lenta e legível, dá para esquivar no strafe. */
  boltSpeed: 9,
  boltRadius: 0.3,
  boltDamage: 10,
  boltLife: 5,
}

export type CasterConfig = typeof CASTER

export const CASTER_DEFAULTS: Readonly<CasterConfig> = Object.freeze({ ...CASTER })

/** Corpo do conjurador (m). */
export const CASTER_RADIUS = 0.45
export const CASTER_HEIGHT = 1.9
/** De onde sai o projétil, a partir do pé (m). */
const HAND_HEIGHT = 1.4
/** Quanto tempo o corpo leva para sumir depois de morrer (s). */
export const DEATH_DURATION = 0.35
/** Quanto tempo o corpo pisca branco ao levar dano (s). */
export const HIT_FLASH = 0.12

export type EnemyState = {
  kind: EnemyKind
  body: Capsule
  hp: number
  /** Vida cheia: a barra do chefe e o limiar de fúria leem daqui. */
  maxHp: number
  alive: boolean
  /** Segundos desde a morte; o render encolhe o corpo por `DEATH_DURATION`. */
  deadFor: number
  cooldown: number
  /** > 0 enquanto carrega o disparo. */
  windup: number
  /** Duração do aviso atual: o render calcula a carga (`1 - windup / windupMax`). */
  windupMax: number
  flash: number
  /** Dormindo não mira nem atira: a sala dele acorda quando o jogador entra (`game/encounters`). */
  awake: boolean
  /** Só o chefe usa: próximo ataque do ciclo, tiros que faltam na rajada e se já ficou furioso. */
  pattern: number
  volley: number
  enraged: boolean
}

/** O que o conjurador lê do mundo a cada passo. `fire` dispara um projétil de `origin` na direção `dir`. */
export type EnemyContext = {
  stage: Stage
  target: Vec3
  rng: Rng
  fire: (spec: ShotSpec, origin: Vec3, dir: Vec3) => void
}

export function createEnemy(spawn: EnemySpawn, rng: Rng, threat: Threat = BASE_THREAT): EnemyState {
  return {
    kind: 'caster',
    body: { x: spawn.x, z: spawn.z, bottom: spawn.y ?? 0, top: (spawn.y ?? 0) + CASTER_HEIGHT, radius: CASTER_RADIUS },
    hp: CASTER.maxHp,
    maxHp: CASTER.maxHp,
    alive: true,
    deadFor: 0,
    // Primeiro disparo escalonado: os conjuradores não atiram todos juntos.
    cooldown: CASTER.fireInterval * threat.fireInterval * rng.range(0.6, 1.4),
    windup: 0,
    windupMax: CASTER.windup,
    flash: 0,
    awake: spawn.room === undefined,
    pattern: 0,
    volley: 0,
    enraged: false,
  }
}

/** Fração do aviso já carregada (0 = parado, 1 = vai disparar). Para o render. */
export function windupCharge(e: EnemyState): number {
  return e.windup > 0 && e.windupMax > 0 ? 1 - e.windup / e.windupMax : 0
}

/** Aplica dano. Devolve true se esse golpe matou. */
export function damageEnemy(e: EnemyState, amount: number): boolean {
  if (!e.alive) return false
  e.hp = Math.max(0, e.hp - amount)
  e.flash = HIT_FLASH
  if (e.hp > 0) return false
  e.alive = false
  e.windup = 0
  return true
}

const hand: Vec3 = { x: 0, y: 0, z: 0 }
const aim: Vec3 = { x: 0, y: 0, z: 0 }
const bolt: ShotSpec = { owner: 'enemy', speed: 0, radius: 0, damage: 0, life: 0 }

function placeHand(e: EnemyState) {
  hand.x = e.body.x
  hand.y = e.body.bottom + HAND_HEIGHT
  hand.z = e.body.z
}

function canSeeTarget(e: EnemyState, ctx: EnemyContext): boolean {
  placeHand(e)
  const dist = Math.hypot(ctx.target.x - hand.x, ctx.target.y - hand.y, ctx.target.z - hand.z)
  return dist <= CASTER.range && hasLineOfSight(ctx.stage, hand, ctx.target)
}

/** Dispara da mão, um pouco à frente do corpo, na direção do alvo. */
function shoot(e: EnemyState, ctx: EnemyContext) {
  placeHand(e)
  const dx = ctx.target.x - hand.x
  const dy = ctx.target.y - hand.y
  const dz = ctx.target.z - hand.z
  const len = Math.hypot(dx, dy, dz) || 1
  aim.x = dx / len
  aim.y = dy / len
  aim.z = dz / len
  const out = CASTER_RADIUS + CASTER.boltRadius + 0.05
  hand.x += aim.x * out
  hand.y += aim.y * out
  hand.z += aim.z * out
  bolt.speed = CASTER.boltSpeed * (ctx.stage.threat ?? BASE_THREAT).boltSpeed
  bolt.radius = CASTER.boltRadius
  bolt.damage = CASTER.boltDamage
  bolt.life = CASTER.boltLife
  ctx.fire(bolt, hand, aim)
}

/** Um passo do conjurador: recarga → (vê o alvo?) → aviso → disparo. */
export function stepEnemy(e: EnemyState, ctx: EnemyContext, dt: number) {
  e.flash = Math.max(0, e.flash - dt)
  if (!e.alive) {
    e.deadFor += dt
    return
  }
  if (!e.awake) return
  if (e.windup > 0) {
    e.windup -= dt
    if (e.windup > 0) return
    e.windup = 0
    shoot(e, ctx)
    e.cooldown = CASTER.fireInterval * (ctx.stage.threat ?? BASE_THREAT).fireInterval * ctx.rng.range(0.75, 1.25)
    return
  }
  e.cooldown = Math.max(0, e.cooldown - dt)
  if (e.cooldown === 0 && canSeeTarget(e, ctx)) {
    e.windup = CASTER.windup
    e.windupMax = CASTER.windup
  }
}
