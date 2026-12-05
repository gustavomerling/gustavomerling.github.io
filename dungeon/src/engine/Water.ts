import * as THREE from 'three'
import { Reflector } from 'three/examples/jsm/objects/Reflector.js'
import { MOON_DIR, SKY_STATE, SUN_DIR } from './Sky'

/** Anéis de onda simultâneos (passos, flechas, monstros). */
const RIPPLES = 16
/** Pontos do rastro de quem anda na água (cada um vira um anel fraquinho). */
const TRAIL = 20
/** Distância (m) entre dois pontos do rastro. */
const TRAIL_STEP = 0.22
/** Ondas direcionais (Gerstner) somadas. */
const WAVES = 4
/** Texels por metro do mapa de profundidade. */
const DEPTH_RES = 2
/** Faixa codificada no mapa de profundidade (m): byte 0 = DEPTH_MIN, 255 = DEPTH_MAX. */
const DEPTH_MIN = -1
const DEPTH_MAX = 3
/** Profundidade assumida quando ninguém informa o terreno (tudo "fundo", sem espuma). */
const DEFAULT_DEPTH = 2
/** Deslocamento horizontal da crista (Q·A) em proporção da amplitude. */
const STEEP = 1.2
/** Velocidade da correnteza no meio do rio (m/s), para a direita (+x). */
const RIVER_SPEED = 0.75

/**
 * Ondas base com vento força 1: comprimento (m), amplitude (m) e desvio (rad)
 * da direção do vento. As mais curtas espalham mais.
 */
// Bem baixas: só dão brilho/distorção (normal); a superfície NÃO sobe e desce
// (ondas longas faziam o lago inteiro "respirar"). Movimento de verdade só
// nos anéis e no rastro de quem anda.
const BASE_WAVES = [
  { len: 2.6, amp: 0.004, ang: 0 },
  { len: 1.7, amp: 0.003, ang: 0.55 },
  { len: 1.1, amp: 0.002, ang: -0.7 },
  { len: 0.8, amp: 0.0012, ang: 1.25 },
]
/** Fase fixa de cada onda (as cristas não nascem alinhadas). */
const PHASES = [0, 1.7, 3.4, 5.1]

const _eye = new THREE.Vector3()
const _quat = new THREE.Quaternion()

export interface WaterArea {
  x0: number
  x1: number
  z0: number
  z1: number
}

/** Profundidade da água num ponto (nível − altura do terreno); negativo = terra seca. */
export type DepthFn = (x: number, z: number) => number

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/**
 * Camada de água: um plano horizontal no nível da água sobre a área toda; o
 * terreno mais alto que ela simplesmente a cobre (o "desnível" desenha o lago e
 * o rio). Reflexo planar (o mundo redesenhado espelhado numa textura pequena),
 * distorcido por ondinhas.
 *
 * - Ondas direcionais (Gerstner) somadas, guiadas pelo vento (`setWind`); as
 *   normais do fragment shader são as derivadas analíticas das mesmas ondas.
 * - Mapa de profundidade (opcional, `depthAt`): raso fica claro e mostra o
 *   leito, fundo fica escuro; espuma recortada na linha da margem.
 * - Rio (curva `riverZ`): ondinhas e risquinhos descem a correnteza.
 * - `ripple()` cria anéis (passos, flechas); `setRain()` espalha gotas
 *   procedurais (sem gastar os slots dos anéis).
 * - Vista de baixo (câmera mergulhada): janela de Snell clara, resto escuro.
 *
 * O reflexo só é redesenhado quando a câmera se mexe (custa a cena inteira).
 */
export class Water {
  readonly mesh: Reflector
  readonly level: number
  readonly area: WaterArea
  private ripples: THREE.Vector4[] = Array.from({ length: RIPPLES }, () => new THREE.Vector4(0, 0, -99, 0))
  /** Rastro: (x, z, tempo, força) dos últimos pontos por onde o corpo passou. */
  private trail: THREE.Vector4[] = Array.from({ length: TRAIL }, () => new THREE.Vector4(0, 0, -99, 0))
  private trailNext = 0
  private readonly trailLast = new THREE.Vector2(1e9, 1e9)
  private next = 0
  private uniforms: Record<string, THREE.IUniform>
  private time = 0
  private readonly river: { base: number; amp: number; freq: number }
  /** Ondas atuais: direção (xz), número de onda k, amplitude. */
  private readonly waves: THREE.Vector4[] = Array.from({ length: WAVES }, () => new THREE.Vector4())
  /** Frequência angular de cada onda (rad/s). */
  private readonly omega = new THREE.Vector4()
  private readonly wind = new THREE.Vector3(1, 0, 0.5)
  /** Mapa de profundidade (byte por texel) e textura correspondente. */
  private depthData: Uint8Array
  private depthW: number
  private depthH: number
  private depthTex: THREE.DataTexture
  /** Câmera do último reflexo (posição/rotação): evita redesenhar parado. */
  private readonly lastEye = new THREE.Vector3()
  private readonly lastQuat = new THREE.Quaternion()
  private hasReflection = false

  /**
   * @param depthAt profundidade da água em (x, z) (ex.: `level - alturaDoTerreno`).
   *   Sem ela, a água é toda "funda" (sem espuma nem leito aparente).
   */
  constructor(area: WaterArea, level: number, river: { base: number; amp: number; freq: number }, depthAt?: DepthFn) {
    this.level = level
    this.area = { ...area }
    this.river = { ...river }
    const w = area.x1 - area.x0
    const d = area.z1 - area.z0

    this.depthW = Math.max(2, Math.round(w * DEPTH_RES))
    this.depthH = Math.max(2, Math.round(d * DEPTH_RES))
    this.depthData = new Uint8Array(this.depthW * this.depthH)
    this.depthTex = new THREE.DataTexture(this.depthData, this.depthW, this.depthH, THREE.RedFormat, THREE.UnsignedByteType)
    // Linear: a margem fica redonda; o shader já amostra em células pixeladas
    this.depthTex.magFilter = this.depthTex.minFilter = THREE.LinearFilter
    this.depthTex.generateMipmaps = false
    this.depthTex.unpackAlignment = 1
    this.bakeDepth(depthAt)

    // Subdividido (~1 vértice/m): o shader move os vértices (ondulação real)
    const geo = new THREE.PlaneGeometry(w, d, Math.round(w), Math.round(d))
    this.mesh = new Reflector(geo, {
      // Reflexo em baixa resolução: combina com o render retrô e custa pouco
      textureWidth: 256,
      textureHeight: 256,
      clipBias: 0.003,
      shader: {
        name: 'RetroWater',
        uniforms: {
          color: { value: null },
          tDiffuse: { value: null },
          textureMatrix: { value: null },
          time: { value: 0 },
          ripples: { value: this.ripples },
          trail: { value: this.trail },
          river: { value: new THREE.Vector3(river.base, river.amp, river.freq) },
          moonDir: { value: MOON_DIR },
          sunDir: { value: SUN_DIR },
          // xz = posição de quem anda na água, z = velocidade (m/s)
          body: { value: new THREE.Vector4(0, 0, 0, 0) },
          waves: { value: this.waves },
          waveOmega: { value: this.omega },
          // xz = direção do vento, z = força
          wind: { value: this.wind },
          rain: { value: 0 },
          // 0 = noite, 1 = dia (cor da água rasa, espuma)
          daylight: { value: 1 },
          tDepth: { value: this.depthTex },
          // x0, z0, 1/largura, 1/profundidade
          depthArea: { value: new THREE.Vector4(area.x0, area.z0, 1 / w, 1 / d) },
          depthRange: { value: new THREE.Vector2(DEPTH_MIN, DEPTH_MAX - DEPTH_MIN) },
        },
        vertexShader: VERT,
        fragmentShader: FRAG,
      },
    })
    const rt = this.mesh.getRenderTarget()
    rt.texture.magFilter = rt.texture.minFilter = THREE.NearestFilter
    rt.texture.generateMipmaps = false
    this.mesh.rotation.x = -Math.PI / 2
    this.mesh.position.set(area.x0 + w / 2, level, area.z0 + d / 2)
    this.mesh.userData.noShadow = true
    const mat = this.mesh.material as THREE.ShaderMaterial
    mat.transparent = true
    // Visível de baixo também (mergulhado): o shader troca o visual pelo lado
    mat.side = THREE.DoubleSide
    this.uniforms = mat.uniforms
    this.setWind(1, 0.4, 0.5)

    // Reflexo só quando a câmera muda: andando/olhando atualiza TODO quadro
    // (sem atraso visível) e parado reaproveita o último (custo zero, já que
    // cada reflexo é a cena inteira redesenhada). Com a câmera embaixo d'água o
    // próprio Reflector pula (plano de costas).
    const original = this.mesh.onBeforeRender
    this.mesh.onBeforeRender = (renderer, scene, camera, geometry, material, group) => {
      camera.updateMatrixWorld()
      _eye.setFromMatrixPosition(camera.matrixWorld)
      _quat.setFromRotationMatrix(camera.matrixWorld)
      // ~2 mm de deslocamento ou ~0,1° de rotação já redesenham
      const moved = !this.hasReflection || _eye.distanceToSquared(this.lastEye) > 4e-6 || Math.abs(_quat.dot(this.lastQuat)) < 1 - 2e-6
      if (!moved) return
      this.hasReflection = true
      this.lastEye.copy(_eye)
      this.lastQuat.copy(_quat)
      original.call(this.mesh, renderer, scene, camera, geometry, material, group)
    }
  }

  /**
   * (Re)calcula o mapa de profundidade (depois de mudar o terreno, por exemplo).
   * Sem função, tudo vira água funda.
   */
  bakeDepth(depthAt?: DepthFn) {
    const { x0, x1, z0, z1 } = this.area
    const sx = (x1 - x0) / this.depthW
    const sz = (z1 - z0) / this.depthH
    for (let j = 0; j < this.depthH; j++)
      for (let i = 0; i < this.depthW; i++) {
        const depth = depthAt ? depthAt(x0 + (i + 0.5) * sx, z0 + (j + 0.5) * sz) : DEFAULT_DEPTH
        const v = (depth - DEPTH_MIN) / (DEPTH_MAX - DEPTH_MIN)
        this.depthData[i + j * this.depthW] = Math.round(Math.min(1, Math.max(0, v)) * 255)
      }
    this.depthTex.needsUpdate = true
  }

  /** Profundidade (m) amostrada do mapa (bilinear, como no shader). */
  depthAt(x: number, z: number) {
    const { x0, x1, z0, z1 } = this.area
    const fx = Math.min(this.depthW - 1, Math.max(0, ((x - x0) / (x1 - x0)) * this.depthW - 0.5))
    const fz = Math.min(this.depthH - 1, Math.max(0, ((z - z0) / (z1 - z0)) * this.depthH - 0.5))
    const i = Math.floor(fx)
    const j = Math.floor(fz)
    const i1 = Math.min(this.depthW - 1, i + 1)
    const j1 = Math.min(this.depthH - 1, j + 1)
    const tx = fx - i
    const tz = fz - j
    const at = (a: number, b: number) => this.depthData[a + b * this.depthW]
    const v = ((at(i, j) * (1 - tx) + at(i1, j) * tx) * (1 - tz) + (at(i, j1) * (1 - tx) + at(i1, j1) * tx) * tz) / 255
    return DEPTH_MIN + v * (DEPTH_MAX - DEPTH_MIN)
  }

  /** O ponto (x, z) está sob o plano d'água (dentro da área)? */
  contains(x: number, z: number) {
    const a = this.area
    return x >= a.x0 && x < a.x1 && z >= a.z0 && z < a.z1
  }

  /** Quanto (0..1) o ponto está no leito do rio (mesma conta do shader). */
  private riverAmount(x: number, z: number) {
    const r = this.river
    return 1 - smoothstep(1.2, 1.9, Math.abs(z - (r.base + r.amp * Math.sin(x * r.freq))))
  }

  /** Amortecimento das ondas: somem na margem e o rio tem menos marola. */
  private waveDamp(x: number, z: number) {
    return smoothstep(0, 0.5, this.depthAt(x, z)) * (1 - 0.55 * this.riverAmount(x, z))
  }

  /**
   * Altura (mundo) da superfície em (x, z) agora: nível + ondas (só a parte
   * vertical; o deslocamento horizontal da crista é pequeno).
   */
  surfaceAt(x: number, z: number) {
    if (!this.contains(x, z)) return this.level
    const damp = this.waveDamp(x, z)
    let y = 0
    for (let i = 0; i < WAVES; i++) {
      const w = this.waves[i]
      const th = w.z * (w.x * x + w.y * z) - this.omega.getComponent(i) * this.time + PHASES[i]
      y += w.w * damp * Math.sin(th)
    }
    return this.level + y
  }

  /**
   * Correnteza em (x, z) (m/s, horizontal): rio abaixo dentro da calha do rio
   * (segue a curva) e uma deriva fraquinha com o vento no resto.
   */
  currentAt(x: number, z: number, out: { x: number; z: number } = { x: 0, z: 0 }) {
    out.x = 0
    out.z = 0
    if (!this.contains(x, z)) return out
    const r = this.river
    const rv = this.riverAmount(x, z)
    // Tangente da curva z = base + amp·sin(x·freq), apontando para +x
    const tz = r.amp * r.freq * Math.cos(x * r.freq)
    const len = Math.hypot(1, tz)
    const drift = 0.06 * this.wind.z
    out.x = (rv * RIVER_SPEED) / len + this.wind.x * drift * (1 - rv)
    out.z = ((rv * RIVER_SPEED) * tz) / len + this.wind.y * drift * (1 - rv)
    return out
  }

  /**
   * Vento: direção (x, z) no plano e força (0 = calmaria, 1 = ventania; pode
   * passar um pouco de 1). Recalcula as ondas direcionais.
   */
  setWind(x: number, z: number, strength: number) {
    const len = Math.hypot(x, z)
    const dx = len > 1e-6 ? x / len : 1
    const dz = len > 1e-6 ? z / len : 0
    const s = Math.max(0, strength)
    this.wind.set(dx, dz, s)
    const base = Math.atan2(dz, dx)
    // Mesmo calmo sobra uma marola mínima (a água nunca fica um espelho morto)
    const scale = 0.15 + s
    BASE_WAVES.forEach((b, i) => {
      const a = base + b.ang
      const k = (Math.PI * 2) / b.len
      this.waves[i].set(Math.cos(a), Math.sin(a), k, b.amp * scale)
      // Dispersão de águas fundas (ω = √(g·k)), mais lenta para um lago calmo
      this.omega.setComponent(i, Math.sqrt(9.8 * k) * 0.7)
    })
  }

  /** Chuva caindo na água: 0 = nada, 1 = temporal (anéis procedurais). */
  setRain(intensity: number) {
    this.uniforms.rain.value = Math.min(1, Math.max(0, intensity))
  }

  update(time: number) {
    this.time = time
    this.uniforms.time.value = time
    this.uniforms.daylight.value = SKY_STATE.day
  }

  /** Onda circular a partir de (x, z), começando em `time`. */
  ripple(x: number, z: number, time: number, strength = 1) {
    this.ripples[this.next].set(x, z, time, strength)
    this.next = (this.next + 1) % RIPPLES
  }

  /** Onda circular a partir de (x, z), começando agora (tempo do último `update`). */
  splash(x: number, z: number, strength = 1) {
    this.ripple(x, z, this.time, strength)
  }

  /**
   * Corpo andando dentro da água: a superfície se agita em volta dele e o
   * rastro acompanha. `speed` em m/s (0 = parado, some suavemente).
   */
  setBody(x: number, z: number, speed: number) {
    ;(this.uniforms.body.value as THREE.Vector4).set(x, z, speed, speed > 0.05 ? 1 : 0)
    this.wake(x, z, speed)
  }

  /**
   * Rastro de onda: a cada TRAIL_STEP andados deixa um ponto que abre num anel
   * fraco; os anéis em fila formam o "V" atrás de quem anda. Serve para o
   * jogador e para monstros/objetos (chame com a posição e a velocidade).
   */
  wake(x: number, z: number, speed: number) {
    if (speed < 0.15) return
    if (Math.hypot(x - this.trailLast.x, z - this.trailLast.y) < TRAIL_STEP) return
    this.trailLast.set(x, z)
    this.trail[this.trailNext].set(x, z, this.time, Math.min(1, speed / 3))
    this.trailNext = (this.trailNext + 1) % TRAIL
  }

  /**
   * Move/redimensiona o plano (mundo infinito: segue o jogador). Mesmo
   * tamanho: o mapa de profundidade é deslocado e só as faixas novas são
   * calculadas com `depthAt`; tamanho novo: refaz geometria e mapa inteiros.
   */
  setArea(area: WaterArea, depthAt?: DepthFn) {
    const a = this.area
    const w = area.x1 - area.x0
    const d = area.z1 - area.z0
    const sameSize = w === a.x1 - a.x0 && d === a.z1 - a.z0
    if (sameSize && area.x0 === a.x0 && area.z0 === a.z0) return
    const old = { ...a }
    Object.assign(this.area, area)
    if (!sameSize) {
      this.depthW = Math.max(2, Math.round(w * DEPTH_RES))
      this.depthH = Math.max(2, Math.round(d * DEPTH_RES))
      this.depthData = new Uint8Array(this.depthW * this.depthH)
      this.depthTex.dispose()
      this.depthTex = new THREE.DataTexture(this.depthData, this.depthW, this.depthH, THREE.RedFormat, THREE.UnsignedByteType)
      this.depthTex.magFilter = this.depthTex.minFilter = THREE.LinearFilter
      this.depthTex.generateMipmaps = false
      this.depthTex.unpackAlignment = 1
      this.uniforms.tDepth.value = this.depthTex
      this.mesh.geometry.dispose()
      this.mesh.geometry = new THREE.PlaneGeometry(w, d, Math.round(w), Math.round(d))
      this.bakeDepth(depthAt)
    } else {
      // Desloca em texels (a área anda em metros inteiros × DEPTH_RES)
      const di = Math.round((area.x0 - old.x0) * DEPTH_RES)
      const dj = Math.round((area.z0 - old.z0) * DEPTH_RES)
      const prev = this.depthData.slice()
      const W = this.depthW
      const H = this.depthH
      const sx = w / W
      const sz = d / H
      for (let j = 0; j < H; j++)
        for (let i = 0; i < W; i++) {
          const oi = i + di
          const oj = j + dj
          if (oi >= 0 && oj >= 0 && oi < W && oj < H) this.depthData[i + j * W] = prev[oi + oj * W]
          else {
            const depth = depthAt ? depthAt(area.x0 + (i + 0.5) * sx, area.z0 + (j + 0.5) * sz) : DEFAULT_DEPTH
            this.depthData[i + j * W] = Math.round(Math.min(1, Math.max(0, (depth - DEPTH_MIN) / (DEPTH_MAX - DEPTH_MIN))) * 255)
          }
        }
      this.depthTex.needsUpdate = true
    }
    this.mesh.position.set(area.x0 + w / 2, this.level, area.z0 + d / 2)
    ;(this.uniforms.depthArea.value as THREE.Vector4).set(area.x0, area.z0, 1 / w, 1 / d)
    this.hasReflection = false
  }

  /** Recalcula a profundidade só num retângulo (chunk novo gerado). */
  bakeDepthRegion(x0: number, z0: number, x1: number, z1: number, depthAt: DepthFn) {
    const a = this.area
    const W = this.depthW
    const H = this.depthH
    const sx = (a.x1 - a.x0) / W
    const sz = (a.z1 - a.z0) / H
    const i0 = Math.max(0, Math.floor((x0 - a.x0) / sx))
    const i1 = Math.min(W, Math.ceil((x1 - a.x0) / sx))
    const j0 = Math.max(0, Math.floor((z0 - a.z0) / sz))
    const j1 = Math.min(H, Math.ceil((z1 - a.z0) / sz))
    if (i0 >= i1 || j0 >= j1) return
    for (let j = j0; j < j1; j++)
      for (let i = i0; i < i1; i++) {
        const depth = depthAt(a.x0 + (i + 0.5) * sx, a.z0 + (j + 0.5) * sz)
        this.depthData[i + j * W] = Math.round(Math.min(1, Math.max(0, (depth - DEPTH_MIN) / (DEPTH_MAX - DEPTH_MIN))) * 255)
      }
    this.depthTex.needsUpdate = true
  }

  /** Troca a curva do rio (base muito longe = sem rio). */
  setRiver(river: { base: number; amp: number; freq: number }) {
    Object.assign(this.river, river)
    ;(this.uniforms.river.value as THREE.Vector3).set(river.base, river.amp, river.freq)
  }

  dispose() {
    this.depthTex.dispose()
    this.mesh.dispose()
  }
}

/** Funções comuns aos dois shaders: ondas, profundidade, rio. */
const COMMON = /* glsl */ `
uniform float time;
uniform vec4 waves[${WAVES}];
uniform vec4 waveOmega;
uniform vec3 river; // centro z = base + amp * sin(x * freq)
uniform sampler2D tDepth;
uniform vec4 depthArea;
uniform vec2 depthRange;

float waterDepth(vec2 p) {
  vec2 uv = (p - depthArea.xy) * depthArea.zw;
  return texture2D(tDepth, uv).r * depthRange.y + depthRange.x;
}

float riverAmount(vec2 p) {
  return 1.0 - smoothstep(1.2, 1.9, abs(p.y - (river.x + river.y * sin(p.x * river.z))));
}

// Soma das ondas de Gerstner em p (mundo xz). Retorna o deslocamento (xyz) e,
// em slope, as derivadas da altura (dY/dx, dY/dz) para a normal.
vec3 gerstner(vec2 p, float damp, out vec2 slope) {
  vec3 d = vec3(0.0);
  slope = vec2(0.0);
  float phases[4] = float[4](${PHASES.map((v) => v.toFixed(2)).join(', ')});
  for (int i = 0; i < ${WAVES}; i++) {
    vec4 w = waves[i];
    float a = w.w * damp;
    float th = w.z * dot(w.xy, p) - waveOmega[i] * time + phases[i];
    float s = sin(th);
    float c = cos(th);
    d.xz += ${STEEP.toFixed(2)} * a * w.xy * c;
    d.y += a * s;
    slope += w.xy * (w.z * a * c);
  }
  return d;
}
`

const VERT = /* glsl */ `
uniform mat4 textureMatrix;
${COMMON}
varying vec4 vUv;
varying vec3 vWorld;

void main() {
  vec3 p = position;
  vec2 wxz = (modelMatrix * vec4(p, 1.0)).xz;
  // Ondas somem na margem (não furam o barranco) e o rio tem menos marola
  float damp = smoothstep(0.0, 0.5, waterDepth(wxz)) * (1.0 - 0.55 * riverAmount(wxz));
  // Superfície parada (sem deslocar vértices): as ondas só entram na normal
  vUv = textureMatrix * vec4(p, 1.0);
  vWorld = (modelMatrix * vec4(p, 1.0)).xyz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`

const FRAG = /* glsl */ `
uniform sampler2D tDiffuse;
${COMMON}
uniform vec4 ripples[${RIPPLES}];
uniform vec4 trail[${TRAIL}];
uniform vec3 moonDir;
uniform vec3 sunDir;
uniform vec4 body; // xz = posição de quem anda na água, z = velocidade, w = dentro
uniform vec3 wind; // xy = direção, z = força
uniform float rain;
uniform float daylight;
varying vec4 vUv;
varying vec3 vWorld;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

// Gotas de chuva: uma gota por célula (quando sorteada), que reaparece em outro
// lugar a cada ciclo. x = anel, yz = empurrão (gradiente) para a distorção.
vec3 rainRings(vec2 p, float cell, float period, float seed) {
  vec2 g = p / cell;
  vec2 c = floor(g);
  vec2 f = fract(g);
  float ph = hash(c + seed);
  float cyc = floor(time / period + ph);
  float t = fract(time / period + ph);
  vec2 id = c + vec2(cyc * 1.37, cyc * 0.71) + seed;
  if (hash(id + 4.1) > rain * 0.85) return vec3(0.0);
  vec2 ctr = 0.3 + 0.4 * vec2(hash(id + 1.3), hash(id + 2.9));
  vec2 dv = (f - ctr) * cell;
  float d = length(dv);
  float r = t * cell * 0.38;
  float w = exp(-pow((d - r) * 28.0, 2.0)) * (1.0 - t);
  // Respingo no centro logo que a gota cai
  w += step(d, 0.03) * step(t, 0.12);
  return vec3(w, dv / max(d, 0.001) * w);
}

void main() {
  // Pixelado como o resto do jogo: amostra em células de 1/12 m
  vec2 p = floor(vWorld.xz * 12.0) / 12.0;
  float rv = riverAmount(p);
  float depth = waterDepth(p);
  float damp = smoothstep(0.0, 0.5, depth) * (1.0 - 0.55 * rv);
  vec2 slope;
  gerstner(p, damp, slope);

  // Ondas dos passos: anéis que abrem e somem
  float ring = 0.0;
  vec2 push = vec2(0.0);
  for (int i = 0; i < ${RIPPLES}; i++) {
    vec4 r = ripples[i];
    float age = time - r.z;
    if (age < 0.0 || age > 2.5) continue;
    vec2 dv = p - r.xy;
    float d = length(dv);
    float w = exp(-pow((d - age * 1.1) * 5.0, 2.0)) * exp(-age * 1.6) * r.w;
    ring += w;
    push += dv / max(d, 0.001) * w;
  }

  // Rastro: anéis baixos e largos saindo de cada ponto por onde o corpo passou
  float wakeW = 0.0;
  for (int i = 0; i < ${TRAIL}; i++) {
    vec4 t = trail[i];
    float age = time - t.z;
    if (age < 0.0 || age > 3.0) continue;
    vec2 dv = p - t.xy;
    float d = length(dv);
    float w = exp(-pow((d - age * 0.55 - 0.1) * 6.0, 2.0)) * exp(-age * 1.4) * t.w;
    wakeW += w;
    push += dv / max(d, 0.001) * w * 0.6;
  }
  ring += min(wakeW, 1.2) * 0.35;

  // Quem anda dentro da água agita a superfície em volta (contínuo)
  vec2 bd = p - body.xy;
  float bdist = length(bd);
  float churn = exp(-bdist * bdist * 4.0) * body.z;
  push += bd / max(bdist, 0.001) * churn * 0.05;
  ring += churn * 0.55;

  // Chuva: duas camadas de gotas (tamanhos e ritmos diferentes)
  float drops = 0.0;
  if (rain > 0.001) {
    vec3 r1 = rainRings(p, 0.9, 0.85, 0.0);
    vec3 r2 = rainRings(p, 0.55, 0.65, 13.0);
    drops = r1.x + r2.x * 0.8;
    push += (r1.yz + r2.yz * 0.8) * 0.5;
  }

  // Ondinhas: no lago rolam com o vento; no rio descem a correnteza seguindo a curva
  vec2 wd = wind.xy;
  vec2 pl = p - wd * time * (0.15 + 0.5 * wind.z);
  float tl = time * 0.35;
  vec2 lake = vec2(sin(pl.x * 2.3 + tl * 1.7 + pl.y * 1.4), cos(pl.y * 2.9 - tl * 1.2 + pl.x * 0.5)) * 0.6
            + vec2(sin((pl.x + pl.y) * 4.7 - tl * 2.8), cos((pl.x - pl.y) * 3.9 + tl * 2.3)) * 0.4;
  vec2 rtan = normalize(vec2(1.0, river.y * river.z * cos(p.x * river.z)));
  vec2 pr = p - rtan * time * 1.5;
  float tr = time * 1.8;
  vec2 flowing = vec2(sin(pr.x * 2.3 + tr * 1.7 + pr.y * 1.4), cos(pr.y * 2.9 - tr * 1.2 + pr.x * 0.5)) * 0.6
               + vec2(sin((pr.x + pr.y) * 4.7 - tr * 2.8), cos((pr.x - pr.y) * 3.9 + tr * 2.3)) * 0.4;
  vec2 small = lake * mix(0.0035, 0.006, wind.z) * (1.0 - rv) + flowing * 0.011 * rv;
  // Distorção do reflexo: ondinhas + anéis + inclinação das ondas grandes
  vec2 nrm = small + push * 0.02 + slope * 0.08;
  // Normal: a derivada analítica das ondas de Gerstner + o detalhe miúdo
  vec3 n = normalize(vec3(-slope.x + small.x * 8.0 + push.x * 0.15, 1.0, -slope.y + small.y * 8.0 + push.y * 0.15));

  vec3 V = normalize(cameraPosition - vWorld);
  float light = 0.15 + 0.85 * daylight;

  // --- Visto de baixo (mergulhado) ---
  if (!gl_FrontFacing) {
    // Janela de Snell: olhando para cima dentro do cone (~48°) vê o céu claro;
    // fora dele, reflexo total (o fundo escuro)
    float up = clamp(-V.y + dot(n.xz, V.xz) * 0.6, 0.0, 1.0);
    float win = smoothstep(0.6, 0.72, up);
    vec3 under = mix(vec3(0.008, 0.026, 0.028), vec3(0.09, 0.16, 0.17) * light, win);
    under += vec3(0.05, 0.06, 0.06) * clamp(ring + drops, 0.0, 1.0) * light;
    float sparkleU = step(0.99, hash(floor(p * 10.0) + vec2(floor(time * 5.0)))) * win;
    under += vec3(0.25) * sparkleU * light;
    gl_FragColor = vec4(under, mix(0.88, 0.55, win));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    return;
  }

  vec4 uv = vUv;
  uv.xy += nrm * uv.w;
  vec3 refl = texture2DProj(tDiffuse, uv).rgb;

  // Fresnel: rasante reflete mais (a água "abre" para o céu no horizonte)
  float fres = 0.35 + 0.65 * pow(1.0 - clamp(V.y, 0.0, 1.0), 3.0);

  // Cor pela profundidade: fundo escuro; raso turquesa-barrento e transparente (mostra o leito)
  float shallow = 1.0 - smoothstep(0.0, 0.9, depth);
  vec3 deep = mix(vec3(0.012, 0.024, 0.03), vec3(0.018, 0.036, 0.042), rv);
  vec3 shallowCol = vec3(0.05, 0.075, 0.058) * light;
  vec3 col = mix(deep, shallowCol, shallow * 0.75) + refl * mix(0.15, 0.35, fres) + refl * refl * 0.1;
  float alpha = mix(0.8, 0.4, shallow);

  // Brilho do sol e da lua na ondulação (specular; só o que está acima do horizonte)
  vec3 Rs = reflect(-sunDir, n);
  col += vec3(1.0, 0.92, 0.75) * pow(max(dot(Rs, V), 0.0), 60.0) * 0.8 * step(0.0, sunDir.y);
  vec3 Rm = reflect(-moonDir, n);
  col += vec3(0.85, 0.88, 1.0) * pow(max(dot(Rm, V), 0.0), 60.0) * 0.5 * step(0.0, moonDir.y);

  // Correnteza: risquinhos claros que descem o rio acompanhando a curva
  float rc = river.x + river.y * sin(vWorld.x * river.z);
  vec2 q = vec2((vWorld.x - time * 1.4) * 1.6, (vWorld.z - rc) * 6.0);
  vec2 cell = floor(q);
  vec2 f = fract(q);
  float streak = step(0.88, hash(cell)) * step(0.15, f.x) * step(f.x, 0.85) * step(0.35, f.y) * step(f.y, 0.65);
  col += vec3(0.05, 0.065, 0.07) * streak * rv;

  // Espuma dos passos e da chuva: aparece mesmo olhando para baixo (onde o fresnel é baixo)
  float foamy = clamp(ring * 1.4 + drops * 0.9, 0.0, 1.0);
  col += vec3(0.09, 0.1, 0.105) * foamy * (0.3 + 0.7 * fres);
  alpha = max(alpha, 0.55 * foamy);

  // Espuma da margem: faixa recortada onde a profundidade vai a zero, que
  // avança e recua devagar (marola batendo)
  // (fina e discreta: larga demais virava manchas brancas no raso)
  float lap = 0.025 + 0.012 * sin(time * 0.9 + vnoise(p * 0.7) * 6.0);
  float band = 1.0 - smoothstep(lap * 0.3, lap + 0.02, depth);
  float broken = step(0.55, vnoise(p * 4.0 + vec2(time * 0.2, -time * 0.15)));
  float foam = band * broken * step(-0.02, depth);
  col = mix(col, vec3(0.2, 0.22, 0.21) * light, foam * 0.45);
  alpha = mix(alpha, 0.7, foam * 0.6);

  // Faíscas: brilhos pontuais onde a ondulação pega a luz (mais no rasante)
  float sparkle = step(0.985, hash(floor(p * 10.0) + vec2(floor(time * 6.0))));
  col += vec3(0.28, 0.3, 0.33) * sparkle * fres;

  // Rasante fica mais opaco (o reflexo domina)
  alpha = clamp(alpha + (fres - 0.35) * 0.35, 0.0, 0.95);
  gl_FragColor = vec4(col, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`
