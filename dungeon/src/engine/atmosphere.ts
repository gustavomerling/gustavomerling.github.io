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

/** Névoa padrão dos níveis abertos: começa longe, cresce devagar e nunca cobre tudo. */
export function createFog(color: THREE.ColorRepresentation, near = 12, far = 70, max = 0.72) {
  setFogMax(max)
  return new THREE.Fog(color, near, far)
}
