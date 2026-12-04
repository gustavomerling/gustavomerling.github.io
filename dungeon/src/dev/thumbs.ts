import { findSprite, renderSpriteSheet } from '../assets/sprites'
import { renderToCanvas, textures } from '../assets/textures'

const cache = new Map<string, string>()

/** Miniatura (data URL) de uma textura, gerada uma vez e reaproveitada. */
export function textureThumb(id: string): string {
  const k = `tex:${id}`
  let url = cache.get(k)
  if (url === undefined) {
    const def = textures.find((t) => t.id === id)
    url = def ? renderToCanvas(def).toDataURL() : ''
    cache.set(k, url)
  }
  return url
}

/** Miniatura do primeiro quadro de um sprite. */
export function spriteThumb(id: string): string {
  const k = `spr:${id}`
  let url = cache.get(k)
  if (url === undefined) {
    const def = findSprite(id)
    if (def) {
      const c = document.createElement('canvas')
      c.width = def.width
      c.height = def.height
      c.getContext('2d')!.drawImage(renderSpriteSheet(def), 0, 0)
      url = c.toDataURL()
    } else url = ''
    cache.set(k, url)
  }
  return url
}
