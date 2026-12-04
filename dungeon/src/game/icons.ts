import * as THREE from 'three'
import type { MaterialSource } from '../assets/furniture'
import { createMaterialLibrary, type MaterialLibrary } from '../engine/materials'

/**
 * Ícones de inventário: o modelo renderizado de frente, em projeção
 * ortográfica, fundo transparente, luz chapada, em 32 px e com contorno
 * escuro de 1 px — cara de ícone de RPG antigo, sem chão nem cena.
 */

export type IconView = 'diagonal' | 'side-diagonal' | 'front' | 'object'

const SIZE = 32
const cache = new Map<string, string>()
let renderer: THREE.WebGLRenderer | null = null
let materials: MaterialLibrary | null = null

function setup() {
  if (!renderer) {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, preserveDrawingBuffer: true })
    renderer.setClearColor(0x000000, 0)
    renderer.setSize(SIZE, SIZE, false)
  }
  materials ??= createMaterialLibrary()
  return { renderer, materials }
}

/** Contorno de 1 px em volta dos pixels opacos (e corta a meia-transparência). */
function outline(src: HTMLCanvasElement) {
  const c = document.createElement('canvas')
  c.width = c.height = SIZE
  const ctx = c.getContext('2d')!
  ctx.drawImage(src, 0, 0)
  const img = ctx.getImageData(0, 0, SIZE, SIZE)
  const a = (x: number, y: number) => (x < 0 || y < 0 || x >= SIZE || y >= SIZE ? 0 : img.data[(y * SIZE + x) * 4 + 3])
  const out = ctx.createImageData(SIZE, SIZE)
  for (let y = 0; y < SIZE; y++)
    for (let x = 0; x < SIZE; x++) {
      const i = (y * SIZE + x) * 4
      if (a(x, y) > 100) {
        out.data.set(img.data.subarray(i, i + 3), i)
        out.data[i + 3] = 255
      } else if (a(x - 1, y) > 100 || a(x + 1, y) > 100 || a(x, y - 1) > 100 || a(x, y + 1) > 100) {
        out.data.set([14, 9, 5, 255], i)
      }
    }
  ctx.putImageData(out, 0, 0)
  return c.toDataURL()
}

/**
 * Ícone (data URL, 32×32) de um modelo. ``view``:
 * - diagonal: em pé, girado 45° (espada, cajado, tocha);
 * - side-diagonal: visto de lado e girado (arco: a curva aparece);
 * - front: de frente (escudo);
 * - object: de cima, em 3/4 (objetos do mundo).
 */
export function modelIcon(key: string, build: (material: MaterialSource) => THREE.Object3D, view: IconView): string {
  const cached = cache.get(key)
  if (cached) return cached
  const { renderer, materials } = setup()
  const scene = new THREE.Scene()
  scene.add(new THREE.AmbientLight(0xffffff, 1.5))
  const sun = new THREE.DirectionalLight(0xfff0dd, 2.2)
  sun.position.set(-1, 2, 3)
  scene.add(sun)

  const model = build((id, variant) => materials.get(id, variant))
  // Envoltórios: giro de vista (y/x) dentro, inclinação de ícone (z) fora
  const inner = new THREE.Group()
  inner.add(model)
  const outer = new THREE.Group()
  outer.add(inner)
  scene.add(outer)
  if (view === 'diagonal') outer.rotation.z = -Math.PI / 4
  else if (view === 'side-diagonal') {
    inner.rotation.y = Math.PI / 2
    outer.rotation.z = -Math.PI / 4
  } else if (view === 'front') inner.rotation.y = 0.25
  else {
    inner.rotation.y = 0.6
    outer.rotation.x = 0.45
  }
  scene.updateMatrixWorld(true)
  const box = new THREE.Box3().setFromObject(outer)
  const center = box.getCenter(new THREE.Vector3())
  const size = box.getSize(new THREE.Vector3())
  const half = (Math.max(size.x, size.y) / 2) * 1.08
  const camera = new THREE.OrthographicCamera(-half, half, half, -half, 0.01, 50)
  camera.position.set(center.x, center.y, box.max.z + 5)
  camera.lookAt(center.x, center.y, center.z)

  renderer.render(scene, camera)
  const url = outline(renderer.domElement)
  model.traverse((o) => o instanceof THREE.Mesh && o.geometry.dispose())
  cache.set(key, url)
  return url
}
