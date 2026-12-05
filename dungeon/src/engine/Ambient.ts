import * as THREE from 'three'
import { noise1 } from './Wind'

/**
 * Partículas de ambiente baratas (Points aditivos, um draw call cada):
 * vaga-lumes à noite e poeira no ar perto do jogador.
 */

/** Points de pixel: nunca menor que 1 px (de longe não somem nem piscam). */
function pixelPoints(count: number, size: number) {
  const geo = new THREE.BufferGeometry()
  const pos = new THREE.BufferAttribute(new Float32Array(count * 3), 3)
  const col = new THREE.BufferAttribute(new Float32Array(count * 3), 3)
  pos.setUsage(THREE.DynamicDrawUsage)
  col.setUsage(THREE.DynamicDrawUsage)
  geo.setAttribute('position', pos)
  geo.setAttribute('color', col)
  geo.setDrawRange(0, 0)
  const mat = new THREE.PointsMaterial({
    size,
    sizeAttenuation: true,
    vertexColors: true,
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false,
    fog: false,
  })
  mat.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <logdepthbuf_vertex>', 'gl_PointSize = max(gl_PointSize, 1.0);\n#include <logdepthbuf_vertex>')
  }
  const points = new THREE.Points(geo, mat)
  points.frustumCulled = false
  points.userData.noShadow = true
  points.raycast = () => {}
  return points
}

const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

// ---------------------------------------------------------------- vaga-lumes

const FIREFLIES = 40

/**
 * Vaga-lumes: de noite, perto de grama e água. Cada um tem um ponto de
 * origem (achado por `findSpot`) e voa devagar em volta dele, piscando.
 * Somem ao amanhecer e com chuva.
 */
export class Fireflies {
  readonly points = pixelPoints(FIREFLIES, 0.055)
  private readonly ax = new Float32Array(FIREFLIES)
  private readonly ay = new Float32Array(FIREFLIES)
  private readonly az = new Float32Array(FIREFLIES)
  private readonly phase = new Float32Array(FIREFLIES)
  /** 0 = sem lugar ainda. */
  private readonly alive = new Uint8Array(FIREFLIES)
  /** Aparece aos poucos ao ganhar um lugar novo. */
  private readonly fade = new Float32Array(FIREFLIES)
  private readonly spot = new THREE.Vector3()

  /**
   * `visibility` 0..1 (noite, sem chuva). `findSpot(out)` sorteia um lugar
   * bom perto da câmera (grama/água ao ar livre) ou devolve false.
   */
  update(dt: number, time: number, camera: THREE.Camera, visibility: number, findSpot: (out: THREE.Vector3) => boolean) {
    const geo = this.points.geometry
    if (visibility <= 0.01) {
      geo.setDrawRange(0, 0)
      this.points.visible = false
      return
    }
    this.points.visible = true
    const pos = geo.getAttribute('position') as THREE.BufferAttribute
    const col = geo.getAttribute('color') as THREE.BufferAttribute
    const p = pos.array as Float32Array
    const c = col.array as Float32Array
    const cam = camera.position
    let tries = 3
    for (let i = 0; i < FIREFLIES; i++) {
      // Longe demais da câmera: procura um lugar novo (poucas tentativas por quadro)
      if (this.alive[i]) {
        const dx = this.ax[i] - cam.x
        const dz = this.az[i] - cam.z
        if (dx * dx + dz * dz > 22 * 22) this.alive[i] = 0
      }
      if (!this.alive[i] && tries > 0) {
        tries--
        if (findSpot(this.spot)) {
          this.ax[i] = this.spot.x
          this.ay[i] = this.spot.y + 0.3 + Math.random() * 1.1
          this.az[i] = this.spot.z
          this.phase[i] = Math.random() * 100
          this.alive[i] = 1
          this.fade[i] = 0
        }
      }
      const o = i * 3
      if (!this.alive[i]) {
        c[o] = c[o + 1] = c[o + 2] = 0
        p[o + 1] = -1e4
        continue
      }
      this.fade[i] = Math.min(1, this.fade[i] + dt * 0.5)
      const ph = this.phase[i]
      // Voo lento em volta do ponto de origem (ruído suave)
      const t = time * 0.18
      p[o] = this.ax[i] + (noise1(t + ph) - 0.5) * 2.6
      p[o + 1] = this.ay[i] + (noise1(t * 1.3 + ph + 31) - 0.5) * 0.9
      p[o + 2] = this.az[i] + (noise1(t + ph + 57) - 0.5) * 2.6
      // Pisca: pulsos com pausa longa entre eles
      const blink = Math.max(0, Math.sin(time * (1.3 + (ph % 1) * 0.8) + ph)) ** 4
      const b = (0.15 + 0.85 * blink) * visibility * this.fade[i]
      c[o] = 0.7 * b
      c[o + 1] = 1.0 * b
      c[o + 2] = 0.3 * b
    }
    geo.setDrawRange(0, FIREFLIES)
    pos.needsUpdate = true
    col.needsUpdate = true
  }

  dispose() {
    this.points.removeFromParent()
    this.points.geometry.dispose()
    ;(this.points.material as THREE.Material).dispose()
  }
}

// ---------------------------------------------------------------- poeira

const MOTES = 90
/** Meio lado da caixa de poeira em volta da câmera (m). */
const BOX = 3.5

/**
 * Poeira suspensa: grãos quase invisíveis flutuando em volta do jogador.
 * Mais visível em lugar fechado (telhado em cima) e perto de luz; ao ar
 * livre o vento carrega. A caixa acompanha a câmera (o que sai de um lado
 * volta pelo outro).
 */
export class DustMotes {
  readonly points = pixelPoints(MOTES, 0.022)
  private readonly x = new Float32Array(MOTES)
  private readonly y = new Float32Array(MOTES)
  private readonly z = new Float32Array(MOTES)
  private readonly phase = new Float32Array(MOTES)
  private placed = false

  /**
   * `indoor` 0..1 (sob telhado), `light` 0..1 (luz por perto: dia, tocha),
   * `windX/windZ` vento já atenuado pelo abrigo.
   */
  update(dt: number, time: number, camera: THREE.Camera, indoor: number, light: number, windX: number, windZ: number) {
    const geo = this.points.geometry
    // Quantos aparecem: muitos em lugar fechado, poucos ao ar livre
    const active = Math.round(MOTES * Math.min(1, 0.2 + 0.8 * indoor) * smooth(0.02, 0.25, light))
    if (active <= 0) {
      geo.setDrawRange(0, 0)
      this.points.visible = false
      return
    }
    this.points.visible = true
    const cam = camera.position
    if (!this.placed) {
      this.placed = true
      for (let i = 0; i < MOTES; i++) {
        this.x[i] = cam.x + (Math.random() * 2 - 1) * BOX
        this.y[i] = cam.y + (Math.random() * 2 - 1) * BOX * 0.6
        this.z[i] = cam.z + (Math.random() * 2 - 1) * BOX
        this.phase[i] = Math.random() * 100
      }
    }
    const pos = geo.getAttribute('position') as THREE.BufferAttribute
    const col = geo.getAttribute('color') as THREE.BufferAttribute
    const p = pos.array as Float32Array
    const c = col.array as Float32Array
    const bright = Math.min(1, light) * (0.16 + 0.22 * indoor)
    for (let i = 0; i < active; i++) {
      const ph = this.phase[i]
      // Deriva browniana lenta + vento (fraco) + leve descida
      const t = time * 0.12
      let x = this.x[i] + ((noise1(t + ph) - 0.5) * 0.12 + windX * 0.35) * dt
      let y = this.y[i] + ((noise1(t + ph + 13) - 0.5) * 0.08 - 0.01) * dt
      let z = this.z[i] + ((noise1(t + ph + 29) - 0.5) * 0.12 + windZ * 0.35) * dt
      if (x < cam.x - BOX) x += BOX * 2
      else if (x > cam.x + BOX) x -= BOX * 2
      if (z < cam.z - BOX) z += BOX * 2
      else if (z > cam.z + BOX) z -= BOX * 2
      if (y < cam.y - BOX * 0.6) y += BOX * 1.2
      else if (y > cam.y + BOX * 0.6) y -= BOX * 1.2
      this.x[i] = x
      this.y[i] = y
      this.z[i] = z
      const o = i * 3
      p[o] = x
      p[o + 1] = y
      p[o + 2] = z
      // Cintila quando "vira" contra a luz (dentro de bloco o próprio bloco esconde)
      const tw = 0.35 + 0.65 * Math.max(0, Math.sin(time * 0.9 + ph)) ** 2
      const b = bright * tw
      c[o] = 0.85 * b
      c[o + 1] = 0.78 * b
      c[o + 2] = 0.6 * b
    }
    geo.setDrawRange(0, active)
    pos.needsUpdate = true
    col.needsUpdate = true
  }

  dispose() {
    this.points.removeFromParent()
    this.points.geometry.dispose()
    ;(this.points.material as THREE.Material).dispose()
  }
}
