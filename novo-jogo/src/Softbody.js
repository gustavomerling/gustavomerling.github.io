import * as THREE from 'three'
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

// Gelatina (softbody) por massas e molas, em JS puro, sem dependência nova.
// Cada vértice de uma esfera é uma massa. Molas ligam as massas nas arestas da malha, e uma
// pressão interna (volume) mantém a bola inflada. A deformação se propaga pela gelatina, e ela
// quica e treme como gelatina de verdade.

export const BLOB_COLOR = 0x2a6bff

const SUB_DT = 1 / 120 // passo fixo da simulação
const MAX_SUBSTEPS = 8 // limite de subpassos por quadro
const GRAVITY = 4 // gravidade da gelatina (m/s²)
const MASS = 0.4 // massa de cada massa da gelatina (menor = mais leve para empurrar)
const EDGE_STIFFNESS = 3000 // rigidez das molas nas arestas (maior = mais firme)
const EDGE_DAMP = 2 // amortecimento das molas (maior = treme menos)
const PRESSURE = 4000 // pressão interna (maior = mais cheia e firme)
const FLOOR_BOUNCE = 0.25 // quanto a massa quica ao bater no chão (0 a 1)
const FLOOR_FRICTION = 4 // atrito no chão, por segundo (maior = para mais rápido)
const PARTICLE_RADIUS = 0.04 // raio efetivo de cada massa na colisão com o jogador
const DETAIL = 3 // subdivisão da esfera (mais = mais massas)
const PULL_STIFF = 20 // puxada até um alvo: mola do centro de massa (maior = puxa mais rápido)
const PULL_DAMP = 7 // amortecimento da puxada (maior = para no alvo sem passar)
const PULL_MAX = 40 // aceleração máxima da puxada (m/s²)

// Monta a gelatina: esfera com centro em `center` (y = pé, no chão) e raio `radius`
export function buildSoftbody({ center, radius }) {
  const source = new THREE.IcosahedronGeometry(radius, DETAIL)
  source.deleteAttribute('normal')
  source.deleteAttribute('uv')
  const geometry = mergeVertices(source) // uma massa por vértice
  source.dispose()

  const pos = geometry.attributes.position.array // posição de cada massa, usada pela malha
  const count = pos.length / 3
  const index = geometry.index.array
  const vel = new Float32Array(pos.length)
  const acc = new Float32Array(pos.length)
  const com = new THREE.Vector3()

  // Posiciona a esfera no lugar certo
  for (let i = 0; i < count; i++) {
    pos[3 * i] += center.x
    pos[3 * i + 1] += center.y
    pos[3 * i + 2] += center.z
  }

  // Forma de repouso (com o centro em `center`), para voltar a ela ao ser disparada
  const restPos = Float32Array.from(pos)
  const restCenter = center.clone()

  // Arestas únicas da malha (pares de massas ligadas) e comprimento de repouso de cada uma
  const edgeSet = new Set()
  const edges = []
  for (let t = 0; t < index.length; t += 3) {
    for (const [a, b] of [[index[t], index[t + 1]], [index[t + 1], index[t + 2]], [index[t + 2], index[t]]]) {
      const key = a < b ? a * count + b : b * count + a
      if (!edgeSet.has(key)) {
        edgeSet.add(key)
        edges.push(a, b)
      }
    }
  }
  const restLen = new Float32Array(edges.length / 2)
  for (let e = 0; e < restLen.length; e++) {
    const a = edges[2 * e]
    const b = edges[2 * e + 1]
    restLen[e] = Math.hypot(
      pos[3 * a] - pos[3 * b],
      pos[3 * a + 1] - pos[3 * b + 1],
      pos[3 * a + 2] - pos[3 * b + 2],
    )
  }

  // Volume em repouso (soma de tetraedros com a origem)
  const volume = () => {
    let v = 0
    for (let t = 0; t < index.length; t += 3) {
      const a = 3 * index[t]
      const b = 3 * index[t + 1]
      const c = 3 * index[t + 2]
      // a · (b × c)
      v += pos[a] * (pos[b + 1] * pos[c + 2] - pos[b + 2] * pos[c + 1])
        - pos[a + 1] * (pos[b] * pos[c + 2] - pos[b + 2] * pos[c])
        + pos[a + 2] * (pos[b] * pos[c + 1] - pos[b + 1] * pos[c])
    }
    return v / 6
  }
  const restVolume = volume()

  geometry.computeVertexNormals()
  geometry.attributes.position.needsUpdate = true

  // Aparência de goo: azul translúcido, com brilho úmido (verniz) e um pouco de luz interna
  const material = new THREE.MeshPhysicalMaterial({
    color: BLOB_COLOR,
    emissive: BLOB_COLOR,
    emissiveIntensity: 0.12,
    roughness: 0.2,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    transparent: true,
    opacity: 0.86,
    depthWrite: false,
  })
  const mesh = new THREE.Mesh(geometry, material)
  // O limite de visão da malha é calculado uma vez, no início; a gelatina se move e sumia
  // quando saía desse limite. Sem culling, a malha é sempre desenhada (é pequena)
  mesh.frustumCulled = false

  const updateCom = () => {
    let x = 0
    let y = 0
    let z = 0
    for (let i = 0; i < count; i++) {
      x += pos[3 * i]
      y += pos[3 * i + 1]
      z += pos[3 * i + 2]
    }
    com.set(x / count, y / count, z / count)
  }
  updateCom()

  // Forças: gravidade, molas nas arestas (com amortecimento) e pressão interna
  const addForces = () => {
    acc.fill(0)
    for (let i = 0; i < count; i++) acc[3 * i + 1] -= GRAVITY

    for (let e = 0; e < restLen.length; e++) {
      const a = 3 * edges[2 * e]
      const b = 3 * edges[2 * e + 1]
      const dx = pos[b] - pos[a]
      const dy = pos[b + 1] - pos[a + 1]
      const dz = pos[b + 2] - pos[a + 2]
      const len = Math.hypot(dx, dy, dz) || 1e-9
      const nx = dx / len
      const ny = dy / len
      const nz = dz / len
      // Mola: empurra/puxa para o comprimento de repouso
      const spring = EDGE_STIFFNESS * (len - restLen[e])
      // Amortecimento: velocidade relativa ao longo da aresta
      const relV = (vel[b] - vel[a]) * nx + (vel[b + 1] - vel[a + 1]) * ny + (vel[b + 2] - vel[a + 2]) * nz
      const damp = EDGE_DAMP * relV
      const f = spring + damp
      acc[a] += f * nx
      acc[a + 1] += f * ny
      acc[a + 2] += f * nz
      acc[b] -= f * nx
      acc[b + 1] -= f * ny
      acc[b + 2] -= f * nz
    }

    // Pressão: cada face empurra suas massas para fora, mais quando o volume está menor que o de repouso
    const p = PRESSURE * (restVolume / Math.max(volume(), 1e-6) - 1)
    if (p !== 0) {
      for (let t = 0; t < index.length; t += 3) {
        const a = 3 * index[t]
        const b = 3 * index[t + 1]
        const c = 3 * index[t + 2]
        const ux = pos[b] - pos[a]
        const uy = pos[b + 1] - pos[a + 1]
        const uz = pos[b + 2] - pos[a + 2]
        const vx = pos[c] - pos[a]
        const vy = pos[c + 1] - pos[a + 1]
        const vz = pos[c + 2] - pos[a + 2]
        // cross = (b - a) × (c - a), normal para fora; a força por massa é p * cross / 6
        const cx = (uy * vz - uz * vy) * p / 6
        const cy = (uz * vx - ux * vz) * p / 6
        const cz = (ux * vy - uy * vx) * p / 6
        for (const k of [a, b, c]) {
          acc[k] += cx
          acc[k + 1] += cy
          acc[k + 2] += cz
        }
      }
    }
  }

  // Um subpasso: forças, velocidade, posição, chão e jogador
  const substep = (player) => {
    const h = SUB_DT
    addForces()
    if (pulling) addPull()
    for (let i = 0; i < vel.length; i++) vel[i] += (acc[i] / MASS) * h
    for (let i = 0; i < pos.length; i++) pos[i] += vel[i] * h

    const friction = Math.exp(-FLOOR_FRICTION * h)
    for (let i = 0; i < count; i++) {
      const k = 3 * i
      // Chão: não atravessa, quica um pouco e perde velocidade horizontal
      if (pos[k + 1] < 0) {
        pos[k + 1] = 0
        if (vel[k + 1] < 0) vel[k + 1] = -vel[k + 1] * FLOOR_BOUNCE
        vel[k] *= friction
        vel[k + 2] *= friction
      }
      // Jogador: cilindro vertical; a massa é empurrada para fora e perde a velocidade que entra
      if (player && pos[k + 1] < player.height) {
        const dx = pos[k] - player.x
        const dz = pos[k + 2] - player.z
        const minD = player.radius + PARTICLE_RADIUS
        const d = Math.hypot(dx, dz)
        if (d < minD) {
          const nx = d > 1e-6 ? dx / d : 1
          const nz = d > 1e-6 ? dz / d : 0
          pos[k] = player.x + nx * minD
          pos[k + 2] = player.z + nz * minD
          // Velocidade do jogador vai para a massa que ele toca (ele empurra com a própria velocidade)
          const relVn = (vel[k] - player.vx) * nx + (vel[k + 2] - player.vz) * nz
          if (relVn < 0) {
            vel[k] -= relVn * nx
            vel[k + 2] -= relVn * nz
          }
        }
      }
    }
    updateCom()
  }

  // Puxada: o centro de massa é atraído para `pullTarget` e a aceleração vai para todas as massas
  const pullTarget = new THREE.Vector3()
  let pulling = false
  const addPull = () => {
    let vx = 0
    let vy = 0
    let vz = 0
    for (let i = 0; i < count; i++) {
      vx += vel[3 * i]
      vy += vel[3 * i + 1]
      vz += vel[3 * i + 2]
    }
    let ax = PULL_STIFF * (pullTarget.x - com.x) - PULL_DAMP * (vx / count)
    let ay = PULL_STIFF * (pullTarget.y - com.y) - PULL_DAMP * (vy / count)
    let az = PULL_STIFF * (pullTarget.z - com.z) - PULL_DAMP * (vz / count)
    const a = Math.hypot(ax, ay, az)
    if (a > PULL_MAX) {
      const s = PULL_MAX / a
      ax *= s
      ay *= s
      az *= s
    }
    // Compensa a gravidade enquanto puxa, senão a gelatina afunda abaixo do alvo
    ay += GRAVITY / MASS
    for (let i = 0; i < count; i++) {
      acc[3 * i] += MASS * ax
      acc[3 * i + 1] += MASS * ay
      acc[3 * i + 2] += MASS * az
    }
  }

  let accTime = 0
  return {
    mesh,
    // Avança a simulação e atualiza a malha. `player` é o cilindro do jogador: {x, z, radius, height}
    step(dt, player) {
      accTime += dt
      let steps = 0
      while (accTime >= SUB_DT && steps < MAX_SUBSTEPS) {
        substep(player)
        accTime -= SUB_DT
        steps++
      }
      if (steps === MAX_SUBSTEPS) accTime = 0
      geometry.attributes.position.needsUpdate = true
      geometry.computeVertexNormals()
    },
    // Puxa a gelatina até `point` (ou solta, com null). Vale até ser trocado
    setPull(point) {
      pulling = point !== null
      if (point) pullTarget.set(point.x, point.y, point.z)
    },
    // Centro de massa atual, copiado para `out`
    getCenter(out) {
      return out.copy(com)
    },
    // Dispara: a gelatina volta à forma de repouso centrada em `point`, com velocidade `speed` em `dir`
    shoot(point, dir, speed) {
      for (let i = 0; i < pos.length; i++) {
        const axis = i % 3 === 0 ? 'x' : i % 3 === 1 ? 'y' : 'z'
        pos[i] = restPos[i] - restCenter[axis] + point[axis]
      }
      for (let i = 0; i < count; i++) {
        vel[3 * i] = dir.x * speed
        vel[3 * i + 1] = dir.y * speed
        vel[3 * i + 2] = dir.z * speed
      }
      pulling = false
      accTime = 0
      updateCom()
      geometry.attributes.position.needsUpdate = true
      geometry.computeVertexNormals()
    },
    // Empurra um ponto (o jogador) para fora da gelatina, na horizontal. Muta `point.x` e `point.z`
    pushOut(point, pointRadius) {
      if (point.y > com.y + radius) return // acima da gelatina
      const dx = point.x - com.x
      const dz = point.z - com.z
      const minD = radius + pointRadius
      const d = Math.hypot(dx, dz)
      if (d >= minD) return
      const nx = d > 1e-6 ? dx / d : 1
      const nz = d > 1e-6 ? dz / d : 0
      point.x = com.x + nx * minD
      point.z = com.z + nz * minD
    },
    dispose() {
      geometry.dispose()
      material.dispose()
    },
  }
}
