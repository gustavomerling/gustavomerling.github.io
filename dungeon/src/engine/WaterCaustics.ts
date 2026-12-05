import * as THREE from 'three'
import { SKY_STATE } from './Sky'
import type { WaterArea } from './Water'

/** Pixelado igual à água: células de 1/12 m. */
const CELLS = 12
/** Abaixo desta profundidade (m) nem calcula. */
const MAX_DEPTH = 4

const GLSL = /* glsl */ `
uniform float uCausticTime;
uniform float uCausticLevel;
uniform vec4 uCausticArea; // x0, z0, x1, z1
uniform float uCausticStrength;
varying vec3 vCausticWorld;

// Malha de linhas claras que se torce devagar (luz focada pelas ondas)
float causticPattern(vec2 p, float t) {
  vec2 q = p * 1.3;
  q += 0.55 * vec2(sin(q.y * 1.7 + t * 1.1), sin(q.x * 1.9 - t * 0.9));
  q += 0.35 * vec2(sin(q.y * 2.9 - t * 1.3), sin(q.x * 2.3 + t * 1.2));
  float a = 1.0 - abs(sin(q.x * 2.1) * sin(q.y * 2.1));
  vec2 r = p * 0.9 + vec2(t * 0.17, -t * 0.13);
  r += 0.5 * vec2(sin(r.y * 2.3 + t * 0.8), sin(r.x * 2.1 - t * 0.7));
  float b = 1.0 - abs(sin(r.x * 2.4) * sin(r.y * 2.4));
  return pow(a, 7.0) * 0.7 + pow(a * b, 5.0) * 0.8;
}
`

/**
 * Cáusticas: a rede de luz que as ondas projetam no fundo. Um patch nos
 * materiais dos blocos (onBeforeCompile, ENCADEADO depois das sombras de voxel)
 * soma o padrão animado só no que está abaixo do nível da água e dentro da
 * área, sumindo com a profundidade; mais forte de dia.
 */
export class WaterCaustics {
  readonly uniforms: Record<string, THREE.IUniform>

  constructor(area: WaterArea, level: number) {
    this.uniforms = {
      uCausticTime: { value: 0 },
      uCausticLevel: { value: level },
      uCausticArea: { value: new THREE.Vector4(area.x0, area.z0, area.x1, area.z1) },
      uCausticStrength: { value: 0 },
    }
  }

  /** Encadeia o patch das cáusticas DEPOIS dos patches já aplicados ao material. */
  patch(material: THREE.Material) {
    const prev = material.onBeforeCompile
    const prevKey = material.customProgramCacheKey
    material.onBeforeCompile = (shader, renderer) => {
      prev?.call(material, shader, renderer)
      Object.assign(shader.uniforms, this.uniforms)
      shader.vertexShader = shader.vertexShader.replace('void main() {', 'varying vec3 vCausticWorld;\nvoid main() {').replace(
        '#include <project_vertex>',
        `#include <project_vertex>
        {
          vec4 cWorld = vec4(transformed, 1.0);
          #ifdef USE_BATCHING
            cWorld = batchingMatrix * cWorld;
          #endif
          #ifdef USE_INSTANCING
            cWorld = instanceMatrix * cWorld;
          #endif
          vCausticWorld = (modelMatrix * cWorld).xyz;
        }`,
      )
      shader.fragmentShader = shader.fragmentShader.replace('void main() {', `${GLSL}\nvoid main() {`).replace(
        '#include <opaque_fragment>',
        `{
          float cDepth = uCausticLevel - vCausticWorld.y;
          vec2 cxz = vCausticWorld.xz;
          if (uCausticStrength > 0.001 && cDepth > 0.0 && cDepth < ${MAX_DEPTH.toFixed(1)}
              && cxz.x >= uCausticArea.x && cxz.x < uCausticArea.z && cxz.y >= uCausticArea.y && cxz.y < uCausticArea.w) {
            // Face virada para cima pega mais (paredes do barranco, menos)
            // (sem normalize de vetor nulo: daria NaN, e o bloom espalha NaN em manchas pretas)
            vec3 cN = cross(dFdx(vCausticWorld), dFdy(vCausticWorld));
            float cLen = length(cN);
            float cUp = cLen > 1e-10 ? mix(0.35, 1.0, abs(cN.y) / cLen) : 1.0;
            vec2 cp = floor(cxz * ${CELLS.toFixed(1)}) / ${CELLS.toFixed(1)};
            float c = causticPattern(cp, uCausticTime);
            // Nasce logo abaixo da linha d'água e some no fundo
            float cFade = smoothstep(0.0, 0.08, cDepth) * exp(-cDepth * 0.9);
            outgoingLight += diffuseColor.rgb * vec3(0.85, 1.0, 0.95) * (c * cFade * cUp * uCausticStrength);
          }
        }
        #include <opaque_fragment>`,
      )
    }
    material.customProgramCacheKey = () => `${prevKey.call(material)}|caustics`
    material.needsUpdate = true
  }

  /** Avança a animação e ajusta a força pela luz do dia (noite: quase nada). */
  update(time: number) {
    this.uniforms.uCausticTime.value = time
    this.uniforms.uCausticStrength.value = 0.03 + 0.6 * SKY_STATE.day
  }
}
