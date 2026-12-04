import { createRng } from '../textures/rng'
import type { SpriteDef } from './types'
import { wallTorch } from './wallTorch'
import { hangingLantern } from './hangingLantern'
import { candleFlame, hearthFire } from './fire'
import { mirrorIcon } from './mirror'

export type { SpriteDef }

/** Registro central de sprites: aparecem no /dev automaticamente. */
export const sprites: SpriteDef[] = [wallTorch, hangingLantern, hearthFire, candleFlame, mirrorIcon]

export function findSprite(id: string): SpriteDef | undefined {
  return sprites.find((s) => s.id === id)
}

/** Renderiza a folha completa: quadros lado a lado, horizontalmente. */
export function renderSpriteSheet(def: SpriteDef): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = def.width * def.frames
  canvas.height = def.height
  const ctx = canvas.getContext('2d')!
  for (let f = 0; f < def.frames; f++) {
    const img = ctx.createImageData(def.width, def.height)
    def.paint(img, f, createRng(def.seed))
    ctx.putImageData(img, f * def.width, 0)
  }
  return canvas
}
