import * as THREE from 'three'

export interface MirrorOptions {
  /** Resolução do reflexo, em pixels por metro de vidro (baixa = mais retrô). */
  pixelsPerMeter?: number
  /** Cor multiplicada no reflexo (prata velha escurece e esfria um pouco a imagem). */
  tint?: THREE.ColorRepresentation
}

/** Vidro escuro estático, compartilhado: o que o espelho mostra quando não está refletindo. */
let darkGlass: THREE.MeshBasicMaterial | null = null
function darkGlassMaterial() {
  if (!darkGlass) {
    const W = 16
    const H = 24
    const c = document.createElement('canvas')
    c.width = W
    c.height = H
    const ctx = c.getContext('2d')!
    const img = ctx.createImageData(W, H)
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const t = y / H
        const d = (x + (H - y)) % 12
        const shine = d === 0 || d === 1 ? 1 : d === 6 ? 0.45 : 0
        const i = (y * W + x) * 4
        img.data[i] = 22 + t * 8 + shine * 26
        img.data[i + 1] = 26 + t * 8 + shine * 30
        img.data[i + 2] = 32 + t * 6 + shine * 34
        img.data[i + 3] = 255
      }
    ctx.putImageData(img, 0, 0)
    const tex = new THREE.CanvasTexture(c)
    tex.magFilter = tex.minFilter = THREE.NearestFilter
    tex.generateMipmaps = false
    tex.colorSpace = THREE.SRGBColorSpace
    darkGlass = new THREE.MeshBasicMaterial({ map: tex })
  }
  return darkGlass
}

const _m = new THREE.Matrix4()
const _v = new THREE.Vector3()
const _eye = new THREE.Vector3()
const _vr = new THREE.Vector3()
const _vn = new THREE.Vector3()
const _sphere = new THREE.Sphere()
const _savedWorld = new THREE.Matrix4()

/**
 * Espelho plano por render-to-texture.
 *
 * Uma câmera virtual fica no reflexo do olho do jogador (atrás da parede) e
 * olha para a sala através do retângulo do vidro, com projeção fora de eixo
 * (frustum assimétrico, "generalized perspective projection" de Kooima). O
 * plano near coincide com o plano do vidro: nada atrás do espelho (a parede,
 * o outro lado dela) entra no reflexo, sem precisar de clip plane oblíquo.
 * Como o frustum passa exatamente pelas bordas do vidro, a textura cobre o
 * vidro com UV 0..1 — o último quadro continua "encaixado" mesmo sem atualizar.
 *
 * A câmera virtual é uma rotação própria (sem matriz de reflexão), então a
 * ordem dos triângulos não inverte; o espelhamento sai de inverter o U do vidro.
 */
export class Mirror {
  /** Plano do vidro (local XY, frente para +Z). */
  readonly surface: THREE.Mesh
  /** Tamanho do vidro em metros. */
  readonly width: number
  readonly height: number
  /** Valor do contador de quadros do chamador no último reflexo; -1 = nunca refletiu. */
  lastFrame = -1
  private target: THREE.WebGLRenderTarget
  private live: THREE.MeshBasicMaterial
  private virtual = new THREE.PerspectiveCamera()
  private center = new THREE.Vector3()
  private right = new THREE.Vector3()
  private up = new THREE.Vector3()
  private normal = new THREE.Vector3()

  constructor(surface: THREE.Mesh, width: number, height: number, { pixelsPerMeter = 128, tint = 0xc4ccd2 }: MirrorOptions = {}) {
    this.surface = surface
    this.width = width
    this.height = height
    const w = Math.max(8, Math.round(width * pixelsPerMeter))
    const h = Math.max(8, Math.round(height * pixelsPerMeter))
    this.target = new THREE.WebGLRenderTarget(w, h, {
      // Meia precisão: a cena é escura e 8 bits lineares fariam faixas (como no DepthBlur)
      type: THREE.HalfFloatType,
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      generateMipmaps: false,
      depthBuffer: true,
    })
    // fog: false — a imagem refletida já vem com a névoa da distância total percorrida
    this.live = new THREE.MeshBasicMaterial({ map: this.target.texture, color: tint, fog: false })

    // A câmera virtual olha de dentro da parede para a sala: o X da imagem fica invertido
    const uv = surface.geometry.getAttribute('uv') as THREE.BufferAttribute
    for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i))
    uv.needsUpdate = true

    surface.material = darkGlassMaterial()
  }

  /** Recalcula centro e eixos do vidro no mundo (a partir do matrixWorld do plano). */
  private updateFrame() {
    const mw = this.surface.matrixWorld
    this.center.setFromMatrixPosition(mw)
    mw.extractBasis(this.right, this.up, this.normal)
    this.right.normalize()
    this.up.normalize()
    this.normal.normalize()
  }

  /**
   * Vale a pena refletir para este olho? Exige: lado refletor voltado para o olho,
   * distância até `maxDistance` e o vidro dentro do frustum. Retorna a distância
   * olho–centro do vidro, ou -1 se não.
   */
  visibleFrom(eye: THREE.Vector3, frustum: THREE.Frustum, maxDistance: number): number {
    this.updateFrame()
    _v.subVectors(eye, this.center)
    // Rente demais ao plano (ou atrás dele) não reflete nada útil
    if (_v.dot(this.normal) < 0.03) return -1
    const dist = _v.length()
    if (dist > maxDistance) return -1
    _sphere.set(this.center, 0.5 * Math.hypot(this.width, this.height))
    if (!frustum.intersectsSphere(_sphere)) return -1
    return dist
  }

  /** Mostra o reflexo (último quadro desenhado) ou o vidro escuro estático. */
  showReflection(on: boolean) {
    this.surface.material = on && this.lastFrame >= 0 ? this.live : darkGlassMaterial()
  }

  /**
   * Desenha o reflexo na textura. `camera` é a câmera principal: o seu
   * `matrixWorld` é trocado temporariamente pelo da câmera virtual, porque as
   * sombras de voxel (VoxelShadowField) convertem view → mundo com esse objeto.
   * Pressupõe `scene.updateMatrixWorld()` já feito neste quadro.
   */
  render(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera) {
    this.updateFrame()
    const n = this.normal
    _eye.setFromMatrixPosition(camera.matrixWorld)
    const d = _v.subVectors(_eye, this.center).dot(n)
    if (d < 0.03) return false

    // Olho virtual: reflexo do olho pelo plano do vidro
    const virtual = this.virtual
    virtual.position.copy(_eye).addScaledVector(n, -2 * d)
    // Base da câmera virtual: direita = -direita do vidro, cima = cima, olha para +normal
    _vr.copy(this.right).negate()
    _vn.copy(n).negate()
    virtual.quaternion.setFromRotationMatrix(_m.makeBasis(_vr, this.up, _vn))
    virtual.updateMatrixWorld(true)

    // Frustum fora de eixo pelas bordas do vidro; near = plano do vidro
    // Canto inferior-esquerdo visto pela câmera virtual = +direita/-cima do vidro
    _v.copy(this.center)
      .addScaledVector(this.right, this.width / 2)
      .addScaledVector(this.up, -this.height / 2)
      .sub(virtual.position)
    const left = _v.dot(_vr)
    const bottom = _v.dot(this.up)
    const near = d
    virtual.near = near
    virtual.far = near + camera.far
    virtual.projectionMatrix.makePerspective(left, left + this.width, bottom + this.height, bottom, near, near + camera.far)
    virtual.projectionMatrixInverse.copy(virtual.projectionMatrix).invert()
    virtual.layers.mask = camera.layers.mask

    const prevTarget = renderer.getRenderTarget()
    const prevAuto = scene.matrixWorldAutoUpdate
    const wasVisible = this.surface.visible
    _savedWorld.copy(camera.matrixWorld)
    try {
      this.surface.visible = false
      // VoxelShadowField: uCameraWorld aponta para camera.matrixWorld
      camera.matrixWorld.copy(virtual.matrixWorld)
      // Sem isso o render recalcularia o matrixWorld da câmera principal (ela está na cena)
      scene.matrixWorldAutoUpdate = false
      renderer.setRenderTarget(this.target)
      renderer.render(scene, virtual)
    } finally {
      renderer.setRenderTarget(prevTarget)
      scene.matrixWorldAutoUpdate = prevAuto
      camera.matrixWorld.copy(_savedWorld)
      this.surface.visible = wasVisible
    }
    return true
  }

  dispose() {
    this.target.dispose()
    this.live.dispose()
    // darkGlass é compartilhado; a geometria do vidro é de quem montou o modelo
  }
}
