import type { BlockWorld, CornerHeights } from './BlockWorld'

export interface TerrainOptions {
  /** Células cobertas: x em [x0, x1), z em [z0, z1). */
  x0: number
  x1: number
  z0: number
  z1: number
  /** y do bloco mais baixo de cada coluna (o chão fica em base + 1 no mínimo). */
  base: number
  /** Altura (mundo) da superfície num ponto da grade (cantos das células). */
  height: (x: number, z: number) => number
  /** Textura do bloco do topo (fixa ou escolhida por posição) e dos de baixo. */
  surface: string | ((x: number, z: number) => string)
  under: string
  /** Degrau das alturas (fração de bloco). Padrão ¼. */
  step?: number
}

/**
 * Gera terreno com BLOCOS DE CANTOS: cada coluna é uma pilha de cubos com um
 * bloco de topo inclinado. As alturas são amostradas nos cantos da grade
 * (compartilhados pelas 4 células em volta), então o terreno é contínuo.
 *
 * Restrição para fechar sem frestas: os 4 cantos de uma célula precisam
 * caber num mesmo nível de bloco (entre L e L+1). Encostas mais íngremes que
 * isso (> 45°) são rebaixadas até caber — o terreno fica com no máximo um
 * bloco de subida por célula.
 */
export function buildTerrain(world: BlockWorld, o: TerrainOptions) {
  const step = o.step ?? 0.25
  const W = o.x1 - o.x0
  const D = o.z1 - o.z0
  const CW = W + 1
  const floor = o.base + 1
  // Alturas nos cantos, quantizadas
  const H = new Float64Array(CW * (D + 1))
  const at = (i: number, k: number) => i + k * CW
  for (let k = 0; k <= D; k++)
    for (let i = 0; i <= W; i++) H[at(i, k)] = Math.max(floor, Math.round(o.height(o.x0 + i, o.z0 + k) / step) * step)

  const level = (i: number, k: number) =>
    Math.floor(Math.min(H[at(i, k)], H[at(i + 1, k)], H[at(i + 1, k + 1)], H[at(i, k + 1)]) + 1e-9)

  // Rebaixa cantos até cada célula caber num nível (só abaixa: converge)
  for (let iter = 0; iter < 64; iter++) {
    let changed = false
    for (let k = 0; k < D; k++)
      for (let i = 0; i < W; i++) {
        const cap = level(i, k) + 1
        for (const [di, dk] of [[0, 0], [1, 0], [1, 1], [0, 1]]) {
          const j = at(i + di, k + dk)
          if (H[j] > cap + 1e-9) {
            H[j] = cap
            changed = true
          }
        }
      }
    if (!changed) break
  }

  for (let k = 0; k < D; k++)
    for (let i = 0; i < W; i++) {
      const x = o.x0 + i
      const z = o.z0 + k
      const c = [H[at(i, k)], H[at(i + 1, k)], H[at(i + 1, k + 1)], H[at(i, k + 1)]]
      const L = level(i, k)
      // Tudo no mesmo inteiro: topo plano, o último cubo é o de baixo
      const flat = c.every((h) => Math.abs(h - L) < 1e-9)
      const topY = flat ? L - 1 : L
      const surf = typeof o.surface === 'string' ? o.surface : o.surface(x, z)
      for (let y = o.base; y <= topY; y++) world.set(x, y, z, y === topY ? surf : o.under, true)
      // Colunas mais baixas que antes: tira o que sobrou em cima
      for (let y = topY + 1; y <= topY + 8; y++) world.set(x, y, z, null, true)
      if (!flat) world.setShape(x, L, z, c.map((h) => h - L) as unknown as CornerHeights, true)
    }
  world.onChange?.()
}
