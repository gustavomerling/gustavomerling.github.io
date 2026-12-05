import * as THREE from 'three'
import type { PropLight } from '../assets/props'
import { wind } from './Wind'

export interface LightSource {
  position: THREE.Vector3
  light: PropLight
  phase: number
}

/**
 * Número FIXO de PointLights reais, distribuídas entre as fontes de luz
 * mais próximas do observador. Mudar a quantidade de luzes na cena força o
 * three.js a recompilar shaders; com um pool fixo isso nunca acontece, e dá
 * para ter centenas de tochas no mapa.
 *
 * Sombras/oclusão ficam a cargo do VoxelShadowField, que vale para qualquer PointLight.
 */
export class LightPool {
  readonly lights: THREE.PointLight[] = []
  private assigned: (LightSource | undefined)[] = []
  private resortIn = 0

  constructor(scene: THREE.Scene, size = 8) {
    for (let i = 0; i < size; i++) {
      const l = new THREE.PointLight(0xffffff, 0, 10, 1.5)
      this.lights.push(l)
      scene.add(l)
    }
  }

  /** Chame quando fontes forem adicionadas/removidas. */
  invalidate() {
    this.resortIn = 0
  }

  update(dt: number, time: number, viewer: THREE.Vector3, sources: LightSource[]) {
    this.resortIn -= dt
    if (this.resortIn <= 0) {
      this.resortIn = 0.25
      const next = sources
        .map((s) => ({ s, d: s.position.distanceToSquared(viewer) }))
        .sort((a, b) => a.d - b.d)
        .slice(0, this.lights.length)
        .map((e) => e.s)
      // Mantém cada fonte na mesma luz quando possível (estável entre reordenações)
      const slots: (LightSource | undefined)[] = this.lights.map((_, i) => {
        const s = this.assigned[i]
        return s && next.includes(s) ? s : undefined
      })
      for (const s of next) {
        if (slots.includes(s)) continue
        const free = slots.indexOf(undefined)
        if (free >= 0) slots[free] = s
      }
      this.assigned = slots
      // Abrigo de cada chama (só muda quando o mundo muda: basta reavaliar aqui)
      for (let i = 0; i < slots.length; i++) {
        const s = slots[i]
        this.exposures[i] = s && this.exposure && s.light.flicker > 0 ? this.exposure(s.position.x, s.position.y, s.position.z) : 0
      }
    }
    for (let i = 0; i < this.lights.length; i++) {
      const l = this.lights[i]
      const s = this.assigned[i]
      if (!s) {
        l.intensity = 0
        continue
      }
      l.position.copy(s.position)
      l.color.setHex(s.light.color)
      l.distance = s.light.distance
      let amount = s.light.flicker
      // Chama ao ar livre: rajada de vento faz tremular mais (e abafa um pouco)
      let gust = 0
      if (amount > 0 && this.exposures[i] > 0) {
        const ws = wind.at(s.position.x, s.position.z, time)
        gust = Math.max(0, ws.strength - 0.8) * this.exposures[i]
        amount = Math.min(1.6, amount * (1 + gust * 0.9))
      }
      // Rajada: um tremor um pouco mais rápido por cima da respiração da chama
      const shiver = gust > 0 ? Math.min(0.3, gust * 0.14) * (0.5 + 0.5 * Math.sin(time * 6.1 + s.phase * 57)) : 0
      l.intensity = s.light.intensity * flicker(time, s.phase, amount) * (1 - shiver)
    }
  }

  /**
   * Abrigo do vento (0 = sob telhado .. 1 = céu aberto) para as chamas;
   * sem isto o vento não mexe nas luzes.
   */
  exposure?: (x: number, y: number, z: number) => number
  private exposures: number[] = []

  dispose() {
    this.lights.forEach((l) => {
      l.removeFromParent()
      l.dispose()
    })
  }
}

/**
 * Tremulação de chama: senos LENTOS com defasagem própria por fonte.
 * Frequências altas (as antigas 11/23 rad/s) em 60 fps parecem pisca-pisca;
 * 1,7 e 3,9 rad/s (~0,3 e 0,6 Hz) leem como fogo respirando.
 */
export function flicker(time: number, phase: number, amount: number) {
  const p = phase * 100
  const n = Math.sin(time * 1.7 + p) * 0.7 + Math.sin(time * 3.9 + p * 1.3) * 0.3
  return 1 - amount * 0.25 + amount * 0.25 * n
}
