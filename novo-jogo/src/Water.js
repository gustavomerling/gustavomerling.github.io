import * as THREE from 'three'
import { POOL } from './Pool.js'
import { createWaterSim, fillPool } from './WaterSim.js'

// Água do jogo: a piscina, o jato da ferramenta e as poças são a mesma água de partículas
// (WaterSim.js). O volume se conserva: o que é sugado sai da cena e entra no tanque, o que é
// jogado sai do tanque e volta para a cena. Unidades em metros e segundos.

const MAX_PARTICLES = 6000
export const TANK_CAPACITY = 240 // partículas que cabem no tanque cheio

// Sucção: cone à frente do bico, na direção da mira
const SUCK_RANGE = 5 // m
const SUCK_CONE = 0.22 // rad, meia abertura do cone (~13°)
const SUCK_SPEED = 7 // m/s, velocidade com que a água corre para o bico
const SUCK_GRIP = 10 // 1/s, quão rápido a água obedece à sucção
const CAPTURE_RADIUS = 0.3 // m: a partícula que chega até aqui entra no tanque

// Jato
const POUR_RATE = 40 // partículas por segundo (8 m/s ÷ 40 ≈ uma a cada espaçamento de repouso)
const POUR_JITTER = 0.03 // m, desvio da saída para as partículas não nascerem na mesma linha

// Visual: as partículas vão para a GPU como pontos (posição + velocidade) e o WaterRenderer
// desenha a superfície contínua. Os pontos não ficam na cena principal

export function createWater({ tankStart = 0 } = {}) {
  const sim = createWaterSim(POOL, MAX_PARTICLES)
  fillPool(sim, POOL, POOL.waterLevel)

  const geometry = new THREE.BufferGeometry()
  const posAttr = new THREE.BufferAttribute(new Float32Array(MAX_PARTICLES * 3), 3)
  const speedAttr = new THREE.BufferAttribute(new Float32Array(MAX_PARTICLES), 1)
  posAttr.setUsage(THREE.DynamicDrawUsage)
  speedAttr.setUsage(THREE.DynamicDrawUsage)
  geometry.setAttribute('position', posAttr)
  geometry.setAttribute('speed', speedAttr)
  const points = new THREE.Points(geometry)
  points.frustumCulled = false
  let stored = Math.round(tankStart * TANK_CAPACITY) // partículas dentro do tanque
  let pourAcc = 0

  return {
    sim,
    points,
    get stored() { return stored },
    get fill() { return stored / TANK_CAPACITY }, // 0 a 1

    // Um quadro. tool: { sucking, pouring, tip, aimDir, jetVel } (vetores do mundo).
    // player: { x, z, footY, radius, height }
    update(dt, tool, player) {
      // Sucção: liga o cone enquanto houver espaço no tanque
      const canSuck = tool.sucking && stored < TANK_CAPACITY
      sim.setAttractor(canSuck ? {
        x: tool.tip.x, y: tool.tip.y, z: tool.tip.z,
        dx: tool.aimDir.x, dy: tool.aimDir.y, dz: tool.aimDir.z,
        range: SUCK_RANGE, cosCone: Math.cos(SUCK_CONE),
        speed: SUCK_SPEED, grip: SUCK_GRIP,
      } : null)
      sim.setPusher(player)

      // Jato: cria partículas na ponta do bico enquanto houver água no tanque
      if (tool.pouring && stored > 0) {
        pourAcc += POUR_RATE * dt
        while (pourAcc >= 1 && stored > 0) {
          pourAcc -= 1
          const j = () => (Math.random() - 0.5) * 2 * POUR_JITTER
          if (sim.add(tool.tip.x + j(), tool.tip.y + j(), tool.tip.z + j(),
            tool.jetVel.x, tool.jetVel.y, tool.jetVel.z)) stored--
        }
      } else {
        pourAcc = 0
      }

      sim.step(dt)

      if (canSuck) stored += sim.capture(tool.tip.x, tool.tip.y, tool.tip.z, CAPTURE_RADIUS, TANK_CAPACITY - stored)

      // Pontos para a GPU
      const p = sim.positions
      const v = sim.velocities
      const n = sim.count
      const out = posAttr.array
      const spd = speedAttr.array
      for (let i = 0; i < n; i++) {
        const a = i * 3
        out[a] = p[a]
        out[a + 1] = p[a + 1]
        out[a + 2] = p[a + 2]
        spd[i] = Math.hypot(v[a], v[a + 1], v[a + 2])
      }
      geometry.setDrawRange(0, n)
      posAttr.needsUpdate = true
      speedAttr.needsUpdate = true
    },

    dispose() {
      geometry.dispose()
    },
  }
}
