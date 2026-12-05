import type { Vec3 } from '../engine/vec'
import type { Stage } from '../world/stage'
import { sphereHitsStage } from './collision'

/**
 * Projéteis em pool de tamanho fixo: nada é criado durante o jogo, só reativado.
 * Avançam em subpassos menores que o próprio raio para não atravessar parede em FPS baixo.
 */

/** Quem disparou. `boss` é inimigo também: muda só a cor e a causa da morte. */
export type Owner = 'player' | 'enemy' | 'boss'

export type Projectile = {
  active: boolean
  owner: Owner
  pos: Vec3
  vel: Vec3
  radius: number
  damage: number
  life: number
}

/** Explosão curta onde um projétil morreu: só visual. */
export type Impact = { pos: Vec3; owner: Owner; age: number; active: boolean }

export type ProjectilePool = { items: Projectile[]; impacts: Impact[]; nextImpact: number }

/** O que um disparo precisa. `dir` precisa estar normalizado. */
export type ShotSpec = { owner: Owner; speed: number; radius: number; damage: number; life: number }

/** Quem pode ser atingido. Devolve true se acertou (e já aplicou o dano). */
export type HitTest = (p: Projectile) => boolean

/** Folga para o anel furioso do chefe (20) somado ao leque e à rajada em voo. */
const POOL_SIZE = 96
const IMPACT_COUNT = 16
const MAX_SUBSTEPS = 8
export const IMPACT_DURATION = 0.25

export function createProjectilePool(): ProjectilePool {
  const items = Array.from({ length: POOL_SIZE }, (): Projectile => ({
    active: false,
    owner: 'player',
    pos: { x: 0, y: 0, z: 0 },
    vel: { x: 0, y: 0, z: 0 },
    radius: 0,
    damage: 0,
    life: 0,
  }))
  const impacts = Array.from({ length: IMPACT_COUNT }, (): Impact => ({
    pos: { x: 0, y: 0, z: 0 },
    owner: 'player',
    age: 0,
    active: false,
  }))
  return { items, impacts, nextImpact: 0 }
}

export function clearProjectiles(pool: ProjectilePool) {
  for (const p of pool.items) p.active = false
  for (const i of pool.impacts) i.active = false
}

/** Ativa um projétil livre. Pool cheio: o disparo se perde (melhor que alocar no meio do jogo). */
export function spawnProjectile(pool: ProjectilePool, spec: ShotSpec, origin: Vec3, dir: Vec3): Projectile | null {
  const p = pool.items.find((item) => !item.active)
  if (!p) return null
  p.active = true
  p.owner = spec.owner
  p.radius = spec.radius
  p.damage = spec.damage
  p.life = spec.life
  p.pos.x = origin.x
  p.pos.y = origin.y
  p.pos.z = origin.z
  p.vel.x = dir.x * spec.speed
  p.vel.y = dir.y * spec.speed
  p.vel.z = dir.z * spec.speed
  return p
}

function addImpact(pool: ProjectilePool, p: Projectile) {
  const impact = pool.impacts[pool.nextImpact]
  pool.nextImpact = (pool.nextImpact + 1) % pool.impacts.length
  impact.active = true
  impact.age = 0
  impact.owner = p.owner
  impact.pos.x = p.pos.x
  impact.pos.y = p.pos.y
  impact.pos.z = p.pos.z
}

/** Move um projétil em subpassos. Devolve false se ele acertou algo e acabou. */
function advance(p: Projectile, dt: number, stage: Stage, hit: HitTest): boolean {
  const speed = Math.hypot(p.vel.x, p.vel.y, p.vel.z)
  const steps = Math.min(MAX_SUBSTEPS, Math.max(1, Math.ceil((speed * dt) / p.radius)))
  const h = dt / steps
  for (let i = 0; i < steps; i++) {
    p.pos.x += p.vel.x * h
    p.pos.y += p.vel.y * h
    p.pos.z += p.vel.z * h
    if (hit(p) || sphereHitsStage(stage, p.pos, p.radius)) return false
  }
  return true
}

/** Um passo de todos os projéteis e explosões. */
export function stepProjectiles(pool: ProjectilePool, dt: number, stage: Stage, hit: HitTest) {
  for (const p of pool.items) {
    if (!p.active) continue
    p.life -= dt
    if (p.life <= 0) {
      p.active = false
      continue
    }
    if (!advance(p, dt, stage, hit)) {
      p.active = false
      addImpact(pool, p)
    }
  }
  for (const impact of pool.impacts) {
    if (!impact.active) continue
    impact.age += dt
    if (impact.age >= IMPACT_DURATION) impact.active = false
  }
}
