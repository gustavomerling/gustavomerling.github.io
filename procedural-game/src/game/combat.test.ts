import { describe, expect, it } from 'vitest'
import { createRng } from '../engine/rng'
import { floorThreat } from '../world/difficulty'
import { generateLevel } from '../world/level'
import type { Stage } from '../world/stage'
import { hasLineOfSight, sphereHitsStage } from './collision'
import { createCombatState, resetCombat, stepCombat, type CombatState } from './combat'
import { CASTER, createEnemy, stepEnemy, type EnemyContext } from './enemy'
import { createProjectilePool, spawnProjectile, stepProjectiles } from './projectiles'
import { FIREBALL } from './spells'

const DT = 1 / 60
const OPEN: Stage = { size: 40, blocks: [], enemies: [] }
const WALLED: Stage = { size: 40, blocks: [{ position: [0, 2, -5], size: [4, 4, 1] }], enemies: [] }

function run(state: CombatState, seconds: number, dt = DT) {
  for (let t = 0; t < seconds; t += dt) stepCombat(state, dt)
}

/** Jogador na origem olhando para -z, com um conjurador a `dist` m à frente. */
function duel(stage: Stage, dist = 12): CombatState {
  const state = createCombatState()
  resetCombat(state, { ...stage, enemies: [{ x: 0, z: -dist }] }, 1)
  state.input.origin = { x: 0, y: 1.5, z: 0 }
  state.input.dir = { x: 0, y: 0, z: -1 }
  return state
}

describe('colisão com o nível', () => {
  it('chão e blocos param a esfera; o ar livre não', () => {
    expect(sphereHitsStage(OPEN, { x: 0, y: 1, z: 0 }, 0.2)).toBe(false)
    expect(sphereHitsStage(OPEN, { x: 0, y: 0.1, z: 0 }, 0.2)).toBe(true)
    expect(sphereHitsStage(WALLED, { x: 0, y: 2, z: -5 }, 0.2)).toBe(true)
    expect(sphereHitsStage(WALLED, { x: 0, y: 4.5, z: -5 }, 0.2)).toBe(false)
  })

  it('as paredes do nível gerado param a esfera; o spawn fica livre', () => {
    const level = generateLevel(77)
    const { x, z } = level.spawn
    expect(sphereHitsStage(level, { x, y: 1.5, z }, 0.3)).toBe(false)
    const wall = level.walls[0]
    const inWall = { x: wall.x + wall.w / 2, y: 1.5, z: wall.z + wall.d / 2 }
    expect(sphereHitsStage(level, inWall, 0.1)).toBe(true)
  })

  it('linha de visão é cortada por um bloco no meio', () => {
    expect(hasLineOfSight(WALLED, { x: 0, y: 1.5, z: 0 }, { x: 0, y: 1.5, z: -12 })).toBe(false)
    expect(hasLineOfSight(WALLED, { x: 6, y: 1.5, z: 0 }, { x: 6, y: 1.5, z: -12 })).toBe(true)
  })
})

describe('projéteis', () => {
  it('não atravessam um bloco fino nem a 10 FPS', () => {
    const pool = createProjectilePool()
    const spec = { owner: 'player' as const, speed: FIREBALL.speed, radius: FIREBALL.radius, damage: 1, life: 3 }
    const p = spawnProjectile(pool, spec, { x: 0, y: 2, z: 0 }, { x: 0, y: 0, z: -1 })
    for (let i = 0; i < 20 && p?.active; i++) stepProjectiles(pool, 0.1, WALLED, () => false)
    expect(p?.active).toBe(false)
    expect(p?.pos.z).toBeGreaterThan(-5)
  })

  it('pool cheio perde o disparo em vez de alocar', () => {
    const pool = createProjectilePool()
    const spec = { owner: 'enemy' as const, speed: 1, radius: 0.1, damage: 1, life: 9 }
    const origin = { x: 0, y: 2, z: 0 }
    const dir = { x: 0, y: 0, z: -1 }
    while (spawnProjectile(pool, spec, origin, dir)) {
      /* enche */
    }
    expect(pool.items.every((p) => p.active)).toBe(true)
    expect(spawnProjectile(pool, spec, origin, dir)).toBeNull()
  })
})

describe('bola de fogo', () => {
  it('segurar dispara no ritmo da recarga', () => {
    const state = duel({ ...OPEN, size: 200 }, 90)
    state.input.cast = true
    run(state, FIREBALL.cooldown * 3 - DT / 2)
    expect(state.pool.items.filter((p) => p.active && p.owner === 'player').length).toBe(3)
  })

  it('mata o conjurador em 3 acertos e conta o abate uma vez', () => {
    const state = duel(OPEN)
    state.input.cast = true
    run(state, 3)
    const enemy = state.enemies[0]
    expect(enemy.alive).toBe(false)
    expect(Math.ceil(CASTER.maxHp / FIREBALL.damage)).toBe(3)
    expect(state.events.kills).toBe(1)
  })
})

describe('conjurador', () => {
  function ctx(stage: Stage, fired: unknown[]): EnemyContext {
    return { stage, target: { x: 0, y: 1.2, z: 0 }, rng: createRng(5), fire: (_s, o) => fired.push({ ...o }) }
  }

  it('avisa antes de atirar e só atira com o jogador à vista', () => {
    const fired: unknown[] = []
    const e = createEnemy({ x: 0, z: -12 }, createRng(1))
    e.cooldown = 0
    const c = ctx(OPEN, fired)
    stepEnemy(e, c, DT)
    expect(e.windup).toBeGreaterThan(0)
    expect(fired).toHaveLength(0)
    for (let t = 0; t < CASTER.windup + DT; t += DT) stepEnemy(e, c, DT)
    expect(fired).toHaveLength(1)
  })

  it('atrás de um bloco não carrega o disparo', () => {
    const fired: unknown[] = []
    const e = createEnemy({ x: 0, z: -12 }, createRng(1))
    e.cooldown = 0
    for (let t = 0; t < 5; t += DT) stepEnemy(e, ctx(WALLED, fired), DT)
    expect(fired).toHaveLength(0)
  })

  it('o projétil acerta o jogador parado e dá dano', () => {
    const state = duel(OPEN)
    run(state, 6)
    expect(state.events.damageTaken).toBeGreaterThan(0)
    expect(state.events.damageTaken % CASTER.boltDamage).toBe(0)
    expect(state.lastHitBy).toBe('caster')
    expect(state.elapsed).toBeCloseTo(6, 1)
  })

  it('reiniciar zera causa da morte e tempo', () => {
    const state = duel(OPEN)
    run(state, 6)
    resetCombat(state, OPEN, 2)
    expect(state.lastHitBy).toBeNull()
    expect(state.elapsed).toBe(0)
  })

  it('o jogador que anda de lado esquiva o projétil lento', () => {
    const state = duel(OPEN)
    state.enemies[0].cooldown = 0
    run(state, CASTER.windup + 0.05)
    for (let t = 0; t < 1.5; t += DT) {
      state.player.x += 7.5 * DT
      stepCombat(state, DT)
    }
    expect(state.events.damageTaken).toBe(0)
  })

  it('mais fundo, o projétil sai mais rápido e a recarga é mais curta', () => {
    const shot = (stage: Stage) => {
      const speeds: number[] = []
      const c: EnemyContext = { stage, target: { x: 0, y: 1.2, z: 0 }, rng: createRng(5), fire: (spec) => speeds.push(spec.speed) }
      const e = createEnemy({ x: 0, z: -12 }, createRng(1), stage.threat)
      e.cooldown = 0
      for (let t = 0; t < CASTER.windup + 2 * DT; t += DT) stepEnemy(e, c, DT)
      return { speed: speeds[0], cooldown: e.cooldown }
    }
    const deep = floorThreat(5)
    const base = shot(OPEN)
    const hard = shot({ ...OPEN, threat: deep })
    expect(base.speed).toBeCloseTo(CASTER.boltSpeed)
    expect(hard.speed).toBeCloseTo(CASTER.boltSpeed * deep.boltSpeed)
    expect(hard.cooldown).toBeCloseTo(base.cooldown * deep.fireInterval)
  })
})

describe('determinismo', () => {
  it('mesmo seed e mesmo input, mesmo resultado', () => {
    const play = () => {
      const state = createCombatState()
      const enemies = [{ x: -4, z: -12 }, { x: 5, z: -10 }, { x: 0, z: -20 }]
      resetCombat(state, { ...WALLED, enemies }, 77)
      run(state, 20)
      return state.enemies.map((e) => [e.cooldown, e.windup]).concat([[state.events.damageTaken]])
    }
    expect(play()).toEqual(play())
  })
})
