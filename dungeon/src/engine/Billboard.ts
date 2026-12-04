import * as THREE from 'three'
import { findSprite, renderSpriteSheet, type SpriteDef } from '../assets/sprites'

/** Guarda uma folha (canvas) por sprite; cada billboard usa um clone barato da textura. */
const sheets = new Map<string, HTMLCanvasElement>()

function sheetFor(def: SpriteDef) {
  let c = sheets.get(def.id)
  if (!c) {
    c = renderSpriteSheet(def)
    sheets.set(def.id, c)
  }
  return c
}

/**
 * "Flat" no estilo Daggerfall: um plano que gira só no eixo Y para
 * encarar a câmera, com animação por quadros da folha de sprite.
 */
export class Billboard {
  readonly mesh: THREE.Mesh
  private texture: THREE.CanvasTexture
  private def: SpriteDef
  /** Defasagem (0..1) para várias tochas não piscarem em sincronia. */
  phase: number

  constructor(spriteId: string, width: number, height: number, phase = Math.random()) {
    const def = findSprite(spriteId)
    if (!def) throw new Error(`Sprite desconhecido: ${spriteId}`)
    this.def = def
    this.phase = phase

    const tex = new THREE.CanvasTexture(sheetFor(def))
    tex.magFilter = tex.minFilter = THREE.NearestFilter
    tex.generateMipmaps = false
    tex.colorSpace = THREE.SRGBColorSpace
    tex.repeat.set(1 / def.frames, 1)
    this.texture = tex

    this.mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(width, height),
      // Sem iluminação: fontes de luz "brilham" por conta própria
      new THREE.MeshBasicMaterial({ map: tex, alphaTest: 0.5, side: THREE.DoubleSide }),
    )
  }

  update(time: number, camera: THREE.Camera) {
    const p = this.mesh.position
    this.mesh.rotation.y = Math.atan2(camera.position.x - p.x, camera.position.z - p.z)
    const frame = Math.floor(time * this.def.fps + this.phase * this.def.frames) % this.def.frames
    this.texture.offset.x = frame / this.def.frames
  }

  dispose() {
    this.mesh.geometry.dispose()
    ;(this.mesh.material as THREE.Material).dispose()
    this.texture.dispose()
  }
}
