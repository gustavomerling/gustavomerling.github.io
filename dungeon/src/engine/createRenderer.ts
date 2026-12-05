import * as THREE from 'three'
import { DepthBlur } from './DepthBlur'
import { PostFX, type PostEffectsSettings } from './PostFX'

export interface RetroRendererOptions {
  /** Resolução interna vertical (Daggerfall rodava em 200 linhas). */
  internalHeight?: number
  /** Depth blur com foco automático no centro da tela (padrão: ligado). */
  depthBlur?: boolean
  /** Ajuste fino dos efeitos de câmera (vinheta, grão, bloom...). */
  effects?: Partial<PostEffectsSettings>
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
  { internalHeight = 200, depthBlur = true, effects }: RetroRendererOptions = {},
) {
  const blur = new DepthBlur()
  blur.enabled = depthBlur
  const post = new PostFX()
  Object.assign(post.settings, effects)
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
    post.setSize(w, h)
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
    const color = blur.render(renderer, scene, camera, dt, post.input)
    post.render(renderer, color, blur.depthTexture, camera, dt)
  })

  return {
    renderer,
    /** Liga/desliga o depth blur em tempo real. */
    depthBlur: blur,
    /** Efeitos de câmera: `engine.effects.settings` é ajustável em tempo real. */
    effects: post,
    dispose() {
      renderer.setAnimationLoop(null)
      blur.dispose()
      post.dispose()
      ro.disconnect()
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}
