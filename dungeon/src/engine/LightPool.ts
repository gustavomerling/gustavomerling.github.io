import * as THREE from 'three'
import type { PropLight } from '../assets/props'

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
    }
    this.lights.forEach((l, i) => {
      const s = this.assigned[i]
      if (!s) {
        l.intensity = 0
        return
      }
      l.position.copy(s.position)
      l.color.setHex(s.light.color)
      l.distance = s.light.distance
      l.intensity = s.light.intensity * flicker(time, s.phase, s.light.flicker)
    })
  }

  dispose() {
    this.lights.forEach((l) => {
      l.removeFromParent()
      l.dispose()
    })
  }
}

/** Tremulação de chama: soma de senos com defasagem própria por fonte. */
export function flicker(time: number, phase: number, amount: number) {
  const p = phase * 100
  const n = Math.sin(time * 11 + p) * Math.sin(time * 6.7 + p * 1.3) + Math.sin(time * 23 + p * 0.7) * 0.3
  return 1 - amount * 0.4 + amount * 0.4 * n
}
