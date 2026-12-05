import * as THREE from 'three'
import { Billboard } from '../../engine/Billboard'
import type { FlexBody } from '../../engine/flex'
import type { LightSource } from '../../engine/LightPool'
import { wind } from '../../engine/Wind'

/** Do que é feita a superfície atingida: decide marca, faísca, flecha presa... */
export type Surface = 'wood' | 'stone' | 'plant' | 'flesh' | 'other'

/** Classifica pelo id da textura do material (ver materials: userData.textureId). */
export function surfaceOf(textureId: unknown): Surface {
  if (typeof textureId !== 'string') return 'other'
  // Casca de árvore conta como madeira: flecha crava e espada deixa talho
  if (/wood|oak|plank|door|shutter|book|bark|tree|trunk/.test(textureId)) return 'wood'
  if (/stone|cobble|rock|brick|iron|brass|anvil/.test(textureId)) return 'stone'
  if (/foliage|leaf|grass|moss|flower/.test(textureId)) return 'plant'
  if (/skin/.test(textureId)) return 'flesh'
  return 'other'
}

// ---------------------------------------------------------------- partículas

export interface BurstOptions {
  count: number
  color: number | number[]
  speed: [number, number]
  life: [number, number]
  size: [number, number]
  gravity?: number
  drag?: number
  /** Espalhamento em volta da direção (0 = jato, 1 = hemisfério). */
  spread?: number
  shrink?: boolean
  /**
   * Quanto o vento carrega (0 = nada, 1 = fumaça). Padrão: pela gravidade
   * (faísca pesada não, brasa e fumaça sim).
   */
  wind?: number
  /** Quique ao bater (0..1). Padrão 0,3. */
  bounce?: number
}

const rnd = (a: number, b: number) => a + Math.random() * (b - a)
const _m = new THREE.Matrix4()
const _q = new THREE.Quaternion()
const _s = new THREE.Vector3()
const _v = new THREE.Vector3()
const _p = new THREE.Vector3()
const _c = new THREE.Color()
const UP = new THREE.Vector3(0, 1, 0)

/**
 * Cubinhos sem iluminação (brilham sozinhos), um InstancedMesh só.
 * Pool fixo em arrays (sem alocar por quadro); remoção trocando com o último.
 * Batem nos blocos por eixo: quicam nas paredes e assentam no topo com atrito;
 * os leves (fumaça, brasa) são levados pelo vento.
 */
class Particles {
  readonly mesh: THREE.InstancedMesh
  private readonly cap: number
  private n = 0
  /** Próximo a ser substituído quando o pool está cheio. */
  private victim = 0
  private readonly px: Float32Array
  private readonly py: Float32Array
  private readonly pz: Float32Array
  private readonly vx: Float32Array
  private readonly vy: Float32Array
  private readonly vz: Float32Array
  private readonly life: Float32Array
  private readonly max: Float32Array
  private readonly size: Float32Array
  private readonly grav: Float32Array
  private readonly drag: Float32Array
  private readonly windK: Float32Array
  private readonly bounce: Float32Array
  private readonly col: Float32Array
  /** Encolhe até sumir (faísca) ou só some no fim (lasca). */
  private readonly shrink: Uint8Array
  /** Assentado no topo de um bloco (não cai mais, só escorrega e para). */
  private readonly rest: Uint8Array

  constructor(cap = 700) {
    this.cap = cap
    this.mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: 0xffffff }), cap)
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    this.mesh.setColorAt(0, new THREE.Color())
    this.mesh.instanceColor!.setUsage(THREE.DynamicDrawUsage)
    this.mesh.count = 0
    this.mesh.frustumCulled = false
    this.mesh.raycast = () => {}
    const f = () => new Float32Array(cap)
    this.px = f()
    this.py = f()
    this.pz = f()
    this.vx = f()
    this.vy = f()
    this.vz = f()
    this.life = f()
    this.max = f()
    this.size = f()
    this.grav = f()
    this.drag = f()
    this.windK = f()
    this.bounce = f()
    this.col = new Float32Array(cap * 3)
    this.shrink = new Uint8Array(cap)
    this.rest = new Uint8Array(cap)
  }

  get count() {
    return this.n
  }

  burst(at: THREE.Vector3, dir: THREE.Vector3, o: BurstOptions) {
    const colors = o.color
    const spread = o.spread ?? 0.6
    const gravity = o.gravity ?? 9
    const windK = o.wind ?? Math.max(0, Math.min(1, 1 - gravity / 3))
    for (let k = 0; k < o.count; k++) {
      let i: number
      if (this.n < this.cap) i = this.n++
      else {
        i = this.victim
        this.victim = (this.victim + 1) % this.cap
      }
      _v.set(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)).normalize().multiplyScalar(spread).add(dir).normalize().multiplyScalar(rnd(o.speed[0], o.speed[1]))
      this.px[i] = at.x
      this.py[i] = at.y
      this.pz[i] = at.z
      this.vx[i] = _v.x
      this.vy[i] = _v.y
      this.vz[i] = _v.z
      const max = rnd(o.life[0], o.life[1])
      this.life[i] = max
      this.max[i] = max
      this.size[i] = rnd(o.size[0], o.size[1])
      this.grav[i] = gravity
      this.drag[i] = o.drag ?? 1
      this.windK[i] = windK
      this.bounce[i] = o.bounce ?? 0.3
      this.shrink[i] = (o.shrink ?? true) ? 1 : 0
      this.rest[i] = 0
      _c.setHex(typeof colors === 'number' ? colors : colors[(Math.random() * colors.length) | 0])
      this.col[i * 3] = _c.r
      this.col[i * 3 + 1] = _c.g
      this.col[i * 3 + 2] = _c.b
    }
  }

  /** Tira a partícula `i` trocando com a última. */
  private kill(i: number) {
    const j = --this.n
    if (i === j) return
    this.px[i] = this.px[j]
    this.py[i] = this.py[j]
    this.pz[i] = this.pz[j]
    this.vx[i] = this.vx[j]
    this.vy[i] = this.vy[j]
    this.vz[i] = this.vz[j]
    this.life[i] = this.life[j]
    this.max[i] = this.max[j]
    this.size[i] = this.size[j]
    this.grav[i] = this.grav[j]
    this.drag[i] = this.drag[j]
    this.windK[i] = this.windK[j]
    this.bounce[i] = this.bounce[j]
    this.shrink[i] = this.shrink[j]
    this.rest[i] = this.rest[j]
    this.col[i * 3] = this.col[j * 3]
    this.col[i * 3 + 1] = this.col[j * 3 + 1]
    this.col[i * 3 + 2] = this.col[j * 3 + 2]
  }

  /** `windX/windZ`: vento (m/s) onde estão as partículas. */
  update(dt: number, solid: (x: number, y: number, z: number) => boolean, windX = 0, windZ = 0) {
    const fl = Math.floor
    const windBlend = 1 - Math.exp(-dt * 1.6)
    for (let i = 0; i < this.n; ) {
      if ((this.life[i] -= dt) <= 0) {
        this.kill(i)
        continue
      }
      let x = this.px[i]
      let y = this.py[i]
      let z = this.pz[i]
      let vx = this.vx[i]
      let vy = this.vy[i]
      let vz = this.vz[i]
      const damp = Math.exp(-this.drag[i] * dt)
      // Vento: a velocidade horizontal tende à do vento (só os leves)
      const wk = this.windK[i] * windBlend
      if (wk > 0) {
        vx += (windX - vx) * wk
        vz += (windZ - vz) * wk
      }
      if (this.rest[i]) {
        // Assentado: atrito forte; acorda se o apoio sumir
        const fr = Math.exp(-dt * 9)
        vx *= fr
        vz *= fr
        vy = 0
        if (!solid(fl(x), fl(y - 0.02), fl(z))) this.rest[i] = 0
      } else {
        vy -= this.grav[i] * dt
        vx *= damp
        vy *= damp
        vz *= damp
      }
      const b = this.bounce[i]
      // Eixo a eixo: o que bater no bloco quica (e perde força)
      const nx = x + vx * dt
      if (solid(fl(nx), fl(y), fl(z))) vx = -vx * b
      else x = nx
      const nz = z + vz * dt
      if (solid(fl(x), fl(y), fl(nz))) vz = -vz * b
      else z = nz
      if (!this.rest[i]) {
        const ny = y + vy * dt
        if (solid(fl(x), fl(ny), fl(z))) {
          if (vy < 0) {
            // Caiu no topo do bloco: quica baixo; devagar demais, assenta
            y = fl(ny) + 1 + 0.001
            vy = -vy * b
            vx *= 0.6
            vz *= 0.6
            if (vy < 0.6 || this.grav[i] <= 0) {
              vy = 0
              this.rest[i] = this.grav[i] > 0 ? 1 : 0
            }
          } else vy = -vy * b * 0.5
        } else y = ny
      }
      this.px[i] = x
      this.py[i] = y
      this.pz[i] = z
      this.vx[i] = vx
      this.vy[i] = vy
      this.vz[i] = vz
      i++
    }
    // Matrizes e cores
    const colors = this.mesh.instanceColor!.array as Float32Array
    for (let i = 0; i < this.n; i++) {
      const k = this.shrink[i] ? this.life[i] / this.max[i] : Math.min(1, this.life[i] * 4)
      const s = Math.max(0.001, this.size[i] * k)
      _s.setScalar(s)
      // Assentado: a base encosta no topo (não fica meio enterrado)
      _p.set(this.px[i], this.py[i] + (this.rest[i] ? s * 0.5 : 0), this.pz[i])
      _m.compose(_p, _q, _s)
      this.mesh.setMatrixAt(i, _m)
      colors[i * 3] = this.col[i * 3]
      colors[i * 3 + 1] = this.col[i * 3 + 1]
      colors[i * 3 + 2] = this.col[i * 3 + 2]
    }
    this.mesh.count = this.n
    this.mesh.instanceMatrix.needsUpdate = true
    this.mesh.instanceColor!.needsUpdate = true
  }

  clear() {
    this.n = 0
    this.mesh.count = 0
  }

  dispose() {
    this.mesh.geometry.dispose()
    ;(this.mesh.material as THREE.Material).dispose()
  }
}

// ---------------------------------------------------------------- marcas

/** Textura de marca desenhada num canvas pequeno (pixelada como o resto). */
function decalTexture(size: number, paint: (ctx: CanvasRenderingContext2D, s: number) => void) {
  const c = document.createElement('canvas')
  c.width = c.height = size
  paint(c.getContext('2d')!, size)
  const t = new THREE.CanvasTexture(c)
  t.magFilter = t.minFilter = THREE.NearestFilter
  t.generateMipmaps = false
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

function decalMaterial(map: THREE.Texture) {
  return new THREE.MeshBasicMaterial({
    map,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -4,
    polygonOffsetUnits: -4,
  })
}

export type DecalKind = 'cut' | 'scorch' | 'chip'

/** Ring buffer de marcas (corte na madeira, chamuscado, lasca na pedra). Não são salvas. */
class Decals {
  readonly group = new THREE.Group()
  private list: THREE.Mesh[] = []
  private readonly materials: Record<DecalKind, THREE.Material>
  private readonly geometry = new THREE.PlaneGeometry(1, 1)
  private readonly cap: number

  constructor(cap = 64) {
    this.cap = cap
    this.materials = {
      // Talho: risco escuro com a borda clara da madeira exposta
      cut: decalMaterial(
        decalTexture(16, (ctx) => {
          for (let i = 0; i < 14; i++) {
            const x = 1 + i
            const y = 14 - i
            ctx.fillStyle = 'rgba(25,14,6,0.95)'
            ctx.fillRect(x, y, 1, 1)
            if (i > 2 && i < 12) ctx.fillRect(x, y - 1, 1, 1)
            ctx.fillStyle = 'rgba(200,160,100,0.8)'
            ctx.fillRect(x + 1, y, 1, 1)
          }
        }),
      ),
      scorch: decalMaterial(
        decalTexture(32, (ctx, s) => {
          const img = ctx.createImageData(s, s)
          for (let y = 0; y < s; y++)
            for (let x = 0; x < s; x++) {
              const d = Math.hypot(x - s / 2 + 0.5, y - s / 2 + 0.5) / (s / 2)
              const a = Math.max(0, 1 - d * (0.8 + Math.random() * 0.4))
              const i = (y * s + x) * 4
              img.data[i] = img.data[i + 1] = img.data[i + 2] = 8
              img.data[i + 3] = Math.round(Math.min(1, a * 1.6) * 235)
            }
          ctx.putImageData(img, 0, 0)
        }),
      ),
      chip: decalMaterial(
        decalTexture(8, (ctx) => {
          ctx.fillStyle = 'rgba(210,205,195,0.7)'
          ctx.fillRect(3, 2, 2, 4)
          ctx.fillRect(2, 3, 4, 2)
          ctx.fillStyle = 'rgba(30,30,30,0.6)'
          ctx.fillRect(4, 4, 1, 1)
        }),
      ),
    }
  }

  /** Marca no ponto, virada para a normal; ``parent`` = algo que se mexe (porta). */
  add(kind: DecalKind, point: THREE.Vector3, normal: THREE.Vector3, size: number, spin: number, parent?: THREE.Object3D) {
    const m = new THREE.Mesh(this.geometry, this.materials[kind])
    m.position.copy(point).addScaledVector(normal, 0.004)
    m.lookAt(_v.copy(m.position).add(normal))
    m.rotateZ(spin)
    m.scale.setScalar(size)
    m.raycast = () => {}
    m.userData.noShadow = true
    m.userData.decal = true
    this.group.add(m)
    if (parent) parent.attach(m)
    this.list.push(m)
    if (this.list.length > this.cap) this.list.shift()!.removeFromParent()
  }

  clear() {
    for (const m of this.list) m.removeFromParent()
    this.list = []
  }

  dispose() {
    this.clear()
    this.geometry.dispose()
    for (const m of Object.values(this.materials)) {
      ;(m as THREE.MeshBasicMaterial).map?.dispose()
      m.dispose()
    }
  }
}

// ---------------------------------------------------------------- luz e fogo

interface Flash {
  source: LightSource
  life: number
  max: number
  peak: number
}

interface Fire {
  billboard: Billboard
  source: LightSource
  life: number
  /** Quando o arbusto some (queimou). */
  burnAt: number
  burnt: boolean
  itemKey: number | null
}

interface Blast {
  body: FlexBody
  life: number
  max: number
  radius: number
}

/** O que os efeitos precisam do mundo. */
export interface EffectsHost {
  solid(x: number, y: number, z: number): boolean
  /** Some com o objeto (arbusto cortado/queimado) por um tempo; volta sozinho. */
  hideItem(key: number, hidden: boolean): void
  /** Alguém perto de onde o arbusto ia voltar? (não brota em cima do jogador) */
  blocked(at: THREE.Vector3): boolean
  /** Fontes de luz mudaram (fogo novo, clarão): reordena o LightPool. */
  lightsChanged(): void
}

/** Tempo até um arbusto cortado ou queimado brotar de novo. */
const REGROW = 40

/**
 * Efeitos de combate: partículas (faísca, lasca, folha, brasa, fumaça),
 * marcas nas superfícies, clarões de luz, fogo em arbustos e o empurrão
 * das explosões na vegetação.
 */
export class Effects {
  readonly group = new THREE.Group()
  private particles = new Particles()
  private decals = new Decals()
  private flashes: Flash[] = []
  private fires: Fire[] = []
  private blasts: Blast[] = []
  private regrow: { key: number; at: number; pos: THREE.Vector3 }[] = []
  private hidden = new Set<number>()
  private time = 0
  private sources: LightSource[] = []
  private readonly host: EffectsHost

  constructor(host: EffectsHost) {
    this.host = host
    this.group.add(this.particles.mesh, this.decals.group)
  }

  get lightSources(): LightSource[] {
    return this.sources
  }

  /** Quanto o vento carrega as partículas leves agora (0 sob telhado .. 1 céu aberto). */
  windScale = 1

  /** Partículas vivas (para os efeitos de ambiente respeitarem um orçamento). */
  get particleCount() {
    return this.particles.count
  }

  /** Corpos invisíveis que empurram arbustos (onda de choque, empurrão do escudo). */
  get flexBodies(): FlexBody[] {
    return this.blasts.map((b) => b.body)
  }

  /** Arbusto escondido agora (cortado/queimado): a espada não acerta de novo. */
  isHidden(key: number) {
    return this.hidden.has(key)
  }

  burst(at: THREE.Vector3, dir: THREE.Vector3, o: BurstOptions) {
    this.particles.burst(at, dir, o)
  }

  decal(kind: DecalKind, point: THREE.Vector3, normal: THREE.Vector3, size: number, spin = Math.random() * 6.28, parent?: THREE.Object3D) {
    this.decals.add(kind, point, normal, size, spin, parent)
  }

  /** Clarão curto (faísca, explosão). */
  flash(at: THREE.Vector3, color: number, intensity: number, distance: number, duration: number) {
    const source: LightSource = { position: at.clone(), light: { color, intensity, distance, flicker: 0, offsetY: 0 }, phase: 0 }
    this.flashes.push({ source, life: duration, max: duration, peak: intensity })
    this.refresh()
  }

  /** Onda que empurra a vegetação para fora, crescendo até ``radius``. */
  blast(at: THREE.Vector3, radius: number, duration = 0.25) {
    const body: FlexBody = { position: at.clone().setY(at.y - 1), radius: 0.1, height: 2.5 }
    this.blasts.push({ body, life: duration, max: duration, radius })
  }

  /** Esconde um arbusto (cortado) e agenda o rebrote. */
  removePlant(key: number, at: THREE.Vector3) {
    if (this.hidden.has(key)) return
    this.hidden.add(key)
    this.host.hideItem(key, true)
    this.regrow.push({ key, at: this.time + REGROW, pos: at.clone() })
  }

  /** Põe fogo num arbusto: chama e luz; em ~2,5 s ele vira cinza (some) e depois rebrota. */
  ignite(key: number | null, at: THREE.Vector3, size = 0.7) {
    if (key !== null && (this.hidden.has(key) || this.fires.some((f) => f.itemKey === key))) return
    const billboard = new Billboard('hearth-fire', size, size * 1.15)
    billboard.mesh.position.copy(at).setY(at.y + size * 0.5)
    billboard.mesh.userData.noShadow = true
    billboard.mesh.raycast = () => {}
    this.group.add(billboard.mesh)
    const source: LightSource = {
      position: at.clone().setY(at.y + size * 0.6),
      light: { color: 0xff8a30, intensity: 9, distance: 7, flicker: 0.5, offsetY: 0 },
      phase: Math.random(),
    }
    this.fires.push({ billboard, source, life: 4, burnAt: 2.5, burnt: false, itemKey: key })
    this.refresh()
  }

  /** Explosão de bola de fogo: clarão, brasas, fumaça, chamuscado e empurrão. */
  explode(at: THREE.Vector3, normal: THREE.Vector3, parent?: THREE.Object3D, scorch = true) {
    this.flash(at.clone().addScaledVector(normal, 0.3), 0xff9a40, 40, 9, 0.45)
    this.particles.burst(at, normal, { count: 34, color: [0xffe080, 0xffa030, 0xff6010], speed: [2, 6], life: [0.25, 0.7], size: [0.03, 0.07], gravity: 4, drag: 2.5, spread: 1.2 })
    this.particles.burst(at, normal, { count: 10, color: [0x2a2420, 0x3a332c, 0x1a1612], speed: [0.4, 1.2], life: [0.6, 1.3], size: [0.1, 0.18], gravity: -1.2, drag: 1.5, spread: 1, shrink: false })
    if (scorch) this.decal('scorch', at, normal, 0.9, Math.random() * 6.28, parent)
    this.blast(at, 2.2)
  }

  update(dt: number, time: number, camera: THREE.Camera) {
    this.time = time
    // Vento onde está a câmera (as partículas visíveis estão perto dela), atenuado sob telhado
    const ws = wind.at(camera.position.x, camera.position.z, time)
    this.particles.update(dt, this.host.solid, ws.x * this.windScale, ws.z * this.windScale)
    let changed = false
    for (const f of this.flashes) {
      f.life -= dt
      f.source.light.intensity = f.peak * Math.max(0, f.life / f.max) ** 1.5
    }
    if (this.flashes.some((f) => f.life <= 0)) {
      this.flashes = this.flashes.filter((f) => f.life > 0)
      changed = true
    }
    for (const f of this.fires) {
      f.life -= dt
      f.billboard.update(time, camera)
      // Fogo apagando: a chama encolhe e a luz cai
      const fade = Math.min(1, f.life / 1.2)
      f.billboard.mesh.scale.setScalar(Math.max(0.05, fade))
      f.source.light.intensity = 9 * fade
      if (Math.random() < dt * 20) {
        const p = f.billboard.mesh.position
        this.particles.burst(p, UP, { count: 1, color: [0xffb040, 0xff7020], speed: [0.6, 1.6], life: [0.4, 0.9], size: [0.02, 0.035], gravity: -1, drag: 1, spread: 0.6 })
      }
      if (!f.burnt && f.life <= 4 - f.burnAt) {
        f.burnt = true
        if (f.itemKey !== null) {
          const p = f.source.position
          this.particles.burst(p, UP, { count: 16, color: [0x2a2420, 0x15110e], speed: [0.5, 1.5], life: [0.8, 1.6], size: [0.06, 0.12], gravity: -0.8, drag: 1.4, spread: 1, shrink: false })
          this.removePlant(f.itemKey, p.clone().setY(p.y - 0.4))
        }
      }
    }
    if (this.fires.some((f) => f.life <= 0)) {
      for (const f of this.fires.filter((f) => f.life <= 0)) {
        f.billboard.mesh.removeFromParent()
        f.billboard.dispose()
      }
      this.fires = this.fires.filter((f) => f.life > 0)
      changed = true
    }
    for (const b of this.blasts) {
      b.life -= dt
      b.body.radius = 0.1 + (b.radius - 0.1) * (1 - Math.max(0, b.life / b.max))
    }
    this.blasts = this.blasts.filter((b) => b.life > 0)
    // Rebrote: só quando ninguém está em cima
    for (const r of this.regrow)
      if (time >= r.at) {
        if (this.host.blocked(r.pos)) r.at = time + 3
        else {
          this.hidden.delete(r.key)
          this.host.hideItem(r.key, false)
          r.at = Infinity
        }
      }
    this.regrow = this.regrow.filter((r) => r.at !== Infinity)
    if (changed) this.refresh()
  }

  /** Mapa recarregado: tudo que dependia dos objetos antigos some. */
  reset() {
    for (const f of this.fires) {
      f.billboard.mesh.removeFromParent()
      f.billboard.dispose()
    }
    this.fires = []
    this.flashes = []
    this.blasts = []
    this.regrow = []
    this.hidden.clear()
    this.decals.clear()
    this.particles.clear()
    this.refresh()
  }

  private refresh() {
    this.sources = [...this.flashes.map((f) => f.source), ...this.fires.map((f) => f.source)]
    this.host.lightsChanged()
  }

  dispose() {
    this.reset()
    this.particles.dispose()
    this.decals.dispose()
  }
}
