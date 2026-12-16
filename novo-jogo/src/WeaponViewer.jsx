import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { buildFluidTool } from './FluidTool.js'
import { levelFluidTank } from './FluidTank.js'
import { attachWeaponInteractions } from './WeaponInteractions.js'

// Visualizador da ferramenta de fluido em /weapon.
// Arrastar com o mouse gira, roda do mouse aproxima/afasta.
// Clicar em uma parte (bico, armazenamento, chaves, knobs, gatilho, botões) a anima.
// Não usa pointer lock. Serve para analisar o modelo e tirar fotos.

export default function WeaponViewer() {
  const mountRef = useRef(null)
  const [hovered, setHovered] = useState(null)

  useEffect(() => {
    const mount = mountRef.current

    const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x0d1117)
    const canvas = renderer.domElement
    mount.appendChild(canvas)

    const scene = new THREE.Scene()

    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.01,
      100,
    )
    camera.position.set(0.32, 0.22, 0.42)

    const controls = new OrbitControls(camera, canvas)
    controls.target.set(0, 0, 0)
    controls.enableDamping = true
    controls.minDistance = 0.2
    controls.maxDistance = 3
    controls.update()

    scene.add(new THREE.HemisphereLight(0xdfe9f5, 0x1a2029, 1.2))
    const key = new THREE.DirectionalLight(0xffffff, 1.6)
    key.position.set(2, 3, 2)
    scene.add(key)
    const rim = new THREE.DirectionalLight(0x4a9eff, 0.6)
    rim.position.set(-2, 1, -2)
    scene.add(rim)

    const grid = new THREE.GridHelper(2, 20, 0x4a9eff, 0x2a3a4d)
    grid.position.y = -0.3
    scene.add(grid)

    const tool = buildFluidTool()
    scene.add(tool)

    const interactions = attachWeaponInteractions({
      tool,
      camera,
      canvas,
      onHover: setHovered,
    })

    // Expõe a câmera, a cena e as interações para leitura/captura pelo navegador
    window.__weapon = { renderer, scene, camera, controls, tool, interactions }

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', onResize)

    const clock = new THREE.Clock()
    let frameId = 0
    const animate = () => {
      frameId = requestAnimationFrame(animate)
      interactions.update(Math.min(clock.getDelta(), 0.05))
      tool.userData.parts.screen.update()
      levelFluidTank(tool.userData.parts.tank)
      controls.update()
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('resize', onResize)
      interactions.dispose()
      controls.dispose()
      renderer.dispose()
      canvas.remove()
      delete window.__weapon
    }
  }, [])

  return (
    <>
      <div ref={mountRef} className="scene" />
      <div className="hint" aria-hidden="true" style={{ top: 'auto', bottom: 24, left: 24, transform: 'none', textAlign: 'left' }}>
        <p>Fluid tool</p>
        <p className="hint-small">{hovered ?? 'Click a part to animate it'}</p>
        <p className="hint-small">Drag to rotate · Scroll to zoom</p>
      </div>
    </>
  )
}
