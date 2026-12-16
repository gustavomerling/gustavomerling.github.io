import * as THREE from 'three'
import { groundHeightAt, isInPool, POOL } from './Pool.js'

// Bolinhas da ferramenta (etapa 6e). Cada gota que sai do bico vira uma bolinha física que
// fica no jogo: cai, quica no chão seco, afunda e se acumula na piscina, empilhando-se com as
// outras. Nada some (só sai a bolinha mais antiga quando o limite MAX_BALLS é atingido).
// Simulação simples: gravidade, colisão com chão/paredes da piscina, colisão entre bolinhas
// (grade espacial) e arrasto dentro da piscina para o conjunto assentar como líquido.
// Unidades em metros e segundos.

export const MAX_BALLS = 2500
export const BALL_RADIUS = 0.035
const SPAWN_RATE = 70 // bolinhas por segundo enquanto a ferramenta joga
const SPREAD = 0.25 // m/s de variação lateral, para o jato não parecer um fio perfeito
export const JET_GRAVITY = 9.8 // m/s², gravidade das bolinhas (a mira compensa a queda)
const SUBSTEPS = 2 // passos de física por quadro (mais estável com muitas bolinhas)
const RESTITUTION = 0.2 // quique (0 a 1) no chão e entre bolinhas
const FLOOR_FRICTION = 6 // 1/s, perda de velocidade horizontal ao encostar no chão
const POOL_DRAG = 3 // 1/s, arrasto dentro da piscina (faz o conjunto assentar)
const COLOR = 0x2f7fd0

const _dummy = new THREE.Object3D()

export function createBalls(scene) {
  const geometry = new THREE.SphereGeometry(BALL_RADIUS, 10, 7)
  const material = new THREE.MeshStandardMaterial({ color: COLOR, roughness: 0.35 })
  const mesh = new THREE.InstancedMesh(geometry, material, MAX_BALLS)
  mesh.frustumCulled = false
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
  scene.add(mesh)

  // Posição e velocidade de cada bolinha (arrays planos, sem objetos por bolinha)
  const pos = new Float32Array(MAX_BALLS * 3)
  const vel = new Float32Array(MAX_BALLS * 3)
  const used = new Uint8Array(MAX_BALLS)
  let count = 0 // bolinhas em uso (até MAX_BALLS)
  let next = 0 // próxima posição a usar (anel: quando cheio, substitui a mais antiga)
  let spawnAcc = 0

  // Grade espacial para achar pares próximos (célula com o diâmetro da bolinha)
  const cellSize = BALL_RADIUS * 2
  const grid = new Map()

  const spawn = (origin, velocity) => {
    const i = next
    next = (next + 1) % MAX_BALLS
    if (!used[i]) count++
    used[i] = 1
    pos[i * 3] = origin.x
    pos[i * 3 + 1] = origin.y
    pos[i * 3 + 2] = origin.z
    vel[i * 3] = velocity.x + (Math.random() - 0.5) * 2 * SPREAD
    vel[i * 3 + 1] = velocity.y + (Math.random() - 0.5) * 2 * SPREAD
    vel[i * 3 + 2] = velocity.z + (Math.random() - 0.5) * 2 * SPREAD
  }

  // Colisão entre bolinhas: separa as que se sobrepõem e troca velocidade no contato
  const solvePairs = () => {
    grid.clear()
    for (let i = 0; i < MAX_BALLS; i++) {
      if (!used[i]) continue
      const key = `${Math.floor(pos[i * 3] / cellSize)},${Math.floor(pos[i * 3 + 1] / cellSize)},${Math.floor(pos[i * 3 + 2] / cellSize)}`
      const cell = grid.get(key)
      if (cell) cell.push(i)
      else grid.set(key, [i])
    }
    const minDist = BALL_RADIUS * 2
    for (let i = 0; i < MAX_BALLS; i++) {
      if (!used[i]) continue
      const cx = Math.floor(pos[i * 3] / cellSize)
      const cy = Math.floor(pos[i * 3 + 1] / cellSize)
      const cz = Math.floor(pos[i * 3 + 2] / cellSize)
      for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
          for (let dz = -1; dz <= 1; dz++) {
            const cell = grid.get(`${cx + dx},${cy + dy},${cz + dz}`)
            if (!cell) continue
            for (const j of cell) {
              if (j <= i) continue // cada par é tratado uma vez
              const ax = i * 3
              const bx = j * 3
              const nx = pos[bx] - pos[ax]
              const ny = pos[bx + 1] - pos[ax + 1]
              const nz = pos[bx + 2] - pos[ax + 2]
              const d2 = nx * nx + ny * ny + nz * nz
              if (d2 >= minDist * minDist || d2 === 0) continue
              const d = Math.sqrt(d2)
              const ux = nx / d
              const uy = ny / d
              const uz = nz / d
              // Metade da sobreposição para cada uma
              const push = (minDist - d) * 0.5
              pos[ax] -= ux * push
              pos[ax + 1] -= uy * push
              pos[ax + 2] -= uz * push
              pos[bx] += ux * push
              pos[bx + 1] += uy * push
              pos[bx + 2] += uz * push
              // Velocidade relativa ao longo da normal: só se estiverem se aproximando
              const dvn = (vel[bx] - vel[ax]) * ux + (vel[bx + 1] - vel[ax + 1]) * uy
                + (vel[bx + 2] - vel[ax + 2]) * uz
              if (dvn < 0) {
                const k = dvn * (1 + RESTITUTION) * 0.5
                vel[ax] += ux * k
                vel[ax + 1] += uy * k
                vel[ax + 2] += uz * k
                vel[bx] -= ux * k
                vel[bx + 1] -= uy * k
                vel[bx + 2] -= uz * k
              }
            }
          }
        }
      }
    }
  }

  // Chão e paredes: a bolinha fica sobre o piso (fundo da piscina ou chão) e dentro da piscina
  const solveFloorAndWalls = (dt) => {
    const inset = BALL_RADIUS
    for (let i = 0; i < MAX_BALLS; i++) {
      if (!used[i]) continue
      const a = i * 3
      const x = pos[a]
      const z = pos[a + 2]
      // Abaixo do nível do chão, a bolinha está dentro da piscina: paredes a seguram
      if (pos[a + 1] < 0) {
        if (x < POOL.x0 + inset) { pos[a] = POOL.x0 + inset; if (vel[a] < 0) vel[a] = -vel[a] * RESTITUTION }
        if (x > POOL.x1 - inset) { pos[a] = POOL.x1 - inset; if (vel[a] > 0) vel[a] = -vel[a] * RESTITUTION }
        if (z < POOL.z0 + inset) { pos[a + 2] = POOL.z0 + inset; if (vel[a + 2] < 0) vel[a + 2] = -vel[a + 2] * RESTITUTION }
        if (z > POOL.z1 - inset) { pos[a + 2] = POOL.z1 - inset; if (vel[a + 2] > 0) vel[a + 2] = -vel[a + 2] * RESTITUTION }
      }
      const floor = groundHeightAt(pos[a], pos[a + 2]) + BALL_RADIUS
      if (pos[a + 1] < floor) {
        pos[a + 1] = floor
        if (vel[a + 1] < 0) vel[a + 1] = -vel[a + 1] * RESTITUTION
        const f = Math.exp(-FLOOR_FRICTION * dt)
        vel[a] *= f
        vel[a + 2] *= f
      }
      // Dentro da piscina, a água segura o movimento (arrasto)
      if (isInPool(pos[a], pos[a + 2]) && pos[a + 1] < 0) {
        const d = Math.exp(-POOL_DRAG * dt)
        vel[a] *= d
        vel[a + 1] *= d
        vel[a + 2] *= d
      }
    }
  }

  return {
    // flowing: true enquanto a ferramenta joga. origin: ponta do bico (mundo).
    // velocity: velocidade de saída das bolinhas (m/s)
    update(dt, flowing, origin, velocity) {
      if (flowing) {
        spawnAcc += SPAWN_RATE * dt
        while (spawnAcc >= 1) {
          spawnAcc -= 1
          spawn(origin, velocity)
        }
      } else {
        spawnAcc = 0
      }

      const h = dt / SUBSTEPS
      for (let s = 0; s < SUBSTEPS; s++) {
        for (let i = 0; i < MAX_BALLS; i++) {
          if (!used[i]) continue
          vel[i * 3 + 1] -= JET_GRAVITY * h
          pos[i * 3] += vel[i * 3] * h
          pos[i * 3 + 1] += vel[i * 3 + 1] * h
          pos[i * 3 + 2] += vel[i * 3 + 2] * h
        }
        solvePairs()
        solveFloorAndWalls(h)
      }

      for (let i = 0; i < MAX_BALLS; i++) {
        if (used[i]) {
          _dummy.position.set(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2])
          _dummy.scale.setScalar(1)
        } else {
          // Posição não usada: escala zero, fora da vista
          _dummy.position.set(0, -1000, 0)
          _dummy.scale.setScalar(0)
        }
        _dummy.updateMatrix()
        mesh.setMatrixAt(i, _dummy.matrix)
      }
      mesh.instanceMatrix.needsUpdate = true
    },
    get count() {
      return count
    },
    dispose() {
      scene.remove(mesh)
      geometry.dispose()
      material.dispose()
    },
  }
}
