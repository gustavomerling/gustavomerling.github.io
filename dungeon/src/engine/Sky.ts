import * as THREE from 'three'
import { applyFogDensity, mistAt } from './atmosphere'
import { wind } from './Wind'

/**
 * Céu com ciclo dia/noite. Um domo procedural desenha o gradiente, as nuvens,
 * o sol, a lua (com fase) e as estrelas (com estrelas cadentes); duas
 * DirectionalLights (sol e lua) iluminam a cena e a luz ambiente acompanha.
 * A névoa da cena assume a cor do horizonte.
 *
 * `time` vai de 0 a 1: 0 = meia-noite, 0.25 = nascer do sol, 0.5 = meio-dia,
 * 0.75 = pôr do sol.
 */

/** Direções (mundo) do sol e da lua: atualizadas no lugar a cada quadro (a água usa como uniform). */
export const SUN_DIR = new THREE.Vector3(0, -1, 0)
export const MOON_DIR = new THREE.Vector3(0, 1, 0)

/** Dia (0..1) e crepúsculo (0..1) atuais: a pós-processamento usa para o color grading. */
export const SKY_STATE = { day: 1, dusk: 0, cloud: 0 }

/**
 * Camada de nuvens (compartilhada com a sombra das nuvens no chão): o mesmo
 * campo de ruído, no mesmo deslocamento, para a sombra bater com o céu.
 * `x/z` = deslocamento (em unidades do campo; dá a volta em 256),
 * `cover` = fração do céu coberta 0..1.
 */
export const CLOUD_STATE = { x: 0, z: 0, cover: 0.2 }
/** Altura (m) da camada de nuvens: converte o campo do céu em metros no chão. */
export const CLOUD_HEIGHT = 120
/** Escala do ruído: unidades do campo por unidade de altura da camada. */
export const CLOUD_SCALE = 1.3

/**
 * Ruído das nuvens (GLSL). Hash periódico em 256 células e oitavas ×2/×4:
 * o deslocamento pode dar a volta em 256 sem salto (e sem perder precisão com
 * o tempo). Nomes com prefixo `cl` para não colidir com outros patches.
 */
export const CLOUD_GLSL = /* glsl */ `
float clHash(vec2 p) {
  p = mod(p, 256.0);
  p = fract(p * vec2(0.1031, 0.1030));
  p += dot(p, p.yx + 33.33);
  return fract((p.x + p.y) * p.x);
}
float clNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = p - i;
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(clHash(i), clHash(i + vec2(1.0, 0.0)), u.x), mix(clHash(i + vec2(0.0, 1.0)), clHash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float clField(vec2 p) {
  return clNoise(p) * 0.55 + clNoise(p * 2.0 + 7.3) * 0.28 + clNoise(p * 4.0 + 1.7) * 0.17;
}
// Densidade 0..1 com a cobertura dada (0 = céu limpo, 1 = fechado)
float clDensity(vec2 p, float cover) {
  float lo = 0.78 - cover * 0.62;
  return smoothstep(lo, lo + 0.16, clField(p));
}
`

const VERT = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`

const FRAG = /* glsl */ `
uniform vec3 uSunDir;
uniform vec3 uMoonDir;
uniform vec3 uMoonRight;
uniform vec3 uMoonUp;
uniform float uMoonPhase;
uniform float uDay;
uniform float uDusk;
uniform float uTime;
uniform float uCloud;
uniform float uCover;
uniform vec2 uCloudOffset;
uniform float uFlash;
uniform vec3 uMeteorHead;
uniform vec3 uMeteorTail;
uniform float uMeteor;
varying vec3 vDir;

float hash3(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
${CLOUD_GLSL}

void main() {
  // (vDir nunca é nulo: são os vértices da esfera)
  vec3 d = normalize(vDir);
  float h = d.y;

  // Gradiente do céu: noite <-> dia, com a franja quente do crepúsculo no horizonte
  vec3 zenith = mix(vec3(0.0015, 0.002, 0.005), vec3(0.045, 0.15, 0.40), uDay);
  vec3 horizon = mix(vec3(0.007, 0.008, 0.014), vec3(0.40, 0.50, 0.66), uDay);
  horizon = mix(horizon, vec3(0.52, 0.14, 0.03), uDusk);
  vec3 col = mix(horizon, zenith, sqrt(clamp(h, 0.0, 1.0)));

  // Encoberto: o fundo do céu já acinzenta (as nuvens vêm por cima)
  vec3 overcast = mix(vec3(0.006, 0.007, 0.010), vec3(0.30, 0.32, 0.35), uDay);
  col = mix(col, overcast, uCloud * 0.6);

  // Nuvens: um plano a altura fixa, projetado na direção do olhar, em células
  // pixeladas (blocos de 1/16) e densidade em degraus (visual retrô)
  float dens = 0.0;
  if (h > 0.0) {
    vec2 cp = d.xz / max(h, 0.04) * ${CLOUD_SCALE.toFixed(2)} - uCloudOffset;
    cp = floor(cp * 16.0) / 16.0;
    dens = clDensity(cp, uCover);
    dens = floor(dens * 4.0 + 0.5) / 4.0;
    // Perto do horizonte o plano vira ruído fino: some na névoa
    dens *= smoothstep(0.02, 0.16, h);
  }
  float sd = max(dot(d, uSunDir), 0.0);
  {
    // Cor da nuvem: branca de dia, chumbo de noite, mais escura quanto mais fechado;
    // no crepúsculo acende laranja/rosa (mais do lado do sol)
    vec3 lit = mix(vec3(0.010, 0.011, 0.016), vec3(0.62, 0.64, 0.68), uDay);
    lit *= 1.0 - 0.55 * uCloud;
    vec3 warm = vec3(0.95, 0.42, 0.18) * (0.35 + 0.65 * sd * sd);
    lit = mix(lit, warm, uDusk * (1.0 - 0.6 * uCloud) * 0.8);
    lit += vec3(0.55, 0.6, 0.78) * uFlash;
    // Miolo grosso mais escuro (barriga da nuvem)
    lit *= 1.0 - 0.3 * dens * dens;
    col = mix(col, lit, dens * 0.95);
  }
  // O que está atrás das nuvens: tampado pela nuvem local e um pouco pelo encoberto geral
  float clear = (1.0 - dens) * (1.0 - 0.7 * uCloud);

  // Sol: halo largo, halo apertado e disco (atrás das nuvens só o halo largo)
  col += vec3(1.0, 0.45, 0.15) * pow(sd, 5.0) * 0.22 * (0.25 + uDusk) * (0.4 + 0.6 * (1.0 - uCloud));
  col += vec3(1.0, 0.75, 0.4) * pow(sd, 90.0) * 0.6 * clear;
  col += vec3(1.0, 0.92, 0.75) * smoothstep(0.9993, 0.99968, sd) * 3.0 * clear * clear;

  // Lua: disco com manchas e FASE (terminador de uma esfera iluminada de lado);
  // o lado escuro guarda um tiquinho de luz (luz cinérea)
  float md = max(dot(d, uMoonDir), 0.0);
  float night = 1.0 - uDay;
  float mDisc = smoothstep(0.99925, 0.99962, md);
  float phaseLight = 0.5 - 0.5 * cos(uMoonPhase * 6.2831853);
  if (mDisc > 0.0) {
    vec2 q = vec2(dot(d, uMoonRight), dot(d, uMoonUp)) / 0.0335;
    float qz = sqrt(max(1.0 - dot(q, q), 0.0));
    float ph = uMoonPhase * 6.2831853;
    vec3 L = vec3(sin(ph), 0.0, -cos(ph));
    float lit = smoothstep(-0.12, 0.12, dot(vec3(q, qz), L));
    float craters = 0.72 + 0.28 * hash3(floor(d * 330.0));
    col += vec3(0.75, 0.8, 0.95) * mDisc * night * 1.7 * craters * (0.04 + 0.96 * lit) * clear * clear;
  }
  col += vec3(0.35, 0.45, 0.75) * pow(md, 18.0) * 0.10 * night * clear * (0.25 + 0.75 * phaseLight);

  // Estrelas: só de noite, sumindo perto do horizonte. Cintilam rápido, cada
  // uma no seu ritmo (perto do horizonte cintila mais); cores levemente diferentes
  vec3 sc = floor(d * 190.0);
  float sr = hash3(sc);
  if (sr > 0.9962) {
    float s2 = hash3(sc + 17.0);
    float low = 1.0 - smoothstep(0.1, 0.6, h);
    float tw = 0.6 + 0.4 * sin(uTime * (2.0 + s2 * 7.0) + sr * 60.0) * (0.5 + 0.5 * sin(uTime * (11.0 + s2 * 9.0) + s2 * 40.0) * low);
    float big = s2 > 0.93 ? 1.8 : 1.0;
    vec3 tint = mix(vec3(0.7, 0.78, 1.0), vec3(1.0, 0.85, 0.65), hash3(sc + 41.0));
    float star = night * smoothstep(0.02, 0.25, h) * clear * clear;
    col += tint * star * tw * big * 1.5;
  }

  // Estrela cadente: um risco curto entre a cauda e a cabeça (mais forte na cabeça)
  if (uMeteor > 0.0) {
    vec3 ba = uMeteorHead - uMeteorTail;
    vec3 pa = d - uMeteorTail;
    float mh = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
    float dist = length(pa - ba * mh);
    col += vec3(0.85, 0.9, 1.0) * (1.0 - smoothstep(0.0, 0.007, dist)) * mh * mh * uMeteor * night * clear * 2.5;
  }

  // Relâmpago: o céu inteiro acende num branco azulado (mais em cima)
  col += vec3(0.55, 0.6, 0.78) * uFlash * (0.5 + 0.5 * clamp(h + 0.3, 0.0, 1.0));

  // Abaixo do horizonte escurece para o chão
  col = mix(col, vec3(0.006, 0.006, 0.009), smoothstep(0.0, -0.12, h));

  gl_FragColor = vec4(max(col, 0.0), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`

const smoothstep = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/** Cores (sRGB) do horizonte por período: a névoa acompanha. */
const HORIZON = {
  day: new THREE.Color(0xa8bcd4),
  night: new THREE.Color(0x14161f),
  dusk: new THREE.Color(0xc06028),
}

/** Dias de um ciclo da lua (lua nova → cheia → nova). */
const LUNAR_DAYS = 8
const _up = new THREE.Vector3(0, 1, 0)

export class Sky {
  readonly dome: THREE.Mesh
  readonly sun = new THREE.DirectionalLight(0xfff2dd, 2.2)
  readonly moon = new THREE.DirectionalLight(0xaebfff, 0)
  readonly ambient = new THREE.AmbientLight(0x8fa4c0, 0.4)
  /** Hora do dia 0..1 (0 = meia-noite, 0.5 = meio-dia). */
  time = 0.32
  /** Dias completos que já passaram (a fase da lua anda com eles). */
  days = 3
  /** Duração de um dia completo, em segundos. */
  dayLength = 480
  /** Céu encoberto 0..1 (clima): escurece sol, lua e ambiente, cinza no domo. */
  cloud = 0
  /** Chuva 0..1 (clima): névoa mais densa e fria. */
  rain = 0
  /** Clarão de relâmpago 0..1 (pico curto). */
  flash = 0
  /** Densidade extra da névoa (soma ao multiplicador; ex.: perto da água de noite). */
  fogBoost = 0
  /** Neblina da manhã / variação da névoa pela hora (desligue para níveis fechados). */
  mist = true
  /** Cor do horizonte agora (linear; = cor da névoa): reflexo das poças, etc. */
  readonly horizonColor = new THREE.Color()

  private uniforms: Record<string, THREE.IUniform>
  private fog: THREE.Fog | null
  private readonly fogNear: number
  private readonly fogFar: number
  private readonly tmp = new THREE.Color()
  private readonly target = new THREE.Object3D()
  // Estrela cadente: direção inicial, direção do risco, progresso
  private meteorTimer = 20 + Math.random() * 30
  private meteorT = -1
  private meteorDur = 0.7
  private readonly meteorStart = new THREE.Vector3()
  private readonly meteorDir = new THREE.Vector3()
  private readonly meteorHead = new THREE.Vector3()
  private readonly meteorTail = new THREE.Vector3()
  private readonly moonRight = new THREE.Vector3(1, 0, 0)
  private readonly moonUp = new THREE.Vector3(0, 1, 0)
  private readonly cloudOffset = new THREE.Vector2()

  constructor(scene: THREE.Scene) {
    this.fog = scene.fog instanceof THREE.Fog ? scene.fog : null
    this.fogNear = this.fog?.near ?? 12
    this.fogFar = this.fog?.far ?? 70
    this.uniforms = {
      uSunDir: { value: SUN_DIR },
      uMoonDir: { value: MOON_DIR },
      uMoonRight: { value: this.moonRight },
      uMoonUp: { value: this.moonUp },
      uMoonPhase: { value: 0.5 },
      uDay: { value: 1 },
      uDusk: { value: 0 },
      uTime: { value: 0 },
      uCloud: { value: 0 },
      uCover: { value: 0.2 },
      uCloudOffset: { value: this.cloudOffset },
      uFlash: { value: 0 },
      uMeteorHead: { value: this.meteorHead },
      uMeteorTail: { value: this.meteorTail },
      uMeteor: { value: 0 },
    }
    this.dome = new THREE.Mesh(
      new THREE.SphereGeometry(90, 32, 20),
      new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        uniforms: this.uniforms,
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
      }),
    )
    this.dome.frustumCulled = false
    this.dome.userData.noShadow = true
    scene.add(this.dome)

    // Sol e lua apontam para a origem; a direção vem da posição (raio 60)
    this.sun.target = this.target
    this.moon.target = this.target
    scene.add(this.sun, this.sun.target, this.moon, this.moon.target, this.ambient)
  }

  /** Fase da lua 0..1 (0 = nova, 0.5 = cheia). */
  get moonPhase() {
    return ((this.days + this.time) / LUNAR_DAYS) % 1
  }

  /** Avança o relógio e aplica céu, luzes e névoa. `camera` mantém o domo em volta do jogador. */
  update(dt: number, camera: THREE.Camera) {
    const next = this.time + dt / Math.max(10, this.dayLength)
    if (next >= 1) this.days++
    this.time = next % 1
    // Arco do sol: nasce a leste (0.25), meio-dia no alto (0.5), põe a oeste (0.75)
    const a = (this.time - 0.25) * Math.PI * 2
    SUN_DIR.set(Math.cos(a), Math.sin(a), 0.28).normalize()
    MOON_DIR.copy(SUN_DIR).negate()
    const e = SUN_DIR.y
    const day = smoothstep(-0.12, 0.12, e)
    const dusk = Math.exp(-(e * e) / 0.012)
    SKY_STATE.day = day
    SKY_STATE.dusk = dusk

    const cloud = Math.min(1, Math.max(0, this.cloud))
    const flash = Math.min(1, Math.max(0, this.flash))
    SKY_STATE.cloud = cloud

    // Luzes direcionais: o sol some no horizonte; a lua assume de noite.
    // Nuvens tapam quase toda a luz direta (sobra a difusa, no ambiente).
    // A lua ilumina conforme a fase (lua nova quase não clareia)
    const phase = this.moonPhase
    const phaseLight = 0.5 - 0.5 * Math.cos(phase * Math.PI * 2)
    this.sun.position.copy(SUN_DIR).multiplyScalar(60)
    this.sun.intensity = 2.4 * smoothstep(0.0, 0.18, e) * (1 - 0.82 * cloud)
    this.sun.color.setHex(0xff7a3a).lerp(this.tmp.setHex(0xfff2dd), smoothstep(0.02, 0.4, e))
    this.moon.position.copy(MOON_DIR).multiplyScalar(60)
    this.moon.intensity = 0.5 * smoothstep(0.02, 0.25, -e) * (1 - 0.85 * cloud) * (0.35 + 0.65 * phaseLight)

    // Ambiente: azul-escuro à noite, claro de dia; encoberto fica mais cinza e
    // escuro; o relâmpago acende tudo por um instante
    this.ambient.intensity = (0.12 + 0.26 * day) * (1 - 0.3 * cloud) + flash * 2.4
    this.ambient.color.setHex(0x3a4666).lerp(this.tmp.setHex(0x9fb2c8), day)
    if (cloud > 0) this.ambient.color.lerp(this.tmp.setHex(day > 0.5 ? 0x8a9098 : 0x2e3340), cloud * 0.5)
    if (flash > 0) this.ambient.color.lerp(this.tmp.setHex(0xc8d4ff), Math.min(1, flash * 1.5))

    // Névoa acompanha o horizonte do céu (cinza com nuvens, branca no relâmpago)
    const hc = this.horizonColor
    hc.copy(HORIZON.night).lerp(HORIZON.day, day).lerp(HORIZON.dusk, dusk * 0.6 * (1 - cloud))
    if (cloud > 0) hc.lerp(this.tmp.setHex(day > 0.5 ? 0x7c8590 : 0x101218), cloud * 0.7)
    if (flash > 0) hc.lerp(this.tmp.setHex(0x9aa6c8), Math.min(1, flash))
    if (this.fog) {
      this.fog.color.copy(hc)
      // Densidade: neblina da manhã, chuva fecha a vista, extra de quem chamou
      const density = (this.mist ? mistAt(this.time) : 1) + this.rain * 1.4 + cloud * 0.15 + this.fogBoost
      applyFogDensity(this.fog, this.fogNear, this.fogFar, density)
    }

    // Nuvens: cobrem conforme o clima (sempre sobram umas poucas no céu limpo)
    // e andam com o vento (deslocamento envolve em 256: o ruído é periódico)
    const cover = Math.min(1, 0.2 + cloud * 0.9)
    const speed = (0.004 + 0.006 * wind.strength) * dt
    this.cloudOffset.x = (this.cloudOffset.x + Math.cos(wind.angle) * speed) % 256
    this.cloudOffset.y = (this.cloudOffset.y + Math.sin(wind.angle) * speed) % 256
    CLOUD_STATE.x = this.cloudOffset.x
    CLOUD_STATE.z = this.cloudOffset.y
    CLOUD_STATE.cover = cover

    // Base do disco da lua (para a fase): direita/cima no plano do céu
    this.moonRight.crossVectors(MOON_DIR, _up)
    if (this.moonRight.lengthSq() < 1e-6) this.moonRight.set(1, 0, 0)
    this.moonRight.normalize()
    this.moonUp.crossVectors(this.moonRight, MOON_DIR).normalize()

    this.updateMeteor(dt, day, cloud)

    const u = this.uniforms
    u.uDay.value = day
    u.uDusk.value = dusk
    u.uCloud.value = cloud
    u.uCover.value = cover
    u.uFlash.value = flash
    u.uMoonPhase.value = phase
    u.uTime.value = (u.uTime.value + dt) % 3600
    this.dome.position.copy(camera.position)
  }

  /** Estrelas cadentes: de vez em quando à noite, com céu aberto. */
  private updateMeteor(dt: number, day: number, cloud: number) {
    const u = this.uniforms
    if (this.meteorT >= 0) {
      this.meteorT += dt / this.meteorDur
      if (this.meteorT >= 1) {
        this.meteorT = -1
        u.uMeteor.value = 0
        return
      }
      const t = this.meteorT
      // A cabeça corre; a cauda vem atrás (curta no começo e no fim)
      this.meteorHead.copy(this.meteorStart).addScaledVector(this.meteorDir, t * 0.5).normalize()
      this.meteorTail.copy(this.meteorStart).addScaledVector(this.meteorDir, Math.max(0, t - 0.25) * 0.5).normalize()
      u.uMeteor.value = Math.sin(t * Math.PI)
      return
    }
    if (day > 0.15 || cloud > 0.6) return
    this.meteorTimer -= dt
    if (this.meteorTimer > 0) return
    this.meteorTimer = 15 + Math.random() * 45
    const az = Math.random() * Math.PI * 2
    const el = 0.5 + Math.random() * 0.6
    this.meteorStart.set(Math.cos(az) * Math.cos(el), Math.sin(el), Math.sin(az) * Math.cos(el))
    // Risco: de lado e caindo
    const side = az + Math.PI / 2 + (Math.random() - 0.5) * 1.2
    this.meteorDir.set(Math.cos(side), -0.35 - Math.random() * 0.4, Math.sin(side)).normalize()
    this.meteorDur = 0.5 + Math.random() * 0.5
    this.meteorT = 0
  }

  /** Hora no formato HH:MM (para o HUD). */
  clock() {
    const h = Math.floor(this.time * 24)
    const m = Math.floor(((this.time * 24) % 1) * 60)
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
  }

  dispose() {
    const dome = this.dome
    dome.removeFromParent()
    dome.geometry.dispose()
    ;(dome.material as THREE.Material).dispose()
    for (const o of [this.sun, this.moon, this.ambient, this.sun.target, this.moon.target]) o.removeFromParent()
  }
}
