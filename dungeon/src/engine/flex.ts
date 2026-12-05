import * as THREE from 'three'
import { wind } from './Wind'

/** Corpo que empurra a vegetação (o jogador; no futuro, NPCs e bichos). */
export interface FlexBody {
  /** Pés (centro da base). */
  position: THREE.Vector3
  radius: number
  height: number
}

/** Vergadura com vento de força 1 (fração da altura da planta). Direção e força vêm do vento global (Wind). */
const WIND = 0.035

/**
 * Plano de vegetação que verga: o topo se desloca na horizontal e a base
 * fica presa (deslocamento ∝ altura², como um caule). O deslocamento é uma
 * MOLA amortecida: quem passa empurra para longe e arrasta junto, e ao sair
 * a planta volta balançando. Por cima, um vento leve e contínuo.
 *
 * A deformação é feita na CPU nos vértices do plano (poucos), então
 * funciona com qualquer material (sombra de voxel, AO, cutout) sem shader novo.
 */
export class FlexPlane {
  private readonly mesh: THREE.Mesh
  private readonly base: Float32Array
  private readonly y0: number
  private readonly h: number
  private readonly k: number
  private readonly damp: number
  private readonly phase: number
  /** Deslocamento do topo (mundo, xz) e sua velocidade. */
  private readonly b = new THREE.Vector2()
  private readonly v = new THREE.Vector2()
  private readonly applied = new THREE.Vector2(NaN, NaN)
  /** 0 = abrigado (sob telhado, sem vento) .. 1 = ao ar livre. */
  exposure = 1

  /** `stiffness` ~1: menor = mais mole e mais lento para voltar. */
  constructor(mesh: THREE.Mesh, stiffness = 1) {
    this.mesh = mesh
    const pos = mesh.geometry.getAttribute('position') as THREE.BufferAttribute
    this.base = Float32Array.from(pos.array as ArrayLike<number>)
    let y0 = Infinity
    let y1 = -Infinity
    for (let i = 1; i < this.base.length; i += 3) {
      y0 = Math.min(y0, this.base[i])
      y1 = Math.max(y1, this.base[i])
    }
    this.y0 = y0
    this.h = Math.max(1e-3, y1 - y0)
    this.k = 70 * stiffness
    // Pouco amortecida: volta passando do ponto algumas vezes
    this.damp = 2 * Math.sqrt(this.k) * 0.22
    this.phase = Math.random() * 100
    // A geometria vai se mexer: esfera de recorte com folga para não sumir na borda da tela
    mesh.geometry.computeBoundingSphere()
    mesh.geometry.boundingSphere!.radius *= 1.6
  }

  /** Avança a mola. `bodies` com a velocidade de cada um (m/s, xz). */
  step(dt: number, time: number, bodies: readonly FlexBody[], velocities: readonly THREE.Vector2[]) {
    const e = this.mesh.matrixWorld.elements
    const ax = e[12]
    const az = e[14]
    const ay = e[13] + this.y0
    const halfW = this.h * 0.45
    // Alvo: vento (global, com rajadas que passam pelo lugar) + empurrões
    const ws = wind.at(ax, az, time)
    // Com vento forte a planta treme mais rápido
    const quick = 1 + Math.min(1.5, ws.strength * 0.3)
    const w = (0.55 + 0.45 * Math.sin(time * 1.7 * quick + this.phase) + 0.25 * Math.sin(time * 4.3 * quick + this.phase * 1.7)) * WIND * this.h * ws.strength * this.exposure
    let tx = ws.dx * w
    let tz = ws.dz * w
    for (let i = 0; i < bodies.length; i++) {
      const body = bodies[i]
      const p = body.position
      if (p.y > ay + this.h || p.y + body.height < ay) continue
      const R = halfW + body.radius
      const dx = ax - p.x
      const dz = az - p.z
      const d = Math.hypot(dx, dz)
      if (d >= R) continue
      const vel = velocities[i]
      const speed = vel.length()
      // Direção: para longe do corpo; bem no centro, para onde ele anda
      let nx = dx
      let nz = dz
      if (d < 0.02) {
        nx = speed > 0.01 ? vel.x : 1
        nz = speed > 0.01 ? vel.y : 0
      }
      const n = Math.hypot(nx, nz)
      const push = Math.pow(1 - d / R, 0.6) * this.h * 0.5
      tx += (nx / n) * push
      tz += (nz / n) * push
      // Arrasto: quem passa leva a planta junto, e balança as folhas
      this.v.x += vel.x * dt * 6 + (Math.random() - 0.5) * speed * dt * 8
      this.v.y += vel.y * dt * 6 + (Math.random() - 0.5) * speed * dt * 8
    }
    // Mola (Euler semi-implícito, em passos pequenos)
    const steps = Math.ceil(dt / (1 / 60))
    const h = dt / steps
    for (let s = 0; s < steps; s++) {
      this.v.x += (this.k * (tx - this.b.x) - this.damp * this.v.x) * h
      this.v.y += (this.k * (tz - this.b.y) - this.damp * this.v.y) * h
      this.b.x += this.v.x * h
      this.b.y += this.v.y * h
    }
    const max = this.h * 0.65
    if (this.b.length() > max) this.b.setLength(max)
    this.apply()
  }

  /** Mesh deste plano (para ligar as caixas de sombra a ele). */
  get target() {
    return this.mesh
  }

  /**
   * Deslocamento no MUNDO de um ponto do plano na altura `worldY`
   * (mesma curva dos vértices): para as caixas de sombra seguirem a planta.
   */
  offsetAt(worldY: number, out: THREE.Vector3) {
    const base = this.mesh.matrixWorld.elements[13] + this.y0
    const f = Math.min(1, Math.max(0, (worldY - base) / this.h))
    const f2 = f * f
    return out.set(this.b.x * f2, (-this.b.lengthSq() / (2 * this.h)) * f2, this.b.y * f2)
  }

  /** Escreve os vértices (só se o deslocamento mudou de verdade). */
  private apply() {
    if (Math.abs(this.b.x - this.applied.x) < 2e-4 && Math.abs(this.b.y - this.applied.y) < 2e-4) return
    this.applied.copy(this.b)
    // Mundo → local do plano (giro em Y; ver toFrame em shadowBoxes)
    const e = this.mesh.matrixWorld.elements
    const yaw = Math.atan2(-e[2], e[0])
    const c = Math.cos(yaw)
    const s = Math.sin(yaw)
    const lx = c * this.b.x - s * this.b.y
    const lz = s * this.b.x + c * this.b.y
    // Encurta um pouco ao vergar (o caule não estica)
    const drop = this.b.lengthSq() / (2 * this.h)
    const pos = this.mesh.geometry.getAttribute('position') as THREE.BufferAttribute
    const arr = pos.array as Float32Array
    for (let i = 0; i < arr.length; i += 3) {
      const f = (this.base[i + 1] - this.y0) / this.h
      const f2 = f * f
      arr[i] = this.base[i] + lx * f2
      arr[i + 1] = this.base[i + 1] - drop * f2
      arr[i + 2] = this.base[i + 2] + lz * f2
    }
    pos.needsUpdate = true
  }
}
