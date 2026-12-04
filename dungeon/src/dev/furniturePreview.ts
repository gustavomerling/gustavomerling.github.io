import * as THREE from 'three'
import type { FurnitureModel, MaterialSource } from '../assets/furniture'
import type { ItemDef } from '../assets/items'
import { Billboard } from '../engine/Billboard'
import { flicker } from '../engine/LightPool'
import { createMaterialLibrary, type MaterialLibrary } from '../engine/materials'

let sharedMaterials: MaterialLibrary | null = null
/** Materiais sem sombra de voxel, só para prévias. */
function previewMaterials() {
  return (sharedMaterials ??= createMaterialLibrary())
}

let sharedRenderer: THREE.WebGLRenderer | null = null
/**
 * Um único contexto WebGL para todas as prévias (o navegador só aguenta ~16).
 * Cada card desenha aqui e copia o resultado para o próprio <canvas> 2D.
 */
function renderer() {
  return (sharedRenderer ??= new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true }))
}

/** O que a vitrine sabe mostrar: móveis e objetos de superfície. Tamanho em metros. */
export interface PreviewSubject {
  id: string
  size: readonly [number, number, number]
  build(material: MaterialSource, seed: number): FurnitureModel
}

/** Objeto de superfície como "móvel" de vitrine. */
function itemSubject(def: ItemDef): PreviewSubject {
  return { id: `item:${def.id}`, size: [def.radius * 2, def.height, def.radius * 2], build: (m, s) => def.build(m, s) }
}

export const createItemPreview = (def: ItemDef, seed?: number) => createFurniturePreview(itemSubject(def), seed)
export const itemThumb = (def: ItemDef, size = 64) => furnitureThumb(itemSubject(def), size)

/**
 * Cena de vitrine para um móvel: chão de pedra, luz quente de um lado e fria
 * do outro (para o relevo aparecer), chamas e luzes do próprio móvel.
 */
export function createFurniturePreview(def: PreviewSubject, seed = 0.37) {
  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x050403)
  const lib = previewMaterials()
  const model = def.build((id, variant) => lib.get(id, variant), seed)
  scene.add(model.root)

  const [w, h, d] = def.size
  const span = Math.max(w, h, d)
  // Objetos pequenos: câmera bem mais perto
  const radius = span * 1.6 + Math.min(0.8, span * 0.8)
  const lift = Math.min(0.6, span * 0.8)
  const target = new THREE.Vector3(0, Math.min(h, 2) / 2, 0)
  const camera = new THREE.PerspectiveCamera(40, 1, 0.05, 50)

  scene.add(new THREE.AmbientLight(0x707890, 0.6))
  const warm = new THREE.PointLight(0xffa050, 18, 10, 1.5)
  warm.position.set(1.4 + w * 0.3, h * 0.8, 1.6)
  scene.add(warm)
  const cool = new THREE.PointLight(0x6080ff, 6, 10, 1.5)
  cool.position.set(-1.6, h * 0.6, -1.2)
  scene.add(cool)

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(span + 2, span + 2), lib.get('cobblestone'))
  floor.rotation.x = -Math.PI / 2
  scene.add(floor)

  const flames = (model.flames ?? []).map((f) => {
    const b = new Billboard(f.sprite, f.size[0], f.size[1])
    b.mesh.position.set(...f.position)
    scene.add(b.mesh)
    return b
  })
  const lights = (model.lights ?? []).map((l) => {
    const p = new THREE.PointLight(l.light.color, l.light.intensity, l.light.distance, 1.5)
    p.position.set(...l.position)
    scene.add(p)
    return { p, l }
  })

  return {
    model,
    /** Posiciona a câmera num ângulo (rad) e anima chamas/luzes. */
    frame(angle: number, time: number) {
      camera.position.set(Math.sin(angle) * radius, Math.min(h, 2) * 0.55 + lift, Math.cos(angle) * radius)
      camera.lookAt(target)
      for (const f of flames) f.update(time, camera)
      for (const { p, l } of lights) p.intensity = l.light.intensity * flicker(time, 0.3, l.light.flicker)
    },
    /** Renderiza no renderer compartilhado e copia para `ctx`. */
    draw(ctx: CanvasRenderingContext2D) {
      const r = renderer()
      const { width, height } = ctx.canvas
      r.setSize(width, height, false)
      r.render(scene, camera)
      ctx.drawImage(r.domElement, 0, 0)
    },
    dispose() {
      floor.geometry.dispose()
      model.root.traverse((o) => o instanceof THREE.Mesh && o.geometry.dispose())
      flames.forEach((f) => f.dispose())
    },
  }
}

const thumbCache = new Map<string, string>()

/** Miniatura (data URL) de um móvel, renderizada uma vez. */
export function furnitureThumb(def: PreviewSubject, size = 64): string {
  const k = `${def.id}:${size}`
  const cached = thumbCache.get(k)
  if (cached) return cached
  const c = document.createElement('canvas')
  c.width = c.height = size
  const p = createFurniturePreview(def)
  p.frame(0.6, 0)
  p.draw(c.getContext('2d')!)
  const url = c.toDataURL()
  p.dispose()
  thumbCache.set(k, url)
  return url
}
