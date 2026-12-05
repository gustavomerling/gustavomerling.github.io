import * as THREE from 'three'
import type { Breakable } from '../assets/furniture'
import type { GameAudio } from '../engine/Audio'
import { FurnitureLayer } from '../world/FurnitureLayer'
import type { ItemLayer } from '../world/ItemLayer'
import type { Effects } from './combat/Effects'
import type { HitCause, WorldHit } from './combat/Projectiles'

export interface BreakablesHost {
  furniture: FurnitureLayer
  items: ItemLayer
  effects: Effects
  audio: GameAudio
  /** Chão sob (x, y, z) (onde cai o objeto solto). */
  groundHeight: (x: number, y: number, z: number) => number | null
}

/** O que pode sair de dentro de um caixote/barril/pote quebrado. */
const LOOT = ['coins', 'coins', 'goblet', 'jug', 'bowl', 'scroll', 'candle', 'book']

const WOOD = [0x9a7040, 0x6a4a28, 0xc09060, 0x4a321c]
const CLAY = [0xa0522d, 0x8b4a2b, 0xc06a40, 0x6e3a22]
const UP = new THREE.Vector3(0, 1, 0)
const _p = new THREE.Vector3()

interface Burning {
  id: string
  at: number
}

/**
 * Caixotes, barris, pilhas, potes e afins que quebram: cada golpe tira vida;
 * a zero, viram lascas (partículas do Effects) e às vezes soltam um objeto.
 * Bola de fogo em coisa inflamável põe fogo: queima um pouco e se desfaz.
 * Ids: "f:<chave do móvel>" ou "i:<chave do objeto>".
 */
export class Breakables {
  private hp = new Map<string, number>()
  private burning: Burning[] = []
  private time = 0
  private readonly near: string[] = []
  private readonly host: BreakablesHost

  constructor(host: BreakablesHost) {
    this.host = host
  }

  /** Acerto vindo do combate (espada, escudo, flecha, bola de fogo). */
  hit(hit: WorldHit, cause: HitCause, damage: number) {
    if (hit.monsterId !== undefined) return
    if (hit.itemKey !== undefined) {
      const info = this.host.items.info(hit.itemKey)
      if (info?.def.breakable) this.damage(`i:${hit.itemKey}`, info.def.breakable, damage, cause, hit.point)
      return
    }
    const key = FurnitureLayer.keyOf(hit.attach)
    const info = key ? this.host.furniture.info(key) : null
    if (key && info?.def.breakable) this.damage(`f:${key}`, info.def.breakable, damage, cause, hit.point)
  }

  /** Explosão: tudo quebrável perto leva dano (e pega fogo se for inflamável). */
  explode(at: THREE.Vector3) {
    const r = 2.2
    for (const key of this.host.furniture.keysNear(at, r + 0.5, this.near)) {
      const info = this.host.furniture.info(key)
      if (info?.def.breakable) this.damage(`f:${key}`, info.def.breakable, 12, 'fireball', info.center)
    }
    for (const { key, pos } of this.host.items.list()) {
      if (pos.distanceToSquared(at) > r * r) continue
      const info = this.host.items.info(key)
      if (info?.def.breakable) this.damage(`i:${key}`, info.def.breakable, 12, 'fireball', pos)
    }
  }

  private damage(id: string, b: Breakable, amount: number, cause: HitCause, point: THREE.Vector3) {
    if (this.burning.some((x) => x.id === id)) return
    // Fogo em coisa inflamável: chama por ~2,5 s e então se desfaz em cinzas e lascas
    if (cause === 'fireball' && b.flammable) {
      const center = this.center(id)
      if (!center) return
      this.host.effects.ignite(null, _p.copy(center).setY(center.y + 0.1), 0.95)
      this.host.audio.ignite({ at: center })
      this.burning.push({ id, at: this.time + 2.5 })
      return
    }
    const left = (this.hp.get(id) ?? b.hp) - amount
    if (left > 0) {
      this.hp.set(id, left)
      // Lasquinhas a cada golpe
      this.host.effects.burst(point, UP, { count: 5, color: b.material === 'clay' ? CLAY : WOOD, speed: [0.8, 2], life: [0.4, 0.8], size: [0.015, 0.035], gravity: 9, spread: 1, shrink: false })
      return
    }
    this.hp.delete(id)
    this.shatter(id, b, false)
  }

  /** Centro (mundo) da coisa, ou null se já sumiu. */
  private center(id: string): THREE.Vector3 | null {
    if (id.startsWith('f:')) {
      const info = this.host.furniture.info(id.slice(2))
      if (!info) return null
      const h = info.def.size[1]
      return _p.copy(info.center).setY(info.center.y + Math.min(0.5, h / 2))
    }
    const info = this.host.items.info(Number(id.slice(2)))
    return info ? _p.copy(info.pos).setY(info.pos.y + info.def.height / 2) : null
  }

  /** Quebra: some do mundo, lascas voam, talvez sobre um objeto. */
  private shatter(id: string, b: Breakable, burnt: boolean) {
    const c = this.center(id)
    if (!c) return
    const at = c.clone()
    const fx = this.host.effects
    const big = id.startsWith('f:')
    if (id.startsWith('f:')) this.host.furniture.removeKey(id.slice(2))
    else this.host.items.remove(Number(id.slice(2)))
    const colors = burnt ? [0x2a2420, 0x15110e, 0x4a321c] : b.material === 'clay' ? CLAY : WOOD
    fx.burst(at, UP, { count: big ? 40 : 18, color: colors, speed: [1.2, big ? 4.2 : 2.6], life: [2, 4], size: big ? [0.04, 0.11] : [0.02, 0.05], gravity: 9, spread: 1.3, shrink: false, bounce: 0.25 })
    fx.burst(at, UP, { count: big ? 12 : 5, color: [0x8a8070, 0x6a6258, 0x4a443c], speed: [0.3, 0.9], life: [0.8, 1.6], size: [0.08, 0.16], gravity: -0.4, drag: 2, spread: 1, shrink: false })
    fx.blast(at, big ? 1.4 : 0.7, 0.2)
    this.host.audio.shatter(b.material, { at })
    if (!burnt && Math.random() < (b.dropChance ?? 0)) {
      const g = this.host.groundHeight(at.x, at.y + 0.2, at.z) ?? at.y - 0.5
      const id2 = LOOT[(Math.random() * LOOT.length) | 0]
      this.host.items.add(new THREE.Vector3(at.x, g, at.z), Math.random() * Math.PI * 2, id2)
    }
  }

  update(dt: number) {
    this.time += dt
    for (let i = this.burning.length - 1; i >= 0; i--) {
      const x = this.burning[i]
      if (this.time < x.at) continue
      this.burning.splice(i, 1)
      const b = x.id.startsWith('f:') ? this.host.furniture.info(x.id.slice(2))?.def.breakable : this.host.items.info(Number(x.id.slice(2)))?.def.breakable
      if (b) this.shatter(x.id, b, true)
    }
  }

  /** Mapa trocado: esquece vida e fogo pendentes. */
  reset() {
    this.hp.clear()
    this.burning.length = 0
  }
}
