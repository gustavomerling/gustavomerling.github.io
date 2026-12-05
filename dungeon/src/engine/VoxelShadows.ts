import * as THREE from 'three'
import { boxCenter, type ShadowBox } from './shadowBoxes'

/**
 * Sombras exatas para um mundo de blocos, sem shadow maps.
 *
 * A ocupação do mundo (sólido / vazio) vive numa textura 3D de 1 byte por
 * célula. No fragment shader, para cada PointLight, um raio percorre a grade
 * célula a célula (DDA de Amanatides & Woo) do pixel até a luz; se cruzar um
 * bloco sólido, a luz não chega ali.
 *
 * Vantagens sobre shadow maps neste jogo: sem "acne", sem sombra descolada
 * (peter-panning), sem costuras entre faces do cubo, nenhum render extra por
 * luz, e luzes nunca atravessam paredes. Desvantagem: só blocos fazem sombra
 * (sprites não), o que combina com o estilo.
 */

const TARGET = 'getPointLightInfo( pointLight, geometryPosition, directLight );'
const DIR_TARGET = 'getDirectionalLightInfo( directionalLight, directLight );'

/** Máximo de caixas de sombra (peças de móveis) enviadas ao shader; as mais próximas da câmera. */
export const MAX_BOXES = 192
/** Distância da câmera (m) até onde peças de móveis/objetos fazem sombra. */
export const BOX_FAR = 22
/** Distância da câmera (m) até onde blocos fazem sombra (depois disso a névoa já cobre). */
export const VOXEL_FAR = 48

const GLSL = /* glsl */ `
uniform highp sampler3D uVoxels;
uniform vec3 uVoxelOrigin;
uniform vec3 uVoxelSize;
uniform mat4 uCameraWorld;
// LOD de sombra: além destas distâncias da câmera, sem sombra de caixas / de voxel
uniform float uBoxFar;
uniform float uVoxelFar;

// Alturas dos 4 cantos do topo da célula (r,g,b,a = (x0,z0),(x1,z0),(x1,z1),(x0,z1)).
// Cubo cheio = 1,1,1,1; vazio = 0,0,0,0; terreno = alturas no meio.
vec4 voxelCell(ivec3 c) {
  ivec3 p = c - ivec3(uVoxelOrigin);
  if (any(lessThan(p, ivec3(0))) || any(greaterThanEqual(p, ivec3(uVoxelSize)))) return vec4(0.0);
  return texelFetch(uVoxels, p, 0);
}

// 1.0 = luz visível, 0.0 = bloqueada por um bloco
float voxelVisibility(vec3 from, vec3 to) {
  vec3 d = to - from;
  float len = length(d);
  if (len < 1e-4) return 1.0;
  vec3 dir = d / len;
  dir += vec3(1e-6) * vec3(equal(dir, vec3(0.0)));
  ivec3 cell = ivec3(floor(from));
  ivec3 target = ivec3(floor(to));
  ivec3 stp = ivec3(sign(dir));
  vec3 tDelta = abs(1.0 / dir);
  vec3 tMax = (vec3(cell) + max(vec3(stp), 0.0) - from) / dir;
  for (int i = 0; i < 64; i++) {
    if (cell == target) return 1.0;
    float t;
    if (tMax.x < tMax.y && tMax.x < tMax.z) { t = tMax.x; cell.x += stp.x; tMax.x += tDelta.x; }
    else if (tMax.y < tMax.z)               { t = tMax.y; cell.y += stp.y; tMax.y += tDelta.y; }
    else                                    { t = tMax.z; cell.z += stp.z; tMax.z += tDelta.z; }
    if (t > len) return 1.0;
    vec4 h = voxelCell(cell);
    if (max(max(h.r, h.g), max(h.b, h.a)) < 0.002) continue;
    if (min(min(h.r, h.g), min(h.b, h.a)) > 0.998) return 0.0;
    // Topo inclinado: o raio passa por baixo da superfície na entrada, no meio ou na saída?
    float tOut = min(min(tMax.x, tMax.y), tMax.z);
    for (int k = 0; k < 3; k++) {
      float s = min(mix(t, tOut, float(k) * 0.5), len);
      vec3 q = clamp(from + dir * s - vec3(cell), 0.0, 1.0);
      if (q.y < mix(mix(h.r, h.g, q.x), mix(h.a, h.b, q.x), q.z)) return 0.0;
    }
  }
  return 1.0;
}

// Caixas de sombra (peças de móveis e objetos), giradas em Y. xyz = canto no
// referencial da caixa; w = cos(yaw) em uBoxMin e sin(yaw) em uBoxMax.
uniform vec4 uBoxMin[${MAX_BOXES}];
uniform vec4 uBoxMax[${MAX_BOXES}];
uniform int uBoxCount;

// 1.0 = nenhuma caixa entre os pontos; 0.0 = alguma caixa no caminho (teste de slabs).
// Caixa que CONTÉM o ponto de partida é ignorada (tn < 0): é a própria peça
// (o bojo de um jarro fica dentro da caixa dele) — sem isso tudo que não é
// caixa reta se sombrearia inteiro.
float boxVisibility(vec3 from, vec3 to) {
  vec3 dw = to - from;
  for (int i = 0; i < ${MAX_BOXES}; i++) {
    if (i >= uBoxCount) break;
    vec4 bmin = uBoxMin[i];
    vec4 bmax = uBoxMax[i];
    float c = bmin.w;
    float s = bmax.w;
    // Leva o raio para o referencial da caixa (gira -yaw em Y)
    vec3 f = vec3(c * from.x - s * from.z, from.y, s * from.x + c * from.z);
    vec3 d = vec3(c * dw.x - s * dw.z, dw.y, s * dw.x + c * dw.z);
    d += vec3(1e-6) * vec3(equal(d, vec3(0.0)));
    vec3 inv = 1.0 / d;
    vec3 t0 = (bmin.xyz - f) * inv;
    vec3 t1 = (bmax.xyz - f) * inv;
    vec3 tmin = min(t0, t1);
    vec3 tmax = max(t0, t1);
    float tn = max(max(tmin.x, tmin.y), tmin.z);
    float tf = min(min(tmax.x, tmax.y), tmax.z);
    if (tn < tf && tn > 0.0 && tn < 1.0) return 0.0;
  }
  return 1.0;
}
`

/** De onde refazer a ocupação ao mover o volume (ex.: BlockWorld). */
export interface OccupancySource {
  forEachSolidIn(
    x0: number, y0: number, z0: number, x1: number, y1: number, z1: number,
    cb: (x: number, y: number, z: number, shape: readonly [number, number, number, number] | null) => void,
  ): void
}

export class VoxelShadowField {
  readonly origin: THREE.Vector3Tuple
  readonly size: THREE.Vector3Tuple
  private data: Uint8Array
  private texture: THREE.Data3DTexture
  private uniforms: Record<string, THREE.IUniform>

  /**
   * @param camera câmera usada para converter espaço de visão → mundo no shader
   * @param origin célula mínima coberta; @param size células cobertas por eixo
   */
  constructor(camera: THREE.Camera, origin: THREE.Vector3Tuple = [-64, -16, -64], size: THREE.Vector3Tuple = [128, 64, 128]) {
    this.origin = origin
    this.size = size
    // 4 bytes por célula: altura de cada canto do topo (cubo = 255 nos quatro)
    this.data = new Uint8Array(size[0] * size[1] * size[2] * 4)
    const tex = new THREE.Data3DTexture(this.data, size[0], size[1], size[2])
    tex.format = THREE.RGBAFormat
    tex.type = THREE.UnsignedByteType
    tex.minFilter = tex.magFilter = THREE.NearestFilter
    tex.unpackAlignment = 1
    tex.needsUpdate = true
    this.texture = tex
    this.uniforms = {
      uVoxels: { value: tex },
      uVoxelOrigin: { value: new THREE.Vector3(...origin) },
      uVoxelSize: { value: new THREE.Vector3(...size) },
      // matrixWorld da câmera = inversa da view matrix; o three atualiza o objeto in-place
      uCameraWorld: { value: camera.matrixWorld },
      uBoxMin: { value: Array.from({ length: MAX_BOXES }, () => new THREE.Vector4()) },
      uBoxMax: { value: Array.from({ length: MAX_BOXES }, () => new THREE.Vector4()) },
      uBoxCount: { value: 0 },
      uBoxFar: { value: BOX_FAR },
      uVoxelFar: { value: VOXEL_FAR },
    }
  }

  /**
   * Caixas que fazem sombra com formato exato (peças de móveis). Se houver
   * mais que MAX_BOXES, ficam as mais próximas de `near`.
   * @param directional quando verdadeiro (sol/lua), mantém TODAS as caixas
   *   dentro do alcance — não depende de PointLight acesa por perto.
   */
  setBoxes(
    boxes: ShadowBox[],
    near: THREE.Vector3,
    lights?: readonly { position: THREE.Vector3; distance: number }[],
    directional = false,
  ) {
    // Só interessam caixas perto da câmera (LOD) e ao alcance de alguma luz acesa:
    // o shader testa todas as caixas enviadas para cada luz em cada pixel.
    const c = new THREE.Vector3()
    const far2 = (BOX_FAR + 2) ** 2
    let list = boxes
      .map((b) => ({
        b,
        d: boxCenter(b, c).distanceToSquared(near),
        lit: directional || !lights || lights.some((l) => c.distanceToSquared(l.position) < (l.distance + 1.5) ** 2),
      }))
      .filter((x) => x.d < far2 && x.lit)
    if (list.length > MAX_BOXES) list = list.sort((a, z) => a.d - z.d).slice(0, MAX_BOXES)
    this.boxesSent = list.length
    this.setBoxList(list.map((x) => x.b))
  }

  /** Quantas caixas foram ao shader no último setBoxes (diagnóstico). */
  boxesSent = 0

  private setBoxList(list: ShadowBox[]) {
    const mins = this.uniforms.uBoxMin.value as THREE.Vector4[]
    const maxs = this.uniforms.uBoxMax.value as THREE.Vector4[]
    list.forEach((b, i) => {
      mins[i].set(b.min.x, b.min.y, b.min.z, Math.cos(b.yaw))
      maxs[i].set(b.max.x, b.max.y, b.max.z, Math.sin(b.yaw))
    })
    this.uniforms.uBoxCount.value = list.length
  }

  private indexOf(x: number, y: number, z: number) {
    const px = x - this.origin[0]
    const py = y - this.origin[1]
    const pz = z - this.origin[2]
    if (px < 0 || py < 0 || pz < 0 || px >= this.size[0] || py >= this.size[1] || pz >= this.size[2]) return -1
    return (px + py * this.size[0] + pz * this.size[0] * this.size[1]) * 4
  }

  setSolid(x: number, y: number, z: number, solid: boolean) {
    const i = this.indexOf(x, y, z)
    if (i < 0) return
    this.data.fill(solid ? 255 : 0, i, i + 4)
    this.texture.needsUpdate = true
  }

  /** Topo inclinado de uma célula sólida (terreno); null = cubo cheio. */
  setShape(x: number, y: number, z: number, corners: readonly [number, number, number, number] | null) {
    const i = this.indexOf(x, y, z)
    if (i < 0) return
    for (let k = 0; k < 4; k++) this.data[i + k] = corners ? Math.round(Math.max(0, Math.min(1, corners[k])) * 255) : 255
    this.texture.needsUpdate = true
  }

  clearAll() {
    this.data.fill(0)
    this.texture.needsUpdate = true
  }

  /**
   * Move o volume para `origin` (de preferência múltiplo de 16). O que já
   * estava nas duas caixas é deslocado; o resto é zerado e, com `source`,
   * preenchido de novo a partir do mundo (só a parte nova).
   */
  moveTo(origin: THREE.Vector3Tuple, source?: OccupancySource) {
    const [ox, oy, oz] = this.origin
    const [dx, dy, dz] = [origin[0] - ox, origin[1] - oy, origin[2] - oz]
    if (!dx && !dy && !dz) return
    const [sx, sy, sz] = this.size
    const old = this.data.slice()
    this.data.fill(0)
    // Linha a linha (x contíguo): copia a sobreposição
    const xa = Math.max(0, -dx)
    const xb = Math.min(sx, sx - dx)
    if (source && xb > xa)
      for (let z = 0; z < sz; z++) {
        const zo = z + dz
        if (zo < 0 || zo >= sz) continue
        for (let y = 0; y < sy; y++) {
          const yo = y + dy
          if (yo < 0 || yo >= sy) continue
          const src = (xa + dx + yo * sx + zo * sx * sy) * 4
          this.data.set(old.subarray(src, src + (xb - xa) * 4), (xa + y * sx + z * sx * sy) * 4)
        }
      }
    this.origin[0] = origin[0]
    this.origin[1] = origin[1]
    this.origin[2] = origin[2]
    ;(this.uniforms.uVoxelOrigin.value as THREE.Vector3).set(...origin)
    if (source) {
      // Partes novas: a caixa nova menos a antiga, em até 3 fatias
      const n0 = origin
      const n1: THREE.Vector3Tuple = [n0[0] + sx, n0[1] + sy, n0[2] + sz]
      const o0: THREE.Vector3Tuple = [ox, oy, oz]
      const o1: THREE.Vector3Tuple = [ox + sx, oy + sy, oz + sz]
      const fill = (a: THREE.Vector3Tuple, b: THREE.Vector3Tuple) => {
        if (a[0] >= b[0] || a[1] >= b[1] || a[2] >= b[2]) return
        source.forEachSolidIn(a[0], a[1], a[2], b[0], b[1], b[2], (x, y, z, shape) => {
          this.setSolid(x, y, z, true)
          if (shape) this.setShape(x, y, z, shape)
        })
      }
      const lo: THREE.Vector3Tuple = [...n0]
      const hi: THREE.Vector3Tuple = [...n1]
      for (let ax = 0; ax < 3; ax++) {
        // Fatia antes e depois da sobreposição neste eixo; depois estreita o eixo
        const a0 = Math.max(lo[ax], o0[ax])
        const a1 = Math.min(hi[ax], o1[ax])
        if (a0 >= a1) {
          fill(lo, hi)
          break
        }
        const sliceLo = [...lo] as THREE.Vector3Tuple
        const sliceHi = [...hi] as THREE.Vector3Tuple
        sliceHi[ax] = a0
        fill(lo, sliceHi)
        sliceLo[ax] = a1
        fill(sliceLo, hi)
        lo[ax] = a0
        hi[ax] = a1
      }
    }
    this.texture.needsUpdate = true
  }

  /**
   * Segue um ponto (o jogador): recentra em passos de `step` quando ele se
   * afasta mais que `slack` do centro (histerese). Retorna se moveu.
   */
  follow(x: number, y: number, z: number, source: OccupancySource, step = 16, slack = 16): boolean {
    const c = [this.origin[0] + this.size[0] / 2, this.origin[1] + this.size[1] / 2, this.origin[2] + this.size[2] / 2]
    const p = [x, y, z]
    if (p.every((v, i) => Math.abs(v - c[i]) <= slack)) return false
    const o = p.map((v, i) => Math.round((v - this.size[i] / 2) / step) * step) as THREE.Vector3Tuple
    this.moveTo(o, source)
    return true
  }

  /**
   * Injeta o teste de visibilidade no loop de PointLights de um material Lambert/Phong/Standard.
   * @param offset quanto o raio sai da superfície antes de começar. Blocos usam 0.01;
   *   objetos que ficam DENTRO de uma célula marcada como sólida (ex.: porta fechada)
   *   usam ~0.55 para que o raio comece já na célula vizinha.
   */
  patch(material: THREE.Material, offset = 0.01) {
    const prev = material.onBeforeCompile
    material.onBeforeCompile = (shader, renderer) => {
      prev?.call(material, shader, renderer)
      Object.assign(shader.uniforms, this.uniforms)
      shader.fragmentShader = shader.fragmentShader
        .replace('void main() {', `${GLSL}\nvoid main() {`)
        .replace(
          '#include <lights_fragment_begin>',
          THREE.ShaderChunk.lights_fragment_begin
            .replace(
              TARGET,
              `${TARGET}
            // Só gasta raio de sombra se a luz chega aqui (alcance, intensidade 0 = luz livre do pool)
            // e se o ponto está perto o bastante da câmera para a sombra importar (LOD).
            // (sem declarar variáveis aqui fora: o loop de luzes é desenrolado no mesmo escopo)
            if (max(max(directLight.color.r, directLight.color.g), directLight.color.b) > 0.002 && length(geometryPosition) < uVoxelFar) {
              vec3 wPos = (uCameraWorld * vec4(geometryPosition, 1.0)).xyz;
              // Normal da face SEM o normal map: o recuo precisa sair da superfície real
              vec3 wNor = normalize((uCameraWorld * vec4(nonPerturbedNormal, 0.0)).xyz);
              vec3 wLight = (uCameraWorld * vec4(pointLight.position, 1.0)).xyz;
              float vis = voxelVisibility(wPos + wNor * ${offset.toFixed(3)}, wLight);
              // Peças pequenas (caixas) só fazem sombra de perto
              if (vis > 0.0 && length(geometryPosition) < uBoxFar) vis *= boxVisibility(wPos + wNor * 0.01, wLight);
              directLight.color *= vis;
            }`,
            )
            .replace(
              DIR_TARGET,
              `${DIR_TARGET}
            // Sol/lua: a mesma sombra de voxel, agora ao longo da DIREÇÃO da luz
            if (max(max(directLight.color.r, directLight.color.g), directLight.color.b) > 0.002 && length(geometryPosition) < uVoxelFar) {
              vec3 wPos = (uCameraWorld * vec4(geometryPosition, 1.0)).xyz;
              vec3 wNor = normalize((uCameraWorld * vec4(nonPerturbedNormal, 0.0)).xyz);
              // Luz direcional: directLight.direction chega em VIEW space no
              // shader (o three já aplicou a view matrix). Converte para world
              // antes de lançar o raio, senão a sombra gira junto com a câmera.
              vec3 wDir = normalize((uCameraWorld * vec4(directLight.direction, 0.0)).xyz);
              vec3 wLight = wPos + wDir * 200.0;
              float vis = voxelVisibility(wPos + wNor * ${offset.toFixed(3)}, wLight);
              if (vis > 0.0 && length(geometryPosition) < uBoxFar) vis *= boxVisibility(wPos + wNor * 0.01, wLight);
              directLight.color *= vis;
            }`,
            ),
        )
    }
    const vo = material.userData.vertexOcclusion ? '-vo' : ''
    material.customProgramCacheKey = () => `voxel-shadows-${offset}${vo}`
    material.needsUpdate = true
  }

  dispose() {
    this.texture.dispose()
  }
}
