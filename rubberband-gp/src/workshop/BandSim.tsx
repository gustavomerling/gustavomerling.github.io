import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { CatmullRomCurve3, Plane, TubeGeometry, Vector2, Vector3, type Mesh } from 'three'
import { audio } from '../audio/audio'
import { RubberBandSim } from '../simulation/rubberBand'

const GRAB_RADIUS = 2.2

interface Props {
  seed: number
  dropKey: number
  length: number
  /** Chamado quando o elástico para (pontos em loop). */
  onSettled: (points: Vector3[]) => void
  /** Chamado quando volta a se mexer (arrasto, novo comprimento). */
  onMoving: () => void
}

/** Elástico em miniatura: cai na mesa e pode ser agarrado e arremessado. */
export function BandSim({ seed, dropKey, length, onSettled, onMoving }: Props) {
  const meshRef = useRef<Mesh>(null)
  const grabPlane = useRef<Plane | null>(null)
  const settled = useRef(false)
  const { camera, raycaster, gl, controls } = useThree() as unknown as {
    camera: import('three').Camera
    raycaster: import('three').Raycaster
    gl: import('three').WebGLRenderer
    controls: { enabled: boolean } | null
  }

  const sim = useMemo(
    () => new RubberBandSim({ seed, length, height: 9 + (seed % 6) }),
    // O comprimento é aplicado ao vivo; só recria a cada soltura.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [seed, dropKey],
  )

  useEffect(() => {
    settled.current = false
    onMoving()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sim])

  useEffect(() => {
    sim.setLength(length)
    if (settled.current) {
      settled.current = false
      onMoving()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [length])

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (!grabPlane.current) return
      const rect = gl.domElement.getBoundingClientRect()
      const ndc = new Vector2(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1)
      raycaster.setFromCamera(ndc, camera)
      const target = new Vector3()
      if (raycaster.ray.intersectPlane(grabPlane.current, target)) sim.moveGrab(target)
    }
    const up = () => {
      if (!grabPlane.current) return
      grabPlane.current = null
      sim.releaseGrab()
      audio.bandStretch(0)
      if (controls) controls.enabled = true
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
  }, [camera, controls, gl, raycaster, sim])

  const onPointerDown = (e: ThreeEvent<PointerEvent>) => {
    const closest = new Vector3()
    let best = -1
    let bestD = Infinity
    sim.nodes.forEach((node, i) => {
      e.ray.closestPointToPoint(node.position, closest)
      const d = closest.distanceToSquared(node.position)
      if (d < bestD) {
        bestD = d
        best = i
      }
    })
    if (best < 0 || bestD > GRAB_RADIUS * GRAB_RADIUS) return
    e.stopPropagation()
    audio.unlock()
    sim.grab(best)
    const normal = new Vector3()
    camera.getWorldDirection(normal)
    grabPlane.current = new Plane().setFromNormalAndCoplanarPoint(normal, sim.nodes[best].position)
    settled.current = false
    onMoving()
    if (controls) controls.enabled = false
  }

  useFrame(() => {
    const grabbed = grabPlane.current !== null
    if (settled.current && !grabbed) return
    for (let k = 0; k < 2; k++) sim.step()
    if (sim.impact > 2.5) audio.bandBounce(Math.min(1, sim.impact / 9))
    if (grabbed) audio.bandStretch(Math.min(1, (sim.maxStretchRatio() - 1) * 3))
    const mesh = meshRef.current
    if (mesh) {
      const curve = new CatmullRomCurve3(sim.nodes.map((n) => n.position), true)
      mesh.geometry.dispose()
      mesh.geometry = new TubeGeometry(curve, 240, 0.16, 6, true)
    }
    if (!grabbed && sim.isSettled()) {
      settled.current = true
      audio.bandSettled()
      onSettled(sim.getPoints())
    }
  })

  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]} onPointerDown={onPointerDown}>
        <planeGeometry args={[120, 120]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      <mesh ref={meshRef} castShadow>
        <meshStandardMaterial color="#e2553d" roughness={0.55} flatShading />
      </mesh>
    </>
  )
}
