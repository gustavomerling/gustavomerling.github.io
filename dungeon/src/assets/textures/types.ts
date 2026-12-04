import type { Rng } from './rng'

export type TextureCategory = 'wall' | 'floor' | 'ceiling' | 'door' | 'detail'

export const CATEGORY_LABELS: Record<TextureCategory, string> = {
  wall: 'Paredes',
  floor: 'Pisos',
  ceiling: 'Tetos',
  door: 'Portas',
  detail: 'Detalhes',
}

/**
 * Uma textura é só uma função pura: recebe um buffer de pixels + RNG
 * e pinta nele. Nada de arquivos de imagem.
 */
export interface TextureDef {
  id: string
  name: string
  category: TextureCategory
  /** Lado em pixels (texturas quadradas, baixa resolução). */
  size: number
  seed: number
  /** Tons por canal após posterizar (menos = mais "256 cores"). Padrão 32. */
  paletteLevels?: number
  /** Força do relevo (normal map). 0 desliga. Padrão 4. */
  relief?: number
  /**
   * Quantas versões diferentes o jogo usa (padrão 1). Cada variante é a mesma
   * receita com outra seed; o `paint` deve tirar do rng as escolhas de
   * estrutura (motivo, paleta, layout), não só o ruído. No jogo a variante é
   * pedida como "id:n" (ver `textureVariant`).
   */
  variants?: number
  /**
   * Pinta a cor em `img` e, opcionalmente, a altura (0..1, começa em 0.5)
   * em `height` — dela sai o normal map que faz a luz reagir ao relevo.
   */
  paint: (img: ImageData, rng: Rng, height: Float32Array) => void
}
