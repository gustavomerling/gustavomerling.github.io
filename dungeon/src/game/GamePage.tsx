import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import * as THREE from 'three'
import { createRetroRenderer } from '../engine/createRenderer'
import { getTexture, toThreeTexture } from '../assets/textures'

/** Hello world: um cubo de pedra girando, renderizado em 200p. */
export default function GamePage() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = mountRef.current!
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x0b0908)
    scene.fog = new THREE.Fog(0x0b0908, 2, 8)

    const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100)
    camera.position.set(0, 0, 3)

    const texture = toThreeTexture(getTexture('stone-wall'))
    const cube = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 1.4, 1.4),
      new THREE.MeshLambertMaterial({ map: texture }),
    )
    scene.add(cube)

    // Luz de tocha: quente e próxima
    const torch = new THREE.PointLight(0xffaa55, 30, 10)
    torch.position.set(1.5, 1.5, 2)
    scene.add(torch, new THREE.AmbientLight(0x404050, 0.6))

    const engine = createRetroRenderer(container, scene, camera, (dt) => {
      cube.rotation.x += dt * 0.4
      cube.rotation.y += dt * 0.6
    })

    return () => {
      engine.dispose()
      texture.dispose()
      cube.geometry.dispose()
      ;(cube.material as THREE.Material).dispose()
    }
  }, [])

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <div ref={mountRef} style={{ position: 'absolute', inset: 0 }} />
      <div style={{ position: 'absolute', top: 16, left: 16, pointerEvents: 'none' }}>
        <h1 style={{ margin: 0, fontSize: 20, letterSpacing: 2 }}>HELLO, DUNGEON</h1>
      </div>
      <Link to="/dev" style={{ position: 'absolute', bottom: 16, right: 16 }}>
        /dev →
      </Link>
    </div>
  )
}
