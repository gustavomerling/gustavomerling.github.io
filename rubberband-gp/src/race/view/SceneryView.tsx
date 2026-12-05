import { useLayoutEffect, useMemo, useRef, type ReactNode } from 'react'
import { Color, Object3D, type InstancedMesh } from 'three'
import type { Prop, Scenery } from '../../track/scenery'

interface InstancesProps {
  props: Prop[]
  /** Deslocamento vertical e escala extra da peça. */
  y?: number
  scale?: [number, number, number]
  colors?: string[]
  children: ReactNode
  shadow?: boolean
}

/** Desenha muitas cópias de uma peça com uma única chamada. */
function Instances({ props, y = 0, scale = [1, 1, 1], colors, children, shadow = true }: InstancesProps) {
  const ref = useRef<InstancedMesh>(null)
  useLayoutEffect(() => {
    const mesh = ref.current
    if (!mesh) return
    const o = new Object3D()
    const c = new Color()
    props.forEach((p, i) => {
      o.position.set(p.x, p.y + y * p.scale, p.z)
      o.rotation.set(0, p.rot, 0)
      o.scale.set(scale[0] * p.scale, scale[1] * p.scale, scale[2] * p.scale)
      o.updateMatrix()
      mesh.setMatrixAt(i, o.matrix)
      if (colors) mesh.setColorAt(i, c.set(colors[i % colors.length]))
    })
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  }, [props, y, scale, colors])
  if (props.length === 0) return null
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, props.length]} castShadow={shadow} receiveShadow>
      {children}
    </instancedMesh>
  )
}

const LEAVES = ['#3f7d3a', '#4b8c3f', '#356b34', '#5a9a46']
const ROCKS = ['#8b8f96', '#9a9690', '#7a7e86']
const BUSH = ['#5c9a48', '#6aa64f']

export function SceneryView({ scenery }: { scenery: Scenery }) {
  const trunkScale = useMemo<[number, number, number]>(() => [1, 1, 1], [])
  return (
    <>
      <Instances props={scenery.trees} y={1.4} scale={trunkScale}>
        <cylinderGeometry args={[0.35, 0.5, 2.8, 5]} />
        <meshStandardMaterial color="#6b4a2f" flatShading />
      </Instances>
      <Instances props={scenery.trees} y={5.2} colors={LEAVES}>
        <coneGeometry args={[2.6, 5.6, 6]} />
        <meshStandardMaterial flatShading roughness={0.9} />
      </Instances>
      <Instances props={scenery.trees} y={7.6} scale={[0.7, 0.7, 0.7]} colors={LEAVES}>
        <coneGeometry args={[2.4, 4.2, 6]} />
        <meshStandardMaterial flatShading roughness={0.9} />
      </Instances>
      <Instances props={scenery.rocks} y={0.4} scale={[1.6, 1, 1.3]} colors={ROCKS}>
        <dodecahedronGeometry args={[1.2, 0]} />
        <meshStandardMaterial flatShading roughness={1} />
      </Instances>
      <Instances props={scenery.bushes} y={0.6} scale={[1.4, 0.9, 1.4]} colors={BUSH}>
        <icosahedronGeometry args={[1.1, 0]} />
        <meshStandardMaterial flatShading roughness={1} />
      </Instances>
      {scenery.stand && <Grandstand stand={scenery.stand} />}
    </>
  )
}

const CROWD = ['#e2553d', '#f2c94c', '#2f80ed', '#f4f1e6', '#27ae60', '#9b51e0']

/** Arquibancada em degraus com torcida colorida. */
function Grandstand({ stand }: { stand: Prop }) {
  const side = stand.scale
  const crowd = useMemo(() => {
    const out: { x: number; y: number; z: number; c: string }[] = []
    for (let row = 0; row < 4; row++) {
      for (let k = 0; k < 14; k++) {
        if ((row * 7 + k * 3) % 5 === 0) continue
        out.push({ x: -13 + k * 2, y: 1 + row * 2.2, z: side * (row * 1.6 - 2.4), c: CROWD[(row * 5 + k) % CROWD.length] })
      }
    }
    return out
  }, [side])
  return (
    <group position={[stand.x, stand.y, stand.z]} rotation={[0, -stand.rot, 0]}>
      {[0, 1, 2, 3].map((row) => (
        <mesh key={row} position={[0, (1 + row * 2.2) / 2, side * (row * 1.6 - 2.4)]} castShadow receiveShadow>
          <boxGeometry args={[30, 1 + row * 2.2, 1.6]} />
          <meshStandardMaterial color={row % 2 ? '#c9ced6' : '#b5bbc4'} flatShading />
        </mesh>
      ))}
      {crowd.map((p, i) => (
        <mesh key={i} position={[p.x, p.y + 0.45, p.z]}>
          <boxGeometry args={[0.8, 0.9, 0.6]} />
          <meshStandardMaterial color={p.c} flatShading />
        </mesh>
      ))}
      <mesh position={[0, 10.2, side * 1.5]} castShadow>
        <boxGeometry args={[31, 0.3, 8]} />
        <meshStandardMaterial color="#e2553d" flatShading />
      </mesh>
    </group>
  )
}
