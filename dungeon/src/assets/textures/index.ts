import * as THREE from 'three'
import { heightToNormal, posterize } from './lib'
import { createRng } from './rng'
import type { TextureDef } from './types'

import { stoneWall } from './walls/stoneWall'
import { oldStone } from './walls/oldStone'
import { mossStone } from './walls/mossStone'
import { plasterWall } from './walls/plasterWall'
import { cobblestone } from './floors/cobblestone'
import { woodPlanks } from './floors/woodPlanks'
import { dirt } from './floors/dirt'
import { sand } from './floors/sand'
import { caveRock } from './ceilings/caveRock'
import { woodenDoor } from './doors/woodenDoor'
import { ironPlate } from './details/ironPlate'
import { oakWood } from './details/oakWood'
import { linen } from './details/linen'
import { wovenRug } from './details/wovenRug'
import { bookSpines } from './details/bookSpines'
import { leadedGlass } from './details/leadedGlass'
import { brass } from './details/brass'
import { clay } from './details/clay'
import { manuscript, parchment } from './details/parchment'
import { leather } from './details/leather'
import { flowers, foliage, grass } from './details/foliage'
import { villagerSkin } from './details/villagerSkin'
import { leaves, meadow, treeBark } from './details/trees'

export type { TextureDef, TextureCategory } from './types'
export { CATEGORY_LABELS } from './types'

/** Registro central: toda textura nova entra aqui e aparece no /dev. */
export const textures: TextureDef[] = [
  stoneWall,
  oldStone,
  mossStone,
  plasterWall,
  cobblestone,
  woodPlanks,
  dirt,
  sand,
  meadow,
  caveRock,
  woodenDoor,
  ironPlate,
  oakWood,
  linen,
  wovenRug,
  bookSpines,
  leadedGlass,
  brass,
  clay,
  parchment,
  manuscript,
  leather,
  foliage,
  flowers,
  grass,
  treeBark,
  leaves,
  villagerSkin,
]

/**
 * IDs que deixaram de existir → substituto. Mapas salvos com esses IDs
 * continuam carregando. (Musgo, ferrugem etc. voltarão como camadas sobre os blocos.)
 */
export const TEXTURE_ALIASES: Record<string, string> = {
  'mossy-stone': 'old-stone',
  'plaster-wall-crumbled': 'plaster-wall',
  'iron-plate-rusty': 'iron-plate',
  'dirt-plain': 'dirt',
  // Raiz de árvore agora usa a textura do próprio chão
  'tree-root': 'meadow',
}

export function resolveTextureId(id: string): string {
  return TEXTURE_ALIASES[id] ?? id
}

/** Seed de uma variante (0 = a seed original). */
export function variantSeed(def: TextureDef, variant: number) {
  return def.seed + variant * 7919
}

/** "woven-rug:3" → { base: 'woven-rug', variant: 3 }. Sem ":" = variante 0. */
export function parseTextureId(id: string): { base: string; variant: number } {
  const i = id.indexOf(':')
  return i < 0 ? { base: id, variant: 0 } : { base: id.slice(0, i), variant: Number(id.slice(i + 1)) || 0 }
}

/**
 * Id da variante escolhida por `seed` (0..1). Texturas sem variantes
 * devolvem o próprio id. Ex.: textureVariant('woven-rug', 0.42) → 'woven-rug:2'.
 */
export function textureVariant(id: string, seed: number): string {
  const n = textures.find((t) => t.id === id)?.variants ?? 1
  if (n <= 1) return id
  return `${id}:${Math.min(n - 1, Math.floor(seed * n))}`
}

/** Deriva outra seed 0..1 de uma seed (para escolhas independentes: cada prateleira, cada planta). */
export function subSeed(seed: number, k: number) {
  const s = Math.sin(seed * 9301.17 + k * 49.297 + 0.71) * 43758.5453
  return s - Math.floor(s)
}

export function getTexture(id: string): TextureDef {
  const t = textures.find((t) => t.id === id)
  if (!t) throw new Error(`Textura desconhecida: ${id}`)
  return t
}

export const DEFAULT_RELIEF = 4

export interface TextureMaps {
  color: HTMLCanvasElement
  /** Altura 0..1 por pixel (linha a linha, de cima para baixo). */
  height: Float32Array
  normal: HTMLCanvasElement
}

function toCanvas(img: ImageData) {
  const c = document.createElement('canvas')
  c.width = img.width
  c.height = img.height
  c.getContext('2d')!.putImageData(img, 0, 0)
  return c
}

/** Gera cor + altura + normal map. `seed` sobrescreve a seed padrão (útil no /dev). */
export function renderMaps(def: TextureDef, seed = def.seed): TextureMaps {
  const img = new ImageData(def.size, def.size)
  const height = new Float32Array(def.size * def.size).fill(0.5)
  def.paint(img, createRng(seed), height)
  posterize(img, def.paletteLevels ?? 32)
  return {
    color: toCanvas(img),
    height,
    normal: toCanvas(heightToNormal(height, def.size, def.relief ?? DEFAULT_RELIEF)),
  }
}

/** Só a cor, num <canvas>. */
export function renderToCanvas(def: TextureDef, seed = def.seed): HTMLCanvasElement {
  return renderMaps(def, seed).color
}

function pixelTexture(canvas: HTMLCanvasElement, colorSpace: THREE.ColorSpace) {
  const tex = new THREE.CanvasTexture(canvas)
  tex.magFilter = THREE.NearestFilter
  tex.minFilter = THREE.NearestFilter
  tex.generateMipmaps = false
  tex.colorSpace = colorSpace
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  return tex
}

/** Converte para THREE.Texture com filtro "nearest" (pixel duro, sem blur). */
export function toThreeTexture(def: TextureDef): THREE.Texture {
  return pixelTexture(renderToCanvas(def), THREE.SRGBColorSpace)
}

/** Cor + normal map prontos para um material. */
export function toThreeMaps(def: TextureDef, seed = def.seed): { map: THREE.Texture; normalMap: THREE.Texture | null } {
  const maps = renderMaps(def, seed)
  return {
    map: pixelTexture(maps.color, THREE.SRGBColorSpace),
    normalMap: (def.relief ?? DEFAULT_RELIEF) > 0 ? pixelTexture(maps.normal, THREE.NoColorSpace) : null,
  }
}
