import * as THREE from 'three'

/**
 * Oclusão de ambiente por vértice (estilo Minecraft): cantos e encontros de
 * blocos ficam mais escuros. O valor vem pronto na malha, no atributo
 * `occlusion` (0 = livre, ~0.6 = canto fechado), calculado uma vez quando o
 * chunk é montado — custo zero por frame.
 *
 * Malhas sem o atributo recebem 0 (valor padrão do WebGL para atributo
 * desligado), então o mesmo material serve para móveis e prévias sem mudar nada.
 */

/** Escurecimento por número de vizinhos que fecham o canto (0..3). */
export const OCCLUSION_LEVELS = [0, 0.3, 0.5, 0.65]

/** Quanto a oclusão também afeta a luz DIRETA (tochas, lareira). 0 = só ambiente. */
const DIRECT_AMOUNT = 0.75

export function patchVertexOcclusion(material: THREE.Material) {
  const prev = material.onBeforeCompile
  material.onBeforeCompile = (shader, renderer) => {
    prev?.call(material, shader, renderer)
    shader.vertexShader = shader.vertexShader
      .replace('void main() {', 'attribute float occlusion;\nvarying float vOcclusion;\nvoid main() {')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvOcclusion = occlusion;')
    shader.fragmentShader = shader.fragmentShader
      .replace('void main() {', 'varying float vOcclusion;\nvoid main() {')
      .replace(
        '#include <aomap_fragment>',
        `#include <aomap_fragment>
        {
          float vAO = 1.0 - vOcclusion;
          reflectedLight.indirectDiffuse *= vAO;
          reflectedLight.directDiffuse *= mix(1.0, vAO, ${DIRECT_AMOUNT.toFixed(2)});
        }`,
      )
  }
  material.userData.vertexOcclusion = true
  material.customProgramCacheKey = () => 'vertex-occlusion'
  material.needsUpdate = true
}
