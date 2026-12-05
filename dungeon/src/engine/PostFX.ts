import * as THREE from 'three'
import { SKY_STATE, SUN_DIR } from './Sky'

/** Força de cada efeito de câmera; 0 desliga. */
export interface PostEffectsSettings {
  /** Escurece os cantos da tela. */
  vignette: number
  /** Ruído animado por cima da imagem (grão de filme). */
  grain: number
  /** Separação das cores RGB, crescendo para as bordas (estilo CRT). */
  aberration: number
  /** Brilho suave em volta das áreas claras (tochas, sol, janelas). */
  bloom: number
  /** Reflexos/“fantasmas” alinhados ao sol, escondidos quando ele está encoberto. */
  flare: number
  /** Correção de cor conforme a hora do dia. */
  grade: number
}

const FULLSCREEN_VS = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`

/** Separa o que é claro (acima do limiar) para o bloom borrar. */
const BRIGHT_FS = /* glsl */ `
uniform sampler2D tColor;
uniform float uThreshold;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tColor, vUv).rgb;
  float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
  gl_FragColor = vec4(c * smoothstep(uThreshold, uThreshold + 0.6, lum), 1.0);
}`

/** Gaussiano separável de 9 amostras (roda na metade da resolução interna). */
const BLUR_FS = /* glsl */ `
uniform sampler2D tColor;
uniform vec2 uDirection;
varying vec2 vUv;
void main() {
  vec3 sum = texture2D(tColor, vUv).rgb * 0.227027;
  sum += (texture2D(tColor, vUv + uDirection * 1.3846).rgb + texture2D(tColor, vUv - uDirection * 1.3846).rgb) * 0.316216;
  sum += (texture2D(tColor, vUv + uDirection * 3.2308).rgb + texture2D(tColor, vUv - uDirection * 3.2308).rgb) * 0.070270;
  gl_FragColor = vec4(sum, 1.0);
}`

/** Passo final: aberração, bloom, flare, correção de cor, vinheta e grão. */
const COMPOSITE_FS = /* glsl */ `
#include <packing>

uniform sampler2D tColor;
uniform sampler2D tBloom;
uniform sampler2D tDepth;
uniform vec2 uTexel;
uniform vec2 uSunUv;
uniform float uSunVis;
uniform float uTime;
uniform float uNear;
uniform float uFar;
uniform float uVignette;
uniform float uGrain;
uniform float uAberration;
uniform float uBloom;
uniform float uFlare;
uniform float uGrade;
uniform vec3 uTint;
uniform float uSaturation;
uniform float uContrast;
uniform float uUnderwater;
uniform vec3 uWaterFog;
varying vec2 vUv;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float viewDist(vec2 uv) {
  return -perspectiveDepthToViewZ(texture2D(tDepth, uv).x, uNear, uFar);
}

/** Mancha redonda e suave de um fantasma da lente. */
vec3 ghost(vec2 uv, vec2 p, float aspect, float size, vec3 tint) {
  vec2 d = (uv - p) * vec2(aspect, 1.0);
  return tint * exp(-dot(d, d) / (size * size));
}

void main() {
  vec2 uv = vUv;
  // Embaixo d'água: a imagem ondula de leve (refração da água em movimento)
  if (uUnderwater > 0.0) {
    uv += vec2(sin(vUv.y * 38.0 + uTime * 2.6), cos(vUv.x * 31.0 + uTime * 2.1)) * 0.0035 * uUnderwater;
  }
  vec2 fromCenter = uv - 0.5;
  float aspect = uTexel.y / uTexel.x;

  // Aberração cromática: R e B se afastam do centro, G fica na posição.
  vec2 shift = fromCenter * uAberration;
  vec3 col;
  col.r = texture2D(tColor, uv + shift).r;
  col.g = texture2D(tColor, uv).g;
  col.b = texture2D(tColor, uv - shift).b;

  // Bloom: brilho borrado das áreas claras, somado de volta.
  col += texture2D(tBloom, uv).rgb * uBloom;

  // Lens flare: halo, risco horizontal e fantasmas na linha sol → centro.
  if (uFlare > 0.0 && uSunVis > 0.0) {
    vec2 sun = clamp(uSunUv, 0.0, 1.0);
    // Oclusão suave: olha em volta do sol, não só o pixel central.
    vec2 probe = uTexel * 6.0;
    float vis = uSunVis * (
      smoothstep(uFar * 0.98, uFar * 0.995, viewDist(sun)) * 0.6 +
      smoothstep(uFar * 0.98, uFar * 0.995, viewDist(sun + vec2(probe.x, 0.0))) * 0.1 +
      smoothstep(uFar * 0.98, uFar * 0.995, viewDist(sun - vec2(probe.x, 0.0))) * 0.1 +
      smoothstep(uFar * 0.98, uFar * 0.995, viewDist(sun + vec2(0.0, probe.y))) * 0.1 +
      smoothstep(uFar * 0.98, uFar * 0.995, viewDist(sun - vec2(0.0, probe.y))) * 0.1
    );
    vec2 d = (uv - sun) * vec2(aspect, 1.0);
    vec3 flare = vec3(1.0, 0.70, 0.40) * exp(-length(d) * 12.0) * 0.8;
    flare += vec3(1.0, 0.85, 0.6) * exp(-length(d) * 45.0) * 0.7;
    flare += vec3(1.0, 0.80, 0.55) * exp(-abs(uv.y - sun.y) * 45.0) * exp(-abs(uv.x - sun.x) * 2.0) * 0.6;
    flare += ghost(uv, sun + (vec2(0.5) - sun) * 0.45, aspect, 0.050, vec3(0.95, 0.62, 0.25)) * 0.55;
    flare += ghost(uv, sun + (vec2(0.5) - sun) * 0.80, aspect, 0.085, vec3(0.35, 0.80, 0.65)) * 0.40;
    flare += ghost(uv, sun + (vec2(0.5) - sun) * 1.25, aspect, 0.130, vec3(0.65, 0.40, 0.95)) * 0.45;
    flare += ghost(uv, sun + (vec2(0.5) - sun) * 1.70, aspect, 0.190, vec3(0.30, 0.55, 0.90)) * 0.30;
    col += (flare + vec3(1.0, 0.75, 0.5) * 0.12) * uFlare * vis;
  }

  // Embaixo d'água: tudo esverdeado e uma névoa grossa azul-esverdeada pela distância
  if (uUnderwater > 0.0) {
    float fogF = 1.0 - exp(-viewDist(uv) * 0.22);
    vec3 tinted = col * vec3(0.5, 0.82, 0.78);
    col = mix(col, mix(tinted, uWaterFog, fogF), uUnderwater);
  }

  // Vinheta: cantos mais escuros, normalizada pelo aspect.
  float r = length(fromCenter * vec2(aspect, 1.0)) / length(vec2(0.5 * aspect, 0.5));
  col *= 1.0 - uVignette * smoothstep(0.45, 1.1, r);

  gl_FragColor = vec4(max(col, 0.0), 1.0);
  #include <colorspace_fragment>

  // Correção de cor DEPOIS da conversão: em sRGB o contraste tem pivô
  // perceptual e não afunda as sombras como faria em espaço linear.
  vec3 srgb = gl_FragColor.rgb;
  float lum = dot(srgb, vec3(0.299, 0.587, 0.114));
  srgb = mix(vec3(lum), srgb, mix(1.0, uSaturation, uGrade));
  srgb = mix(srgb, (srgb - 0.5) * uContrast + 0.5, uGrade);
  srgb = mix(srgb, srgb * uTint, uGrade);

  // Grão de filme: ruído por pixel, trocando 24 vezes por segundo. Em sRGB o
  // ruído fica uniforme aos olhos, sem virar um "chuvisco" enorme nas sombras.
  srgb += (hash(floor(uv / uTexel) + floor(uTime * 24.0) * 1.37) - 0.5) * uGrain;
  gl_FragColor.rgb = clamp(srgb, 0.0, 1.0);
}`

const hdrTarget = (filter: THREE.MagnificationTextureFilter) =>
  new THREE.WebGLRenderTarget(1, 1, {
    type: THREE.HalfFloatType,
    minFilter: filter,
    magFilter: filter,
    depthBuffer: false,
  })

const _tint = new THREE.Color()
const _day = new THREE.Color()
const _dusk = new THREE.Color()
const _water = new THREE.Color()

/**
 * Efeitos de câmera que rodam depois do depth blur: bloom, lens flare,
 * vinheta, grão, aberração cromática e correção de cor dia/noite.
 * Tudo na resolução interna (200 linhas): custa quase nada.
 */
export class PostFX {
  readonly settings: PostEffectsSettings = {
    vignette: 0.35,
    grain: 0.018,
    aberration: 0.004,
    bloom: 0.5,
    flare: 1,
    grade: 1,
  }

  /** Onde o passe anterior (depth blur) desenha o quadro a ser composto. */
  readonly input: THREE.WebGLRenderTarget

  private bloomA: THREE.WebGLRenderTarget
  private bloomB: THREE.WebGLRenderTarget
  private brightMat: THREE.ShaderMaterial
  private blurMat: THREE.ShaderMaterial
  private compositeMat: THREE.ShaderMaterial
  private quad: THREE.Mesh
  private scene = new THREE.Scene()
  private camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  private bloomWidth = 1
  private bloomHeight = 1
  private time = 0
  private readonly sunUv = new THREE.Vector2(0.5, 0.5)
  private sunVis = 0
  private readonly sunNdc = new THREE.Vector3()
  private readonly sunView = new THREE.Vector3()
  /** 0 = câmera no seco, 1 = câmera mergulhada. */
  private underwater = 0

  constructor() {
    this.input = hdrTarget(THREE.NearestFilter)
    this.bloomA = hdrTarget(THREE.LinearFilter)
    this.bloomB = hdrTarget(THREE.LinearFilter)

    this.brightMat = new THREE.ShaderMaterial({
      vertexShader: FULLSCREEN_VS,
      fragmentShader: BRIGHT_FS,
      uniforms: {
        tColor: { value: null },
        uThreshold: { value: 0.8 },
      },
      depthTest: false,
      depthWrite: false,
    })
    this.blurMat = new THREE.ShaderMaterial({
      vertexShader: FULLSCREEN_VS,
      fragmentShader: BLUR_FS,
      uniforms: {
        tColor: { value: null },
        uDirection: { value: new THREE.Vector2() },
      },
      depthTest: false,
      depthWrite: false,
    })
    this.compositeMat = new THREE.ShaderMaterial({
      vertexShader: FULLSCREEN_VS,
      fragmentShader: COMPOSITE_FS,
      uniforms: {
        tColor: { value: null },
        tBloom: { value: null },
        tDepth: { value: null },
        uTexel: { value: new THREE.Vector2(1, 1) },
        uSunUv: { value: this.sunUv },
        uSunVis: { value: 0 },
        uTime: { value: 0 },
        uNear: { value: 0.05 },
        uFar: { value: 100 },
        uVignette: { value: 0 },
        uGrain: { value: 0 },
        uAberration: { value: 0 },
        uBloom: { value: 0 },
        uFlare: { value: 0 },
        uGrade: { value: 0 },
        uTint: { value: new THREE.Color(1, 1, 1) },
        uSaturation: { value: 1 },
        uContrast: { value: 1 },
        uUnderwater: { value: 0 },
        uWaterFog: { value: new THREE.Color() },
      },
      depthTest: false,
      depthWrite: false,
    })

    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.compositeMat)
    this.quad.frustumCulled = false
    this.scene.add(this.quad)
  }

  /**
   * Câmera embaixo d'água (0..1; valores no meio = olho cruzando a superfície):
   * tinta verde-azulada, névoa grossa e ondulação da imagem.
   */
  setUnderwater(amount: number) {
    this.underwater = Math.min(1, Math.max(0, amount))
  }

  setSize(w: number, h: number) {
    this.input.setSize(w, h)
    this.bloomWidth = Math.max(1, Math.round(w / 2))
    this.bloomHeight = Math.max(1, Math.round(h / 2))
    this.bloomA.setSize(this.bloomWidth, this.bloomHeight)
    this.bloomB.setSize(this.bloomWidth, this.bloomHeight)
    ;(this.compositeMat.uniforms.uTexel.value as THREE.Vector2).set(1 / w, 1 / h)
  }

  /** Direção do sol na tela: só acende o flare se ele está na frente e acima do horizonte. */
  private updateSun(camera: THREE.PerspectiveCamera) {
    // A câmera olha para -z: o sol está à frente se o vetor "para frente" aponta para ele.
    this.sunView.set(0, 0, -1).applyQuaternion(camera.quaternion)
    const elevation = THREE.MathUtils.smoothstep(SUN_DIR.y, -0.05, 0.03)
    if (this.sunView.dot(SUN_DIR) < 0.05 || elevation <= 0) {
      this.sunVis = 0
      return
    }
    this.sunNdc.copy(SUN_DIR).multiplyScalar(50).add(camera.position).project(camera)
    const x = this.sunNdc.x * 0.5 + 0.5
    const y = this.sunNdc.y * 0.5 + 0.5
    this.sunUv.set(x, y)
    const edge = Math.min(x, 1 - x, y, 1 - y)
    this.sunVis = elevation * THREE.MathUtils.smoothstep(edge, -0.03, 0.08)
  }

  /** Tinta/saturação/contraste do grading: noite fria, dia neutro, crepúsculo quente. */
  private updateGrade() {
    const { day, dusk } = SKY_STATE
    _tint.setRGB(0.9, 0.95, 1.08).lerp(_day.setRGB(1.02, 1.0, 0.97), day).lerp(_dusk.setRGB(1.08, 0.92, 0.78), dusk * 0.6)
    const u = this.compositeMat.uniforms
    ;(u.uTint.value as THREE.Color).copy(_tint)
    u.uSaturation.value = 0.92 + 0.1 * day
    u.uContrast.value = 1 + 0.03 * day
  }

  render(
    renderer: THREE.WebGLRenderer,
    color: THREE.Texture,
    depth: THREE.Texture,
    camera: THREE.PerspectiveCamera,
    dt: number,
  ) {
    this.time += dt
    this.updateSun(camera)
    const s = this.settings
    const u = this.compositeMat.uniforms
    u.tColor.value = color
    u.tDepth.value = depth
    u.uNear.value = camera.near
    u.uFar.value = camera.far
    u.uTime.value = this.time
    // Mergulhado não tem flare (o sol fica atrás da superfície)
    u.uSunVis.value = this.sunVis * (1 - this.underwater)
    u.uUnderwater.value = this.underwater
    // Cor da névoa d'água: acompanha a luz do dia (linear, antes da conversão)
    ;(u.uWaterFog.value as THREE.Color).setRGB(0.003, 0.01, 0.012).lerp(_water.setRGB(0.035, 0.1, 0.095), SKY_STATE.day)
    u.uVignette.value = s.vignette
    u.uGrain.value = s.grain
    u.uAberration.value = s.aberration
    u.uBloom.value = s.bloom
    u.uFlare.value = s.flare
    u.uGrade.value = s.grade
    this.updateGrade()

    if (s.bloom > 0) {
      this.brightMat.uniforms.tColor.value = color
      this.quad.material = this.brightMat
      renderer.setRenderTarget(this.bloomA)
      renderer.render(this.scene, this.camera)

      this.blurMat.uniforms.tColor.value = this.bloomA.texture
      ;(this.blurMat.uniforms.uDirection.value as THREE.Vector2).set(1 / this.bloomWidth, 0)
      this.quad.material = this.blurMat
      renderer.setRenderTarget(this.bloomB)
      renderer.render(this.scene, this.camera)

      this.blurMat.uniforms.tColor.value = this.bloomB.texture
      ;(this.blurMat.uniforms.uDirection.value as THREE.Vector2).set(0, 1 / this.bloomHeight)
      renderer.setRenderTarget(this.bloomA)
      renderer.render(this.scene, this.camera)
    }
    u.tBloom.value = this.bloomA.texture

    this.quad.material = this.compositeMat
    renderer.setRenderTarget(null)
    renderer.render(this.scene, this.camera)
  }

  dispose() {
    this.input.dispose()
    this.bloomA.dispose()
    this.bloomB.dispose()
    this.brightMat.dispose()
    this.blurMat.dispose()
    this.compositeMat.dispose()
    this.quad.geometry.dispose()
  }
}
