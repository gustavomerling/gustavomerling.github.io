import { useFrame } from '@react-three/fiber'
import { useLayoutEffect, useRef } from 'react'
import { Color, Object3D, type InstancedMesh } from 'three'
import { IMPACT_DURATION, type Owner, type ProjectilePool } from '../game/projectiles'

/** Fogo do jogador laranja; projétil inimigo roxo, a mesma cor da esfera do conjurador; o do chefe magenta-vivo. */
const COLORS: Record<Owner, Color> = {
  player: new Color('#ff7a1a'),
  enemy: new Color('#c45cff'),
  boss: new Color('#ff3d8b'),
}
const IMPACT_SIZE = 0.9
const dummy = new Object3D()

function writeInstance(mesh: InstancedMesh, i: number, scale: number) {
  dummy.scale.setScalar(scale)
  dummy.updateMatrix()
  mesh.setMatrixAt(i, dummy.matrix)
}

function drawProjectiles(mesh: InstancedMesh, pool: ProjectilePool) {
  for (let i = 0; i < pool.items.length; i++) {
    const p = pool.items[i]
    dummy.position.set(p.pos.x, p.pos.y, p.pos.z)
    writeInstance(mesh, i, p.active ? p.radius : 0)
    if (p.active) mesh.setColorAt(i, COLORS[p.owner])
  }
  mesh.instanceMatrix.needsUpdate = true
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
}

/** Explosão: cresce rápido e some, no tamanho de um soco de luz. */
function drawImpacts(mesh: InstancedMesh, pool: ProjectilePool) {
  for (let i = 0; i < pool.impacts.length; i++) {
    const imp = pool.impacts[i]
    const k = imp.age / IMPACT_DURATION
    dummy.position.set(imp.pos.x, imp.pos.y, imp.pos.z)
    writeInstance(mesh, i, imp.active ? Math.sin(Math.PI * Math.sqrt(k)) * IMPACT_SIZE * 0.5 : 0)
    if (imp.active) mesh.setColorAt(i, COLORS[imp.owner])
  }
  mesh.instanceMatrix.needsUpdate = true
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
}

/** Todos os projéteis num `InstancedMesh` só (um draw call), mais um para as explosões. */
export function ProjectileMeshes({ pool }: { pool: ProjectilePool }) {
  const shots = useRef<InstancedMesh>(null)
  const impacts = useRef<InstancedMesh>(null)

  // Cria o buffer de cor por instância antes do primeiro frame.
  useLayoutEffect(() => {
    for (const mesh of [shots.current, impacts.current]) {
      if (!mesh) continue
      for (let i = 0; i < mesh.count; i++) mesh.setColorAt(i, COLORS.player)
    }
  }, [])

  useFrame(() => {
    if (shots.current) drawProjectiles(shots.current, pool)
    if (impacts.current) drawImpacts(impacts.current, pool)
  })

  return (
    <>
      <instancedMesh ref={shots} args={[undefined, undefined, pool.items.length]} frustumCulled={false}>
        <sphereGeometry args={[1, 12, 8]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
      <instancedMesh ref={impacts} args={[undefined, undefined, pool.impacts.length]} frustumCulled={false}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial toneMapped={false} wireframe />
      </instancedMesh>
    </>
  )
}
