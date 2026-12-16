import * as THREE from 'three'

// Jato de água solto pela ferramenta (etapa 6b). Gotas pequenas saem do bico na direção
// mirada, caem com gravidade e somem ao bater no chão ou na água. Um InstancedMesh com
// tamanho fixo evita criar objetos a cada quadro. Unidades em metros e segundos.

const MAX_DROPS = 240
const SPAWN_RATE = 70 // gotas por segundo enquanto o jato está ligado
const SPREAD = 0.25 // m/s de variação lateral, para o jato não parecer um fio perfeito
export const JET_GRAVITY = 9.8 // m/s², gravidade das gotas (a mira compensa a queda)
const DROP_RADIUS = 0.007
const MAX_LIFE = 3 // s, limite de segurança para gotas que não batem em nada
const COLOR = 0x2f7fd0

const _dummy = new THREE.Object3D()

export function createWaterJet(scene) {
  const geometry = new THREE.SphereGeometry(DROP_RADIUS, 6, 4)
  const material = new THREE.MeshStandardMaterial({
    color: COLOR,
    emissive: COLOR,
    emissiveIntensity: 0.5,
    roughness: 0.2,
  })
  const mesh = new THREE.InstancedMesh(geometry, material, MAX_DROPS)
  mesh.frustumCulled = false
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
  scene.add(mesh)

  // Estado de cada gota: posição, velocidade, idade e se está em uso
  const drops = Array.from({ length: MAX_DROPS }, () => ({
    pos: new THREE.Vector3(),
    vel: new THREE.Vector3(),
    age: 0,
    alive: false,
  }))
  let next = 0 // próxima posição a reutilizar (anel)
  let spawnAcc = 0

  const spawn = (origin, velocity) => {
    const d = drops[next]
    next = (next + 1) % MAX_DROPS
    d.alive = true
    d.age = 0
    d.pos.copy(origin)
    d.vel.copy(velocity)
    d.vel.x += (Math.random() - 0.5) * 2 * SPREAD
    d.vel.y += (Math.random() - 0.5) * 2 * SPREAD
    d.vel.z += (Math.random() - 0.5) * 2 * SPREAD
  }

  return {
    // origin: ponta do bico (mundo). velocity: velocidade de saída das gotas (m/s).
    // flowing: true enquanto a água sai. surfaceAt(x, z): altura onde a gota para.
    update(dt, flowing, origin, velocity, surfaceAt) {
      if (flowing) {
        spawnAcc += SPAWN_RATE * dt
        while (spawnAcc >= 1) {
          spawnAcc -= 1
          spawn(origin, velocity)
        }
      } else {
        spawnAcc = 0
      }

      for (let i = 0; i < MAX_DROPS; i++) {
        const d = drops[i]
        if (d.alive) {
          d.age += dt
          d.vel.y -= JET_GRAVITY * dt
          d.pos.addScaledVector(d.vel, dt)
          const floor = surfaceAt(d.pos.x, d.pos.z)
          if (d.pos.y <= floor || d.age > MAX_LIFE) d.alive = false
        }
        if (d.alive) {
          _dummy.position.copy(d.pos)
          _dummy.scale.setScalar(1)
        } else {
          // Gota apagada: escala zero, fora da vista
          _dummy.position.set(0, -1000, 0)
          _dummy.scale.setScalar(0)
        }
        _dummy.updateMatrix()
        mesh.setMatrixAt(i, _dummy.matrix)
      }
      mesh.instanceMatrix.needsUpdate = true
    },
    dispose() {
      scene.remove(mesh)
      geometry.dispose()
      material.dispose()
    },
  }
}
