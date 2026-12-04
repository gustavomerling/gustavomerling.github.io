import type { Rng } from '../textures/rng'

/**
 * Sprite 2D ("flat", como no Daggerfall): pixel art gerada por código,
 * com N quadros de animação lado a lado numa folha (sprite sheet).
 * Pixels não pintados ficam transparentes.
 */
export interface SpriteDef {
  id: string
  name: string
  /** Tamanho de UM quadro, em pixels. */
  width: number
  height: number
  frames: number
  /** Quadros por segundo. */
  fps: number
  seed: number
  /**
   * Pinta um quadro. O RNG é recriado com a mesma seed para cada quadro,
   * então as partes estáticas saem idênticas; só `frame` muda.
   */
  paint: (img: ImageData, frame: number, rng: Rng) => void
}
