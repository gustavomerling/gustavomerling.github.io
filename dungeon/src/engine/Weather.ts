import * as THREE from 'three'
import { wind } from './Wind'

/**
 * Clima: limpo / nublado / chuva / tempestade / neve, com transições suaves.
 * Muda sozinho de tempos em tempos (cadeia simples: limpo ⇄ nublado ⇄ chuva
 * ⇄ tempestade; nublado → neve, mais raro) e pode ser trocado na mão (`cycle`).
 *
 * Entrega valores contínuos (cloud, rain, snow, storm, vento) que o resto
 * aplica: Sky (céu, ambiente, névoa), Wind (força), a chuva e a neve (aqui) e
 * a água. Também acumula o estado das superfícies: `wetness` (molhado, seca
 * devagar) e `snowCover` (neve acumulada, derrete quando para de nevar).
 */

export type WeatherKind = 'clear' | 'cloudy' | 'rain' | 'storm' | 'snow'

export const WEATHER_ORDER: readonly WeatherKind[] = ['clear', 'cloudy', 'rain', 'storm', 'snow']

export const WEATHER_LABEL: Record<WeatherKind, string> = {
  clear: 'limpo',
  cloudy: 'nublado',
  rain: 'chuva',
  storm: 'tempestade',
  snow: 'neve',
}

interface Targets {
  cloud: number
  rain: number
  snow: number
  wind: number
  storm: number
}

const TARGETS: Record<WeatherKind, Targets> = {
  clear: { cloud: 0, rain: 0, snow: 0, wind: 0.8, storm: 0 },
  cloudy: { cloud: 0.6, rain: 0, snow: 0, wind: 1.2, storm: 0 },
  rain: { cloud: 0.85, rain: 0.65, snow: 0, wind: 1.5, storm: 0 },
  storm: { cloud: 1, rain: 1, snow: 0, wind: 2.6, storm: 1 },
  snow: { cloud: 0.8, rain: 0, snow: 1, wind: 1.1, storm: 0 },
}

/** Próximo clima automático (com pesos). Neve é rara (só a partir do nublado). */
const NEXT: Record<WeatherKind, [WeatherKind, number][]> = {
  clear: [['cloudy', 1]],
  cloudy: [['clear', 0.5], ['rain', 0.4], ['snow', 0.1]],
  rain: [['cloudy', 0.6], ['storm', 0.4]],
  storm: [['rain', 1]],
  snow: [['cloudy', 1]],
}

/** O que a chuva precisa do mundo. */
export interface RainHost {
  /** Altura (mundo) onde a gota para na coluna (cx, cz), procurando para baixo a partir de `fromY`; -Infinity = nada. */
  columnTop(cx: number, cz: number, fromY: number): number
  /** Gota bateu (respingo). `water` = caiu na água. */
  splash?(x: number, y: number, z: number, water: boolean): void
  /** Nível da água (a gota para nele se o chão estiver abaixo). */
  waterLevel?: number
}

/** Raio (m) em volta da câmera onde chove. */
const RADIUS = 11
const ABOVE = 9
const BELOW = 7
/** Grade toroidal de alturas de coluna (lado em células, potência de 2). */
const GRID = 32
const GRID_MASK = GRID - 1
/** Colunas reavaliadas por quadro (o mundo pode mudar: telhado novo). */
const REFRESH_PER_FRAME = 40

/** Receita de uma precipitação (chuva ou neve: o mesmo sistema). */
interface PrecipitationStyle {
  maxDrops: number
  /** Velocidade de queda (m/s): mínimo + sorteio. */
  speed: [number, number]
  /** Comprimento do risco (m): mínimo + sorteio. */
  len: [number, number]
  /** Quanto o vento carrega (× vetor do vento). */
  drift: number
  /** Balanço lateral (m/s) — flocos de neve. */
  wobble: number
  color: [number, number, number]
  opacity: [number, number]
  /** Respinga ao bater? */
  splash: boolean
}

const RAIN_STYLE: PrecipitationStyle = {
  maxDrops: 900,
  speed: [9, 4],
  len: [0.25, 0.25],
  drift: 1.6,
  wobble: 0,
  color: [0.62, 0.69, 0.77],
  opacity: [0.35, 0.25],
  splash: true,
}

/** Neve: devagar, riscos curtíssimos (1–2 px = flocos), carregada e balançada pelo vento. */
const SNOW_STYLE: PrecipitationStyle = {
  maxDrops: 700,
  speed: [0.9, 0.7],
  len: [0.03, 0.025],
  drift: 1.1,
  wobble: 0.45,
  color: [0.92, 0.94, 0.98],
  opacity: [0.6, 0.3],
  splash: false,
}

/**
 * Precipitação: riscos de 1 px (LineSegments) em volta da câmera, inclinados
 * pelo vento, que param no primeiro bloco da coluna (telhado, chão) ou na
 * água. Chuva = riscos longos e rápidos; neve = pontinhos lentos que balançam.
 */
class Precipitation {
  readonly mesh: THREE.LineSegments
  private readonly style: PrecipitationStyle
  private readonly positions: Float32Array
  private readonly x: Float32Array
  private readonly y: Float32Array
  private readonly z: Float32Array
  private readonly speed: Float32Array
  private readonly len: Float32Array
  private readonly phase: Float32Array
  private readonly colX = new Int32Array(GRID * GRID).fill(0x7fffffff)
  private readonly colZ = new Int32Array(GRID * GRID)
  private readonly colH = new Float32Array(GRID * GRID)
  private readonly colWater = new Uint8Array(GRID * GRID)
  private refreshCursor = 0
  private readonly material: THREE.LineBasicMaterial
  private camX = 0
  private camY = 0
  private camZ = 0
  private placed = false
  private host: RainHost | null = null
  /** Respingos por quadro (limite). */
  private splashBudget = 0

  constructor(style: PrecipitationStyle) {
    this.style = style
    const n = style.maxDrops
    this.x = new Float32Array(n)
    this.y = new Float32Array(n)
    this.z = new Float32Array(n)
    this.speed = new Float32Array(n)
    this.len = new Float32Array(n)
    this.phase = new Float32Array(n)
    this.positions = new Float32Array(n * 6)
    const geo = new THREE.BufferGeometry()
    const attr = new THREE.BufferAttribute(this.positions, 3)
    attr.setUsage(THREE.DynamicDrawUsage)
    geo.setAttribute('position', attr)
    geo.setDrawRange(0, 0)
    this.material = new THREE.LineBasicMaterial({ color: 0x9fb0c4, transparent: true, opacity: 0.5, depthWrite: false })
    this.mesh = new THREE.LineSegments(geo, this.material)
    this.mesh.frustumCulled = false
    this.mesh.userData.noShadow = true
    this.mesh.raycast = () => {}
    for (let i = 0; i < n; i++) {
      this.speed[i] = style.speed[0] + Math.random() * style.speed[1]
      this.len[i] = style.len[0] + Math.random() * style.len[1]
      this.phase[i] = Math.random() * 100
      this.y[i] = -1e6
    }
  }

  /** Altura onde a precipitação para na coluna (cache em grade toroidal). */
  private stopAt(cx: number, cz: number): number {
    const slot = ((cx & GRID_MASK) << 5) | (cz & GRID_MASK)
    if (this.colX[slot] !== cx || this.colZ[slot] !== cz) this.compute(slot, cx, cz)
    return this.colH[slot]
  }

  private compute(slot: number, cx: number, cz: number) {
    const host = this.host!
    let h = host.columnTop(cx, cz, this.camY + ABOVE + 4)
    let water = 0
    const wl = host.waterLevel
    if (wl !== undefined && h < wl) {
      h = wl
      water = 1
    }
    this.colX[slot] = cx
    this.colZ[slot] = cz
    this.colH[slot] = h
    this.colWater[slot] = water
  }

  /** Esquece as alturas (mapa trocado). */
  invalidate() {
    this.colX.fill(0x7fffffff)
  }

  private respawn(i: number, top: boolean) {
    this.x[i] = this.camX + (Math.random() * 2 - 1) * RADIUS
    this.z[i] = this.camZ + (Math.random() * 2 - 1) * RADIUS
    this.y[i] = top ? this.camY + ABOVE + Math.random() * 2 : this.camY - BELOW + Math.random() * (ABOVE + BELOW)
  }

  update(dt: number, time: number, camera: THREE.Camera, intensity: number, brightness: number, host: RainHost) {
    this.host = host
    const st = this.style
    const active = Math.round(st.maxDrops * Math.min(1, intensity))
    const geo = this.mesh.geometry
    if (active <= 0) {
      geo.setDrawRange(0, 0)
      this.mesh.visible = false
      return
    }
    this.mesh.visible = true
    const first = !this.placed
    this.placed = true
    this.camX = camera.position.x
    this.camY = camera.position.y
    this.camZ = camera.position.z
    // Algumas colunas reavaliadas por quadro (telhado construído, bloco removido)
    for (let k = 0; k < REFRESH_PER_FRAME; k++) {
      const slot = this.refreshCursor
      this.refreshCursor = (this.refreshCursor + 1) % (GRID * GRID)
      if (this.colX[slot] !== 0x7fffffff) this.compute(slot, this.colX[slot], this.colZ[slot])
    }
    this.material.color.setRGB(st.color[0] * brightness, st.color[1] * brightness, st.color[2] * brightness)
    this.material.opacity = st.opacity[0] + st.opacity[1] * Math.min(1, intensity)
    // Vento inclina e carrega as gotas/flocos
    const ws = wind.at(this.camX, this.camZ, time)
    const hx = ws.x * st.drift
    const hz = ws.z * st.drift
    const wob = st.wobble
    this.splashBudget = st.splash ? 6 : 0
    const pos = this.positions
    const fl = Math.floor
    for (let i = 0; i < active; i++) {
      if (first || this.y[i] < -1e5) this.respawn(i, false)
      let vx = hx
      let vz = hz
      if (wob > 0) {
        // Floco: balança em volta da deriva (cada um no seu ritmo)
        const ph = this.phase[i]
        vx += Math.sin(time * 1.3 + ph) * wob
        vz += Math.cos(time * 1.1 + ph * 1.7) * wob
      }
      let x = this.x[i] + vx * dt
      let z = this.z[i] + vz * dt
      let y = this.y[i] - this.speed[i] * dt
      // A câmera andou: a gota que ficou para trás reaparece do outro lado
      if (x < this.camX - RADIUS) x += RADIUS * 2
      else if (x > this.camX + RADIUS) x -= RADIUS * 2
      if (z < this.camZ - RADIUS) z += RADIUS * 2
      else if (z > this.camZ + RADIUS) z -= RADIUS * 2
      const cx = fl(x)
      const cz = fl(z)
      const stop = this.stopAt(cx, cz)
      if (y <= stop) {
        // Bateu: respingo de vez em quando (perto da câmera), e volta lá para cima
        if (stop > -1e5 && this.splashBudget > 0 && host.splash && Math.random() < 0.35) {
          const dx = x - this.camX
          const dz = z - this.camZ
          if (dx * dx + dz * dz < 64) {
            this.splashBudget--
            host.splash(x, stop, z, this.colWater[((cx & GRID_MASK) << 5) | (cz & GRID_MASK)] === 1)
          }
        }
        this.respawn(i, true)
        x = this.x[i]
        z = this.z[i]
        y = this.y[i]
        // Coluna coberta acima de onde a gota nasce (dentro de casa, caverna): não aparece
        if (this.stopAt(fl(x), fl(z)) >= y) y = -1e6
      } else if (y < this.camY - BELOW) {
        this.respawn(i, true)
        x = this.x[i]
        z = this.z[i]
        y = this.y[i]
        if (this.stopAt(fl(x), fl(z)) >= y) y = -1e6
      }
      this.x[i] = x
      this.y[i] = y
      this.z[i] = z
      const o = i * 6
      if (y < -1e5) {
        // Escondida: segmento degenerado longe
        pos[o] = pos[o + 3] = 0
        pos[o + 1] = pos[o + 4] = -1e4
        pos[o + 2] = pos[o + 5] = 0
        continue
      }
      // Risco: de baixo (ponta) para cima, contra o movimento
      const l = this.len[i]
      const k = l / this.speed[i]
      pos[o] = x
      pos[o + 1] = y
      pos[o + 2] = z
      pos[o + 3] = x - vx * k
      pos[o + 4] = y + l
      pos[o + 5] = z - vz * k
    }
    geo.setDrawRange(0, active * 2)
    ;(geo.getAttribute('position') as THREE.BufferAttribute).needsUpdate = true
  }

  dispose() {
    this.mesh.removeFromParent()
    this.mesh.geometry.dispose()
    this.material.dispose()
  }
}

export class Weather {
  kind: WeatherKind = 'clear'
  /** Valores atuais (suavizados) 0..1, exceto `wind` (força). */
  cloud = 0
  rain = 0
  snow = 0
  storm = 0
  windStrength = 0.8
  /** Superfícies molhadas 0..1: sobe com a chuva (e a neve derretendo), seca devagar (mais rápido ao sol). */
  wetness = 0
  /** Neve acumulada no chão 0..1: sobe nevando, derrete quando para (mais rápido de dia e com chuva). */
  snowCover = 0
  /** Clarão de relâmpago agora (0..1). */
  flash = 0
  /** Troca automática de clima. */
  auto = true
  /** Chamado a cada raio (para um trovão, se um dia houver som). */
  onStrike?: (strength: number) => void

  readonly group = new THREE.Group()
  private readonly rainFx = new Precipitation(RAIN_STYLE)
  private readonly snowFx = new Precipitation(SNOW_STYLE)
  private timer = 150 + Math.random() * 120
  /** Constante de tempo da transição (s): manual é rápida. */
  private tau = 12
  private nextStrike = 6
  private readonly pulseT = new Float32Array(3).fill(-1e9)
  private readonly pulseA = new Float32Array(3)

  constructor() {
    this.group.add(this.rainFx.mesh, this.snowFx.mesh)
  }

  get label() {
    return WEATHER_LABEL[this.kind]
  }

  /** Precipitação total (chuva ou neve) 0..1: o que apaga vaga-lumes, poeira etc. */
  get precipitation() {
    return Math.max(this.rain, this.snow)
  }

  /** Muda o clima (rápido = transição de poucos segundos). */
  set(kind: WeatherKind, fast = false) {
    this.kind = kind
    this.tau = fast ? 2.5 : 12
    this.timer = 120 + Math.random() * 180
    // Neve dura menos (é rara e "especial")
    if (kind === 'snow') this.timer *= 0.7
    if (kind === 'storm') this.nextStrike = fast ? 2 + Math.random() * 2 : 6
  }

  /** Próximo da lista (tecla). */
  cycle(): WeatherKind {
    const i = WEATHER_ORDER.indexOf(this.kind)
    this.set(WEATHER_ORDER[(i + 1) % WEATHER_ORDER.length], true)
    return this.kind
  }

  /** Mapa trocado: a chuva recalcula onde para. */
  invalidate() {
    this.rainFx.invalidate()
    this.snowFx.invalidate()
  }

  /**
   * Avança clima, vento, relâmpagos, chuva/neve em volta da câmera e o
   * estado das superfícies. `brightness`: luz do céu agora (0 noite .. 1 dia).
   */
  update(dt: number, time: number, camera: THREE.Camera, brightness: number, host: RainHost) {
    if (this.auto) {
      this.timer -= dt
      if (this.timer <= 0) {
        const opts = NEXT[this.kind]
        let r = Math.random() * opts.reduce((s, o) => s + o[1], 0)
        let next = opts[0][0]
        for (const [k, w] of opts) {
          if ((r -= w) <= 0) {
            next = k
            break
          }
        }
        this.set(next)
      }
    }
    const t = TARGETS[this.kind]
    const a = 1 - Math.exp(-dt / this.tau)
    this.cloud += (t.cloud - this.cloud) * a
    // Chuva e neve vêm depois das nuvens (e vão embora antes)
    const gate = Math.min(1, Math.max(0, (this.cloud - 0.5) / 0.3))
    this.rain += (t.rain * gate - this.rain) * a
    this.snow += (t.snow * gate - this.snow) * a
    this.storm += (t.storm - this.storm) * a
    this.windStrength += (t.wind - this.windStrength) * a
    wind.baseStrength = this.windStrength
    wind.gustiness = 0.45 + 0.2 * this.storm

    // Superfícies: neve acumula (~1 min para cobrir), derrete parada (dia/chuva aceleram);
    // a água do derretimento molha. Chuva molha em ~30 s; seca em alguns minutos
    if (this.snow > 0.05) this.snowCover = Math.min(1, this.snowCover + (this.snow * dt) / 60)
    else if (this.snowCover > 0) {
      const melt = Math.min(this.snowCover, ((0.4 + 0.6 * brightness + this.rain * 2) * dt) / 110)
      this.snowCover -= melt
      this.wetness = Math.min(1, this.wetness + melt * 0.9)
    }
    if (this.rain > 0.05) this.wetness = Math.min(1, this.wetness + (this.rain * dt) / 30)
    else {
      const sun = brightness * (1 - this.cloud * 0.7)
      this.wetness = Math.max(0, this.wetness - ((0.25 + 0.75 * sun) * dt) / 150)
    }

    // Relâmpagos: só com tempestade de verdade; 2–3 pulsos rápidos por raio
    if (this.storm > 0.6) {
      this.nextStrike -= dt
      if (this.nextStrike <= 0) {
        const s = 0.55 + Math.random() * 0.45
        this.pulseT[0] = time
        this.pulseA[0] = s
        this.pulseT[1] = time + 0.08 + Math.random() * 0.1
        this.pulseA[1] = s * (0.4 + Math.random() * 0.4)
        this.pulseT[2] = Math.random() < 0.6 ? time + 0.25 + Math.random() * 0.25 : -1e9
        this.pulseA[2] = s * (0.5 + Math.random() * 0.5)
        this.nextStrike = (4 + Math.random() * 12) / this.storm
        this.onStrike?.(s)
      }
    }
    let flash = 0
    for (let i = 0; i < 3; i++) {
      const dtp = time - this.pulseT[i]
      if (dtp >= 0 && dtp < 1) flash = Math.max(flash, this.pulseA[i] * Math.exp(-dtp * 13))
    }
    this.flash = flash

    const light = Math.min(1.4, 0.18 + 0.82 * brightness + flash)
    this.rainFx.update(dt, time, camera, this.rain, light, host)
    this.snowFx.update(dt, time, camera, this.snow, Math.min(1.2, 0.25 + 0.75 * brightness + flash), host)
  }

  dispose() {
    this.rainFx.dispose()
    this.snowFx.dispose()
  }
}
