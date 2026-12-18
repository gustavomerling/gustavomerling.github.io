// Transparência pontilhada (dither): pixels somem num padrão Bayer 4x4 conforme o "fade" (1 = opaco).
// Não precisa ordenar transparência e combina com o visual de pixel art. A sombra não muda
// (o shadow map usa o material de profundidade padrão).
import * as THREE from 'three';

const BAYER = /* glsl */ `
varying float vFade;
float fadeBayer2(vec2 a) { a = floor(a); return fract(dot(a, vec2(0.5, a.y * 0.75))); }
float fadeBayer4(vec2 a) { return fadeBayer2(0.5 * a) * 0.25 + fadeBayer2(a); }
`;

/**
 * Material Lambert com fade por instância (atributo `aFade` no InstancedMesh).
 * Use `addFadeAttribute` no mesh para criar o atributo (começa em 1).
 */
export function fadeInstancedMaterial(params: THREE.MeshLambertMaterialParameters): THREE.MeshLambertMaterial {
  const mat = new THREE.MeshLambertMaterial(params);
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace('void main() {', 'attribute float aFade;\nvarying float vFade;\nvoid main() {')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvFade = aFade;');
    shader.fragmentShader = shader.fragmentShader
      .replace('void main() {', `${BAYER}\nvoid main() {`)
      .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vFade < 0.999 && fadeBayer4(gl_FragCoord.xy) >= vFade) discard;');
  };
  mat.customProgramCacheKey = () => 'fade-instanced';
  return mat;
}

/** Material Lambert com um fade só para o mesh inteiro (`mat.userData.fade.value`). */
export function fadeMeshMaterial(params: THREE.MeshLambertMaterialParameters): THREE.MeshLambertMaterial {
  const mat = new THREE.MeshLambertMaterial(params);
  const fade = { value: 1 };
  mat.userData.fade = fade;
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uFade = fade;
    shader.vertexShader = shader.vertexShader
      .replace('void main() {', 'uniform float uFade;\nvarying float vFade;\nvoid main() {')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvFade = uFade;');
    shader.fragmentShader = shader.fragmentShader
      .replace('void main() {', `${BAYER}\nvoid main() {`)
      .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif (vFade < 0.999 && fadeBayer4(gl_FragCoord.xy) >= vFade) discard;');
  };
  mat.customProgramCacheKey = () => 'fade-mesh';
  return mat;
}

/** Cria o atributo de fade (1 em todas as instâncias) num InstancedMesh. */
export function addFadeAttribute(mesh: THREE.InstancedMesh, count: number): THREE.InstancedBufferAttribute {
  const attr = new THREE.InstancedBufferAttribute(new Float32Array(count).fill(1), 1);
  attr.setUsage(THREE.DynamicDrawUsage);
  mesh.geometry.setAttribute('aFade', attr);
  return attr;
}
