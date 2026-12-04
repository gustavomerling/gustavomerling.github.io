import * as THREE from 'three'
import { DepthBlur } from './DepthBlur'

export interface RetroRendererOptions {
  /** Resolução interna vertical (Daggerfall rodava em 200 linhas). */
  internalHeight?: number
  /** Depth blur com foco automático no centro da tela (padrão: ligado). */
  depthBlur?: boolean
}

/**
 * Renderer "retrô": desenha em baixa resolução e o CSS estica o canvas
 * com image-rendering: pixelated. Cuida de resize e do loop.
 */
export function createRetroRenderer(
  container: HTMLElement,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera,
  onFrame: (dt: number) => void,
  { internalHeight = 200, depthBlur = true }: RetroRendererOptions = {},
) {
  const blur = new DepthBlur()
  blur.enabled = depthBlur
  const renderer = new THREE.WebGLRenderer({ antialias: false })
  renderer.setPixelRatio(1)
  renderer.domElement.classList.add('pixelated')
  renderer.domElement.style.width = '100%'
  renderer.domElement.style.height = '100%'
  renderer.domElement.style.display = 'block'
  container.appendChild(renderer.domElement)

  const resize = () => {
    const aspect = container.clientWidth / Math.max(1, container.clientHeight)
    const h = internalHeight
    const w = Math.round(h * aspect)
    renderer.setSize(w, h, false)
    blur.setSize(w, h)
    camera.aspect = aspect
    camera.updateProjectionMatrix()
  }
  resize()
  const ro = new ResizeObserver(resize)
  ro.observe(container)

  const timer = new THREE.Timer()
  renderer.setAnimationLoop((t) => {
    timer.update(t)
    const dt = timer.getDelta()
    onFrame(dt)
    blur.render(renderer, scene, camera, dt)
  })

  return {
    renderer,
    /** Liga/desliga o depth blur em tempo real. */
    depthBlur: blur,
    dispose() {
      renderer.setAnimationLoop(null)
      blur.dispose()
      ro.disconnect()
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}
