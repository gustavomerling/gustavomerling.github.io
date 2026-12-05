import { createRng, type Rng } from '../engine/rng'
import { sphereHitsCapsule, type Capsule, type Vec3 } from '../engine/vec'
import type { Block, Stage } from '../world/stage'
import { sphereHitsBlock } from './collision'
import { BOSS, checkEnrage, createBoss, stepBoss } from './boss'
import { createEnemy, damageEnemy, stepEnemy, type EnemyContext, type EnemyState } from './enemy'
import { clearLoot, createLootPool, dropLoot, dropOrbs, stepLoot, type LootPool } from './loot'
import {
  clearProjectiles,
  createProjectilePool,
  spawnProjectile,
  stepProjectiles,
  type Projectile,
  type ProjectilePool,
  type ShotSpec,
} from './projectiles'
import {
  aimShield,
  createShieldState,
  isShieldUp,
  resetShield,
  SHIELD_FLASH,
  shieldHits,
  stepShield,
  type ShieldState,
} from './shield'
import { liveFireball, stepSpellSlot, writeFireballShot, type SpellSlot } from './spells'
import { applyUpgrades, type UpgradeLevels } from './upgrades'

/**
 * Tudo que muda a cada frame no combate. Vive fora do React e do zustand:
 * o render escreve a pose do jogador e o input, chama `stepCombat` e lê o resultado.
 * O que a UI mostra (vida, abates) sai em `events` e o render passa para o store.
 */
export type CombatState = {
  stage: Stage
  rng: Rng
  pool: ProjectilePool
  /** Ouro e vida no chão, soltos pelos inimigos mortos. */
  loot: LootPool
  enemies: EnemyState[]
  /** Obstáculos que mudam durante o jogo (portões trancados): param projéteis dos dois lados. */
  barriers: Block[]
  /** Corpo do jogador, escrito pelo controlador a cada passo. */
  player: Capsule
  /** Altura do peito, onde os conjuradores miram (a partir do pé). */
  chest: number
  /** Vida abaixo do máximo: o render escreve a cada passo. Com a vida cheia, orbes de vida ficam no chão. */
  canHeal: boolean
  attack: SpellSlot
  /** Níveis comprados na loja: o render copia do store; `stepCombat` aplica sobre a base das magias. */
  upgrades: UpgradeLevels
  shield: ShieldState
  /** `cast` = botão esquerdo, `guard` = botão direito. `dir` é a mira (normalizada), `eye` a câmera, `origin` onde a magia nasce. */
  input: { cast: boolean; guard: boolean; eye: Vec3; origin: Vec3; dir: Vec3 }
  /** Acumulado desde a última leitura; o render zera depois de passar ao store. */
  events: { damageTaken: number; kills: number; blocked: number; gold: number; healed: number }
  /** Quem acertou o jogador por último: vira a causa da morte no resumo. */
  lastHitBy: DamageSource | null
  /** Segundos de jogo desde o início do nível (para de contar com a física pausada). */
  elapsed: number
  hitTest: (p: Projectile) => boolean
  enemyCtx: EnemyContext
}

/** De onde vem o dano no jogador: projétil de conjurador, do chefe ou queda na lava de um fosso. */
export type DamageSource = 'caster' | 'boss' | 'pit'

const PLAYER_RADIUS = 0.35
/** Semente do combate derivada da do nível, para não puxar números da mesma sequência. */
const COMBAT_SALT = 0x9e3779b9

/** Antes do primeiro nível: nada para colidir nem atirar. */
const EMPTY_STAGE: Stage = { size: 0, blocks: [], enemies: [] }

export function createCombatState(): CombatState {
  const pool = createProjectilePool()
  const rng = createRng(0)
  // Callbacks criados uma vez só: o hot path não aloca closures.
  const state: CombatState = {
    stage: EMPTY_STAGE,
    rng,
    pool,
    loot: createLootPool(),
    enemies: [],
    barriers: [],
    player: { x: 0, z: 0, bottom: 0, top: 1.8, radius: PLAYER_RADIUS },
    chest: 1.2,
    canHeal: false,
    attack: { cooldown: 0 },
    upgrades: {},
    shield: createShieldState(),
    input: { cast: false, guard: false, eye: { x: 0, y: 0, z: 0 }, origin: { x: 0, y: 0, z: 0 }, dir: { x: 0, y: 0, z: -1 } },
    events: { damageTaken: 0, kills: 0, blocked: 0, gold: 0, healed: 0 },
    lastHitBy: null,
    elapsed: 0,
    hitTest: (p) => resolveHit(state, p),
    enemyCtx: {
      stage: EMPTY_STAGE,
      target: { x: 0, y: 0, z: 0 },
      rng,
      fire: (spec, origin, dir) => {
        spawnProjectile(pool, spec, origin, dir)
      },
    },
  }
  return state
}

/** Começa o combate de um nível: inimigos do seed, projéteis limpos, recarga zerada. */
export function resetCombat(state: CombatState, stage: Stage, seed: number) {
  state.stage = stage
  state.rng = createRng((seed ^ COMBAT_SALT) >>> 0)
  state.enemies = stage.enemies.map((spawn) =>
    spawn.kind === 'boss' ? createBoss(spawn) : createEnemy(spawn, state.rng, stage.threat),
  )
  state.barriers = []
  state.attack.cooldown = 0
  resetShield(state.shield)
  state.events.damageTaken = 0
  state.events.kills = 0
  state.events.blocked = 0
  state.events.gold = 0
  state.events.healed = 0
  state.lastHitBy = null
  state.elapsed = 0
  state.enemyCtx.stage = stage
  state.enemyCtx.rng = state.rng
  clearProjectiles(state.pool)
  clearLoot(state.loot)
}

/**
 * Projétil do jogador acerta inimigos; o do inimigo acerta o jogador. Fogo amigo não existe.
 * Com o escudo levantado, projétil inimigo que encosta no painel morre ali, antes de chegar ao corpo.
 * Portão trancado para qualquer projétil. Inimigo dormindo está invisível: o projétil passa por ele
 * (a sala só se limpa com o jogador lá dentro).
 */
function resolveHit(state: CombatState, p: Projectile): boolean {
  for (const b of state.barriers) if (sphereHitsBlock(b, p.pos, p.radius)) return true
  if (p.owner !== 'player') return hitsPlayer(state, p)
  for (const e of state.enemies) {
    if (!e.alive || !e.awake || !sphereHitsCapsule(p.pos, p.radius, e.body)) continue
    if (damageEnemy(e, p.damage)) {
      state.events.kills += 1
      dropLoot(state.loot, state, e.body)
    } else if (checkEnrage(e)) dropOrbs(state.loot, state, e.body, BOSS.enrageOrbs)
    return true
  }
  return false
}

/** Projétil inimigo: o escudo levantado para antes do corpo. */
function hitsPlayer(state: CombatState, p: Projectile): boolean {
  if (shieldHits(state.shield, state.input.eye, p.pos, p.radius)) {
    state.events.blocked += 1
    state.shield.flash = SHIELD_FLASH
    return true
  }
  if (!sphereHitsCapsule(p.pos, p.radius, state.player)) return false
  state.events.damageTaken += p.damage
  state.lastHitBy = p.owner === 'boss' ? 'boss' : 'caster'
  return true
}

const shot: ShotSpec = { owner: 'player', speed: 0, radius: 0, damage: 0, life: 0 }

/** Um passo do combate: escudo → magia do jogador → inimigos → projéteis → pickups. Com o escudo levantado não se conjura. */
export function stepCombat(state: CombatState, dt: number) {
  state.elapsed += dt
  applyUpgrades(state.upgrades)
  stepShield(state.shield, state.input.guard, dt)
  aimShield(state.shield, state.input.dir)
  const cast = state.input.cast && !isShieldUp(state.shield)
  if (stepSpellSlot(state.attack, cast, liveFireball.cooldown, dt)) {
    spawnProjectile(state.pool, writeFireballShot(shot), state.input.origin, state.input.dir)
  }
  const target = state.enemyCtx.target
  target.x = state.player.x
  target.y = state.player.bottom + state.chest
  target.z = state.player.z
  for (const e of state.enemies) {
    if (e.kind === 'boss') stepBoss(e, state.enemyCtx, dt)
    else stepEnemy(e, state.enemyCtx, dt)
  }
  stepProjectiles(state.pool, dt, state.stage, state.hitTest)
  stepLoot(state.loot, state, dt, state.events)
}

/** Fração da recarga do ataque que falta (1 = acabou de disparar, 0 = pronto). Para o HUD. */
export function attackCooldownFraction(state: CombatState): number {
  return liveFireball.cooldown > 0 ? state.attack.cooldown / liveFireball.cooldown : 0
}
