import * as THREE from 'three'

export interface DepthBlurOptions {
  /** Raio máximo do borrão, em pixels da resolução interna. */
  maxRadius?: number
  /** Velocidade do foco automático (1/s): maior = foca mais rápido. */
  focusSpeed?: number
}

const FULLSCREEN_VS = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`

/** Foco automático: distância no centro da tela, suavizada no tempo (ping-pong 1×1). */
const FOCUS_FS = /* glsl */ `
#include <packing>
uniform sampler2D tDepth;
uniform sampler2D tPrev;
uniform float uNear;
uniform float uFar;
uniform float uBlend;
varying vec2 vUv;
float viewDist(vec2 uv) {
  return -perspectiveDepthToViewZ(texture2D(tDepth, uv).x, uNear, uFar);
}
void main() {
  // O mais perto entre 5 pontos no centro: uma grade fina na frente ganha do fundo
  float d = viewDist(vec2(0.5));
  d = min(d, viewDist(vec2(0.47, 0.5)));
  d = min(d, viewDist(vec2(0.53, 0.5)));
  d = min(d, viewDist(vec2(0.5, 0.46)));
  d = min(d, viewDist(vec2(0.5, 0.54)));
  float prev = texture2D(tPrev, vec2(0.5)).r;
  gl_FragColor = vec4(prev <= 0.0 ? d : mix(prev, d, uBlend), 0.0, 0.0, 1.0);
}`

const BLUR_FS = /* glsl */ `
#include <packing>
uniform sampler2D tColor;
uniform sampler2D tDepth;
uniform sampler2D tFocus;
uniform float uNear;
uniform float uFar;
uniform float uMaxRadius;
uniform vec2 uTexel;
varying vec2 vUv;

float viewDist(vec2 uv) {
  return -perspectiveDepthToViewZ(texture2D(tDepth, uv).x, uNear, uFar);
}

// Raio do borrão (px) para uma distância, dado o foco. Atrás do foco borra
// devagar (paisagem ao longe); bem na frente do foco, um pouco.
float coc(float z, float focus) {
  float farBlur = smoothstep(focus + 3.0, focus * 2.0 + 18.0, z);
  float nearBlur = (1.0 - smoothstep(focus * 0.3, focus * 0.6, z)) * step(4.0, focus) * 0.6;
  return max(farBlur, nearBlur) * uMaxRadius;
}

// Disco de 12 amostras (2 anéis)
const vec2 TAPS[12] = vec2[](
  vec2(1.0, 0.0), vec2(0.5, 0.866), vec2(-0.5, 0.866), vec2(-1.0, 0.0), vec2(-0.5, -0.866), vec2(0.5, -0.866),
  vec2(0.433, 0.25), vec2(0.0, 0.5), vec2(-0.433, 0.25), vec2(-0.433, -0.25), vec2(0.0, -0.5), vec2(0.433, -0.25)
);

void main() {
  vec4 base = texture2D(tColor, vUv);
  float focus = max(texture2D(tFocus, vec2(0.5)).r, 0.5);
  float z = viewDist(vUv);
  float r = coc(z, focus);
  vec3 col = base.rgb;
  if (r > 0.35) {
    vec3 sum = base.rgb;
    float wsum = 1.0;
    for (int i = 0; i < 12; i++) {
      vec2 uv = vUv + TAPS[i] * r * uTexel;
      float zs = viewDist(uv);
      // Algo nítido NA FRENTE não vaza para o fundo borrado
      float w = zs + 0.5 >= z ? 1.0 : clamp(coc(zs, focus) / r, 0.0, 1.0);
      sum += texture2D(tColor, uv).rgb * w;
      wsum += w;
    }
    col = sum / wsum;
  }
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`

/**
 * Depth blur (profundidade de campo) com foco automático no centro da tela.
 * A cena é desenhada numa render target com profundidade; um passe de tela
 * cheia borra cada pixel conforme a distância ao foco. Tudo na resolução
 * interna (200 linhas): custa quase nada.
 */
export class DepthBlur {
  enabled = true
  private target: THREE.WebGLRenderTarget
  private focus: [THREE.WebGLRenderTarget, THREE.WebGLRenderTarget]
  private focusMat: THREE.ShaderMaterial
  private blurMat: THREE.ShaderMaterial
  private quad: THREE.Mesh
  private scene = new THREE.Scene()
  private camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
  private focusSpeed: number

  constructor({ maxRadius = 1.1, focusSpeed = 4 }: DepthBlurOptions = {}) {
    this.focusSpeed = focusSpeed
    this.target = new THREE.WebGLRenderTarget(1, 1, {
      // Meia precisão: a cena é escura e 8 bits lineares fariam faixas
      type: THREE.HalfFloatType,
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      depthTexture: new THREE.DepthTexture(1, 1),
    })
    const focusRT = () => new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter })
    this.focus = [focusRT(), focusRT()]
    this.focusMat = new THREE.ShaderMaterial({
      vertexShader: FULLSCREEN_VS,
      fragmentShader: FOCUS_FS,
      uniforms: {
        tDepth: { value: this.target.depthTexture },
        tPrev: { value: null },
        uNear: { value: 0.05 },
        uFar: { value: 100 },
        uBlend: { value: 1 },
      },
      depthTest: false,
      depthWrite: false,
    })
    this.blurMat = new THREE.ShaderMaterial({
      vertexShader: FULLSCREEN_VS,
      fragmentShader: BLUR_FS,
      uniforms: {
        tColor: { value: this.target.texture },
        tDepth: { value: this.target.depthTexture },
        tFocus: { value: null },
        uNear: { value: 0.05 },
        uFar: { value: 100 },
        uMaxRadius: { value: maxRadius },
        uTexel: { value: new THREE.Vector2(1, 1) },
      },
      depthTest: false,
      depthWrite: false,
    })
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.blurMat)
    this.quad.frustumCulled = false
    this.scene.add(this.quad)
  }

  setSize(w: number, h: number) {
    this.target.setSize(w, h)
    ;(this.blurMat.uniforms.uTexel.value as THREE.Vector2).set(1 / w, 1 / h)
  }

  /** Profundidade da cena do último quadro (efeitos como o lens flare precisam dela). */
  get depthTexture(): THREE.Texture {
    return this.target.depthTexture!
  }

  /**
   * Desenha a cena (com ou sem o borrão de profundidade) e devolve a textura do
   * quadro resultante. Com `out`, o resultado vai para esse alvo em vez da tela,
   * para outro passe poder continuar em cima dele.
   */
  render(
    renderer: THREE.WebGLRenderer,
    scene: THREE.Scene,
    camera: THREE.PerspectiveCamera,
    dt: number,
    out: THREE.WebGLRenderTarget | null = null,
  ): THREE.Texture {
    renderer.setRenderTarget(this.target)
    renderer.render(scene, camera)
    if (!this.enabled) return this.target.texture
    for (const m of [this.focusMat, this.blurMat]) {
      m.uniforms.uNear.value = camera.near
      m.uniforms.uFar.value = camera.far
    }

    // Foco: novo = mistura(anterior, centro da tela)
    const [prev, next] = this.focus
    this.focusMat.uniforms.tPrev.value = prev.texture
    this.focusMat.uniforms.uBlend.value = 1 - Math.exp(-dt * this.focusSpeed)
    this.quad.material = this.focusMat
    renderer.setRenderTarget(next)
    renderer.render(this.scene, this.camera)
    this.focus = [next, prev]

    this.blurMat.uniforms.tFocus.value = next.texture
    this.quad.material = this.blurMat
    renderer.setRenderTarget(out)
    renderer.render(this.scene, this.camera)
    return out ? out.texture : this.target.texture
  }

  dispose() {
    this.target.depthTexture?.dispose()
    this.target.dispose()
    this.focus.forEach((t) => t.dispose())
    this.focusMat.dispose()
    this.blurMat.dispose()
    this.quad.geometry.dispose()
  }
}
