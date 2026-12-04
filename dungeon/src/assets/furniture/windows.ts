import * as THREE from 'three'
import { textureVariant } from '../textures'
import { box, noShadow, put } from './geometry'
import type { FurnitureDef, FurnitureModel, MaterialSource } from './types'

/**
 * Janelas modulares: MOLDURA + PREENCHIMENTO (+ mainel opcional).
 * Cada janela ocupa 1 célula de um vão na parede (tire um bloco e coloque a
 * janela apoiada no bloco de baixo). Novas combinações = uma chamada a makeWindow.
 */

export type WindowFrame = 'wood' | 'stone'
export type WindowInfill = 'shutters' | 'glass' | 'open'

interface FrameSpec {
  /** textura da moldura */
  texture: string
  /** espessura dos montantes/verga e profundidade */
  post: number
  depth: number
  sill: { h: number; depth: number }
  lintel: number
}

const FRAMES: Record<WindowFrame, FrameSpec> = {
  wood: { texture: 'oak-wood', post: 0.1, depth: 0.2, sill: { h: 0.08, depth: 0.4 }, lintel: 0.1 },
  stone: { texture: 'stone-wall', post: 0.13, depth: 0.32, sill: { h: 0.1, depth: 0.5 }, lintel: 0.13 },
}

/** Vão livre dentro da moldura (coordenadas locais; a janela fica no meio da célula). */
interface Opening {
  x0: number
  x1: number
  y0: number
  y1: number
}

function buildFrame(root: THREE.Object3D, material: MaterialSource, spec: FrameSpec): Opening {
  const m = material(spec.texture)
  put(root, box(1, spec.sill.h, spec.sill.depth, m), 0, spec.sill.h / 2, 0)
  const postH = 1 - spec.sill.h - spec.lintel
  for (const side of [-1, 1]) put(root, box(spec.post, postH, spec.depth, m), side * (0.5 - spec.post / 2), spec.sill.h + postH / 2, 0)
  put(root, box(1, spec.lintel, spec.depth, m), 0, 1 - spec.lintel / 2, 0)
  return { x0: -0.5 + spec.post, x1: 0.5 - spec.post, y0: spec.sill.h, y1: 1 - spec.lintel }
}

/** Mainel em cruz (divide o vão em 4 vidraças). Faz sombra em cruz no chão. */
function buildMullion(root: THREE.Object3D, material: MaterialSource, spec: FrameSpec, o: Opening): Opening[] {
  const m = material(spec.texture)
  const T = 0.06
  const cy = (o.y0 + o.y1) / 2
  put(root, box(T, o.y1 - o.y0, 0.1, m), 0, cy, 0)
  put(root, box(o.x1 - o.x0, T, 0.1, m), 0, cy, 0)
  return [
    { x0: o.x0, x1: -T / 2, y0: o.y0, y1: cy - T / 2 },
    { x0: T / 2, x1: o.x1, y0: o.y0, y1: cy - T / 2 },
    { x0: o.x0, x1: -T / 2, y0: cy + T / 2, y1: o.y1 },
    { x0: T / 2, x1: o.x1, y0: cy + T / 2, y1: o.y1 },
  ]
}

/** Vidraças de vitral (translúcidas; não fazem sombra, a luz passa). Cada janela um desenho. */
function buildGlass(root: THREE.Object3D, material: MaterialSource, panes: Opening[], seed: number) {
  const glass = material(textureVariant('leaded-glass', seed), 'glass')
  for (const p of panes) {
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(p.x1 - p.x0, p.y1 - p.y0), glass)
    noShadow(put(root, pane, (p.x0 + p.x1) / 2, (p.y0 + p.y1) / 2, 0))
  }
}

/** Dois postigos de tábuas com dobradiças nas laterais; abrem para longe de quem empurra. */
function buildShutters(root: THREE.Object3D, material: MaterialSource, o: Opening): FurnitureModel['setOpen'] {
  const planks = material('wood-planks')
  const iron = material('iron-plate')
  const h = o.y1 - o.y0
  const w = (o.x1 - o.x0) / 2
  const leaves = [-1, 1].map((side) => {
    const hinge = put(root, new THREE.Group(), side === -1 ? o.x0 : o.x1, o.y0, 0)
    put(hinge, box(w - 0.005, h - 0.01, 0.04, planks, 'stretch'), -side * (w / 2), h / 2, 0)
    for (const y of [0.15, h - 0.15]) noShadow(put(hinge, box(w * 0.75, 0.04, 0.05, iron), -side * w * 0.4, y, 0))
    return { hinge, side }
  })
  return (amount, dir) => {
    const e = amount * amount * (3 - 2 * amount)
    // Mesmo sentido da porta: dir=+1 afasta-se de quem está em +Z
    for (const { hinge, side } of leaves) hinge.rotation.y = -side * dir * e * (Math.PI / 2)
  }
}

export interface WindowOptions {
  id: string
  name: string
  frame: WindowFrame
  infill: WindowInfill
  /** Cruz de pedra/madeira no meio do vão (só faz sentido com vidro ou vão aberto). */
  mullion?: boolean
}

export function makeWindow(o: WindowOptions): FurnitureDef {
  const spec = FRAMES[o.frame]
  const openable = o.infill === 'shutters'
  return {
    id: o.id,
    name: o.name,
    category: 'structure',
    size: [1, 1, 1],
    blocks: 'always',
    openable,
    openTime: openable ? 0.4 : undefined,
    textures: [
      spec.texture,
      ...(o.infill === 'glass' ? ['leaded-glass'] : []),
      ...(o.infill === 'shutters' ? ['wood-planks', 'iron-plate'] : []),
    ],
    build(material, seed) {
      const root = new THREE.Group()
      const opening = buildFrame(root, material, spec)
      const panes = o.mullion ? buildMullion(root, material, spec, opening) : [opening]
      let setOpen: FurnitureModel['setOpen']
      if (o.infill === 'glass') buildGlass(root, material, panes, seed)
      else if (o.infill === 'shutters') setOpen = buildShutters(root, material, opening)
      return { root, setOpen }
    },
  }
}

/** Janela rústica de madeira com postigos (E abre/fecha). Fechada, bloqueia a luz. */
export const shutteredWindow = makeWindow({
  id: 'shuttered-window',
  name: 'Janela com Postigos',
  frame: 'wood',
  infill: 'shutters',
})

/** Janela de pedra com mainel em cruz e vitral de chumbo. A luz passa; a cruz faz sombra. */
export const leadedWindow = makeWindow({
  id: 'leaded-window',
  name: 'Vitral',
  frame: 'stone',
  infill: 'glass',
  mullion: true,
})
