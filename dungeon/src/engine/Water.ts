import * as THREE from 'three'
import { Reflector } from 'three/examples/jsm/objects/Reflector.js'

const RIPPLES = 10

/**
 * Camada de água: um plano horizontal no nível da água sobre a área toda; o
 * terreno mais alto que ela simplesmente a cobre (o "desnível" desenha o lago e
 * o rio). Reflexo planar (o mundo redesenhado espelhado numa textura pequena),
 * distorcido por ondinhas. Onde é rio (curva `riverZ`) a água corre com
 * risquinhos claros; no resto (lago) fica quase parada. `ripple()` cria ondas
 * circulares (passos do jogador).
 */
export class Water {
  readonly mesh: Reflector
  private ripples: THREE.Vector4[] = Array.from({ length: RIPPLES }, () => new THREE.Vector4(0, 0, -99, 0))
  private next = 0
  private uniforms: Record<string, THREE.IUniform>

  constructor(area: { x0: number; x1: number; z0: number; z1: number }, level: number, river: { base: number; amp: number; freq: number }) {
    const w = area.x1 - area.x0
    const d = area.z1 - area.z0
    const geo = new THREE.PlaneGeometry(w, d)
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
          river: { value: new THREE.Vector3(river.base, river.amp, river.freq) },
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
    this.uniforms = mat.uniforms
  }

  update(time: number) {
    this.uniforms.time.value = time
  }

  /** Onda circular a partir de (x, z), começando agora. */
  ripple(x: number, z: number, time: number, strength = 1) {
    this.ripples[this.next].set(x, z, time, strength)
    this.next = (this.next + 1) % RIPPLES
  }

  dispose() {
    this.mesh.dispose()
  }
}

const VERT = /* glsl */ `
uniform mat4 textureMatrix;
varying vec4 vUv;
varying vec3 vWorld;
void main() {
  vUv = textureMatrix * vec4(position, 1.0);
  vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`

const FRAG = /* glsl */ `
uniform sampler2D tDiffuse;
uniform float time;
uniform vec4 ripples[${RIPPLES}];
uniform vec3 river; // centro z = base + amp * sin(x * freq)
varying vec4 vUv;
varying vec3 vWorld;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

void main() {
  // Pixelado como o resto do jogo: amostra em células de 1/8 m
  vec2 p = floor(vWorld.xz * 8.0) / 8.0;
  float rv = 1.0 - smoothstep(1.2, 1.9, abs(p.y - (river.x + river.y * sin(p.x * river.z))));

  // Ondas dos passos: anéis que abrem e somem
  float ring = 0.0;
  vec2 push = vec2(0.0);
  for (int i = 0; i < ${RIPPLES}; i++) {
    vec4 r = ripples[i];
    float age = time - r.z;
    if (age < 0.0 || age > 2.5) continue;
    vec2 dv = p - r.xy;
    float d = length(dv);
    float w = exp(-pow((d - age * 1.1) * 6.0, 2.0)) * exp(-age * 1.6) * r.w;
    ring += w;
    push += dv / max(d, 0.001) * w;
  }

  // Ondinhas: lago quase parado, rio mais agitado e correndo em +x
  float flow = time * mix(0.25, 1.6, rv);
  vec2 wave = vec2(sin(p.x * 2.7 - flow * 2.0 + p.y * 1.9), cos(p.y * 3.1 + flow * 1.3 + p.x * 0.7));
  wave *= mix(0.002, 0.007, rv);

  vec4 uv = vUv;
  uv.xy += (wave + push * 0.025) * uv.w;
  vec3 refl = texture2DProj(tDiffuse, uv).rgb;

  // Sem iluminação própria: a base é bem escura (senão a água "acende" à noite);
  // o que dá vida é o reflexo (tochas, céu) e os detalhes por cima
  vec3 deep = mix(vec3(0.008, 0.018, 0.024), vec3(0.01, 0.024, 0.034), rv);
  vec3 col = deep + refl * 0.75;

  // Correnteza: risquinhos claros que descem o rio
  vec2 q = vec2((vWorld.x - time * 1.4) * 1.6, vWorld.z * 6.0);
  vec2 cell = floor(q);
  vec2 f = fract(q);
  float streak = step(0.88, hash(cell)) * step(0.15, f.x) * step(f.x, 0.85) * step(0.35, f.y) * step(f.y, 0.65);
  col += vec3(0.07, 0.09, 0.1) * streak * rv;
  // Lago: brilho fraco e lento
  col += vec3(0.012, 0.016, 0.018) * step(0.97, hash(floor(vec2(p.x * 1.5 + sin(time * 0.3 + p.y), p.y * 3.0)))) * (1.0 - rv);
  col += vec3(0.06, 0.075, 0.08) * clamp(ring, 0.0, 1.0);

  gl_FragColor = vec4(col, 0.92);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`
