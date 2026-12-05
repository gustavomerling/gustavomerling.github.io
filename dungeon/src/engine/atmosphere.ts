import * as THREE from 'three'

let fogCap: number | null = null

/**
 * Limita a força TOTAL da névoa: mesmo no fim do alcance, a cena aparece
 * `1 - max` por trás da névoa (morros ao longe ficam escuros, não somem).
 * Mexe no chunk global do three: chame antes do primeiro render.
 */
export function setFogMax(max: number) {
  if (fogCap === max) return
  const chunk = THREE.ShaderChunk.fog_fragment
  const search = fogCap === null ? 'fogFactor );' : `fogFactor * ${fogCap.toFixed(3)} );`
  THREE.ShaderChunk.fog_fragment = chunk.replace(search, `fogFactor * ${max.toFixed(3)} );`)
  fogCap = max
}

const gauss = (x: number, c: number, w: number) => Math.exp(-((x - c) * (x - c)) / (w * w))

/**
 * Densidade da névoa pela hora (multiplicador: 1 = padrão). `time` 0..1 como
 * no Sky (0.25 = nascer do sol). Neblina da manhã logo depois do nascer,
 * mais leve ao meio-dia, um pouco mais densa de madrugada.
 */
export function mistAt(time: number) {
  const morning = gauss(time, 0.27, 0.05) * 1.6
  const noon = gauss(time, 0.55, 0.12) * 0.25
  const night = (gauss(time, 0, 0.12) + gauss(time, 1, 0.12)) * 0.25
  return 1 + morning + night - noon
}

/**
 * Aplica uma densidade (multiplicador) à névoa linear: aproxima o início e
 * encurta o fim a partir do alcance base.
 */
export function applyFogDensity(fog: THREE.Fog, baseNear: number, baseFar: number, density: number) {
  const d = Math.max(0.5, density)
  fog.near = baseNear / d
  fog.far = Math.max(fog.near + 4, baseFar / Math.pow(d, 0.75))
}

/** Névoa padrão dos níveis abertos: começa longe, cresce devagar e nunca cobre tudo. */
export function createFog(color: THREE.ColorRepresentation, near = 12, far = 70, max = 0.72) {
  setFogMax(max)
  return new THREE.Fog(color, near, far)
}
