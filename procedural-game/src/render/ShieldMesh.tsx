import { createPortal, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { EdgesGeometry, PlaneGeometry, type Group, type LineBasicMaterial, type MeshBasicMaterial } from 'three'
import { combat } from '../game/runtime'
import { liveShield, SHIELD_FLASH } from '../game/shield'

const FILL = 0.16
const EDGE = 0.75
/** Abaixo desta energia (s) o painel pisca avisando que vai quebrar. */
const LOW = 1

function opacityScale(energy: number, time: number): number {
  if (energy >= LOW) return 1
  return 0.55 + 0.45 * Math.abs(Math.sin(time * 18))
}

/**
 * O escudo visto em primeira pessoa: um painel azul translúcido do mesmo tamanho e no mesmo lugar
 * que o colisor de `game/shield.ts` (o que você vê é o que bloqueia).
 * Preso à câmera: segue a mira para os lados, para cima e para baixo.
 * Desenhado por cima de tudo para não entrar na parede. Brilha no impacto e pisca com pouca energia.
 */
export function ShieldMesh() {
  const camera = useThree((s) => s.camera)
  const scene = useThree((s) => s.scene)
  const level = useRef<Group>(null)
  const panel = useRef<Group>(null)
  const fill = useRef<MeshBasicMaterial>(null)
  const edge = useRef<LineBasicMaterial>(null)
  const outline = useMemo(() => new EdgesGeometry(new PlaneGeometry(1, 1)), [])
  useEffect(() => () => outline.dispose(), [outline])

  // Filhos da câmera só são desenhados se a câmera estiver na cena.
  useEffect(() => {
    scene.add(camera)
    return () => {
      scene.remove(camera)
    }
  }, [scene, camera])

  useFrame(({ clock }) => {
    const s = combat.shield
    if (!level.current || !panel.current || !fill.current || !edge.current) return
    level.current.visible = s.up || s.flash > 0
    if (!level.current.visible) return
    panel.current.position.set(0, -liveShield.drop, -liveShield.distance)
    panel.current.scale.set(liveShield.width, liveShield.height, 1)
    const hit = s.flash / SHIELD_FLASH
    const k = opacityScale(s.energy, clock.elapsedTime)
    fill.current.opacity = (FILL + hit * 0.35) * k
    edge.current.opacity = Math.min(1, EDGE + hit * 0.25) * k
  })

  return createPortal(
    <group ref={level} visible={false}>
      <group ref={panel}>
        <mesh renderOrder={10}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial ref={fill} color="#5ab4ff" transparent depthTest={false} depthWrite={false} toneMapped={false} />
        </mesh>
        <lineSegments renderOrder={11} geometry={outline}>
          <lineBasicMaterial ref={edge} color="#a8d8ff" transparent depthTest={false} depthWrite={false} toneMapped={false} />
        </lineSegments>
      </group>
    </group>,
    camera,
  )
}
