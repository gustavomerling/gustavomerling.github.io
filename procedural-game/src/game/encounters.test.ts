import { describe, expect, it } from 'vitest'
import { CELL, roomCenter } from '../world/dungeon'
import { generateLevel, type Level } from '../world/level'
import { createCombatState, resetCombat, stepCombat, type CombatState } from './combat'
import { activeBarriers, createEncounters, isRoomLocked, resetEncounters, stepEncounters } from './encounters'
import { clearProjectiles, spawnProjectile } from './projectiles'
import { FIREBALL, writeFireballShot } from './spells'

function setup(seed: number) {
  const level = generateLevel(seed)
  const combat = createCombatState()
  resetCombat(combat, level, seed)
  const encounters = createEncounters()
  resetEncounters(encounters, level, combat.enemies)
  return { level, combat, encounters }
}

function firstCombatRoom(level: Level): number {
  return level.dungeon.rooms.findIndex((r) => r.kind === 'combat')
}

function centerOf(level: Level, room: number) {
  const c = roomCenter(level.dungeon.rooms[room])
  return { x: c.x * CELL, z: c.z * CELL }
}

describe('encontros por sala', () => {
  it('sala com inimigo começa dormindo; spawn e saída começam limpas', () => {
    const { level, combat, encounters } = setup(3)
    level.dungeon.rooms.forEach((room, i) => {
      expect(encounters.rooms[i].phase).toBe(room.kind === 'combat' ? 'idle' : 'cleared')
    })
    expect(combat.enemies.every((e) => !e.awake)).toBe(true)
    expect(encounters.active).toBe(-1)
  })

  it('inimigo dormindo não atira, mesmo com o jogador na mira', () => {
    const { level, combat, encounters } = setup(5)
    const room = firstCombatRoom(level)
    const k = encounters.rooms[room].enemies[0]
    combat.player.x = combat.enemies[k].body.x + 3
    combat.player.z = combat.enemies[k].body.z
    for (let i = 0; i < 300; i++) stepCombat(combat, 1 / 60)
    expect(combat.enemies[k].windup).toBe(0)
    expect(combat.pool.items.every((p) => !p.active)).toBe(true)
  })

  it('entrar na sala acorda os inimigos dela e tranca as portas; os de outras salas seguem dormindo', () => {
    const { level, combat, encounters } = setup(11)
    const room = firstCombatRoom(level)
    stepEncounters(encounters, centerOf(level, room), combat.enemies)
    expect(encounters.active).toBe(room)
    expect(isRoomLocked(encounters, room)).toBe(true)
    combat.enemies.forEach((e, k) => expect(e.awake).toBe(encounters.rooms[room].enemies.includes(k)))
  })

  it('na porta (fora da sala) nada acorda', () => {
    const { level, combat, encounters } = setup(11)
    const room = firstCombatRoom(level)
    const gate = encounters.rooms[room].gates[0]
    stepEncounters(encounters, { x: gate.x + gate.w / 2, z: gate.z + gate.d / 2 }, combat.enemies)
    expect(encounters.active).toBe(-1)
  })

  it('matar todos os inimigos da sala abre as portas e ela não acorda de novo', () => {
    const { level, combat, encounters } = setup(17)
    const room = firstCombatRoom(level)
    const inside = centerOf(level, room)
    stepEncounters(encounters, inside, combat.enemies)
    for (const k of encounters.rooms[room].enemies) combat.enemies[k].alive = false
    stepEncounters(encounters, inside, combat.enemies)
    expect(encounters.rooms[room].phase).toBe('cleared')
    expect(encounters.active).toBe(-1)
    expect(isRoomLocked(encounters, room)).toBe(false)
  })

  it('inimigo dormindo (invisível) não para a bola de fogo nem leva dano; acordado, leva', () => {
    const { level, combat, encounters } = setup(5)
    const room = firstCombatRoom(level)
    const e = combat.enemies[encounters.rooms[room].enemies[0]]
    const p = fireAt(combat, e.body.x, e.body.z, e.body.bottom)
    const hp = e.hp
    stepCombat(combat, 1 / 60)
    expect(p?.active).toBe(true)
    for (let i = 0; i < 60; i++) stepCombat(combat, 1 / 60)
    expect(e.hp).toBe(hp)
    clearProjectiles(combat.pool)
    stepEncounters(encounters, centerOf(level, room), combat.enemies)
    fireAt(combat, e.body.x, e.body.z, e.body.bottom)
    for (let i = 0; i < 60; i++) stepCombat(combat, 1 / 60)
    expect(e.hp).toBe(hp - FIREBALL.damage)
  })

  it('portão trancado para projéteis; sala limpa deixa passar', () => {
    const { level, combat, encounters } = setup(11)
    const room = firstCombatRoom(level)
    const inside = centerOf(level, room)
    expect(activeBarriers(encounters)).toHaveLength(0)
    stepEncounters(encounters, inside, combat.enemies)
    combat.barriers = activeBarriers(encounters)
    const gate = encounters.rooms[room].gates[0]
    const p = fireAt(combat, gate.x + gate.w / 2, gate.z + gate.d / 2)
    stepCombat(combat, 1 / 60)
    expect(p?.active).toBe(false)
    for (const k of encounters.rooms[room].enemies) combat.enemies[k].alive = false
    stepEncounters(encounters, inside, combat.enemies)
    combat.barriers = activeBarriers(encounters)
    const q = fireAt(combat, gate.x + gate.w / 2, gate.z + gate.d / 2)
    stepCombat(combat, 1 / 60)
    expect(q?.active).toBe(true)
  })
})

/** Solta uma bola de fogo parada em (x, z), na altura do peito de quem pisa em `floor`, como se tivesse acabado de chegar lá. */
function fireAt(combat: CombatState, x: number, z: number, floor = 0) {
  return spawnProjectile(combat.pool, writeFireballShot({ owner: 'player', speed: 0, radius: 0, damage: 0, life: 0 }), { x, y: floor + 1.2, z }, { x: 0, y: 0, z: 0 })
}
