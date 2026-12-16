// Simulação de água por partículas (sem Three.js, sem biblioteca).
// Método: "double density relaxation" (Clavet, Beaudoin e Poulin, 2005), baseado em posição:
// cada passo prevê a posição pela velocidade, corrige a densidade empurrando vizinhas
// (pressão + pressão "perto", que evita aglomerar) e recalcula a velocidade pela posição.
// É estável com passo de jogo (1/60), mantém a água quase incompressível e tem um pouco de
// coesão: filetes, ondas e respingos.
// Unidades em metros e segundos. Partículas podem ser criadas (jato) e retiradas (sucção).

export const SPACING = 0.2 // m, espaçamento de repouso entre partículas
export const H = 0.4 // m, raio de interação (2 × espaçamento)
const H2 = H * H
const GRAVITY = 9.8
// Rigidez calibrada para o passo de 1/60 (o efeito por passo escala com dt²): 4× mais rígida
// já explode nesse passo
const STIFFNESS = 225 // pressão: quanto a água resiste a comprimir
const STIFFNESS_NEAR = 750 // pressão "perto": impede partículas de grudarem umas nas outras
// Fração da pressão negativa (coesão) mantida. 1 = tensão superficial forte, a água empilha
// como gelatina; baixo deixa poças se espalharem
const COHESION = 0.75
const VISC_LINEAR = 0.6 // viscosidade linear (suaviza o movimento entre vizinhas)
const VISC_QUAD = 0.15 // viscosidade quadrática (segura choques rápidos)
const MAX_SPEED = 25 // m/s, limite de segurança
const RADIUS = 0.08 // m, raio de colisão de cada partícula com o cenário
const FLOOR_FRICTION = 0.02 // fração do deslize perdida por passo ao tocar o chão seco
const WALL_FRICTION = 0.02 // idem nas paredes e no fundo da piscina
export const SUBSTEP = 1 / 60 // passo fixo
const MAX_SUBSTEPS = 3 // por quadro; acima disso a simulação desacelera em vez de travar
const MAX_NEIGHBORS = 64

// Densidade de repouso: soma do kernel numa grade cúbica de SPACING (partícula no meio da água)
function latticeDensity() {
  let rho = 0
  const n = Math.ceil(H / SPACING)
  for (let i = -n; i <= n; i++) {
    for (let j = -n; j <= n; j++) {
      for (let k = -n; k <= n; k++) {
        if (i === 0 && j === 0 && k === 0) continue
        const r = Math.hypot(i, j, k) * SPACING
        if (r < H) rho += (1 - r / H) ** 2
      }
    }
  }
  return rho
}
// Um pouco abaixo da grade: assim o leito assentado fica perto do espaçamento de repouso
const REST_DENSITY = latticeDensity() * 0.92

// pool: { x0, x1, z0, z1, depth } — buraco no chão (y = 0) com fundo em -depth
export function createWaterSim(pool, maxParticles) {
  const N = maxParticles
  const pos = new Float64Array(N * 3)
  const prev = new Float64Array(N * 3)
  const vel = new Float64Array(N * 3)
  let count = 0

  // Grade densa sobre a caixa que contém a água neste passo (a água pode sair da piscina,
  // então a caixa é recalculada a cada passo). Célula do tamanho de H: vizinhas nas 27 em volta.
  // Ordem das células: z varia mais rápido, então 3 células seguidas em z são um intervalo só
  const cellOf = new Int32Array(N)
  const sorted = new Int32Array(N)
  const nbr = new Int32Array(N * MAX_NEIGHBORS)
  const nbrCount = new Int32Array(N)
  let cellStart = new Int32Array(1024)
  const MAX_CELLS = 4_000_000

  const buildNeighbors = () => {
    let minX = Infinity, minY = Infinity, minZ = Infinity
    let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity
    for (let i = 0; i < count; i++) {
      const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2]
      if (x < minX) minX = x
      if (x > maxX) maxX = x
      if (y < minY) minY = y
      if (y > maxY) maxY = y
      if (z < minZ) minZ = z
      if (z > maxZ) maxZ = z
    }
    // Uma célula de folga em cada lado, para as vizinhas não saírem da grade
    const ox = Math.floor(minX / H) - 1, oy = Math.floor(minY / H) - 1, oz = Math.floor(minZ / H) - 1
    let nx = Math.floor(maxX / H) - ox + 2
    let ny = Math.floor(maxY / H) - oy + 2
    let nz = Math.floor(maxZ / H) - oz + 2
    // Água espalhada demais: as células de fora são presas na borda (só perde eficiência)
    while (nx * ny * nz > MAX_CELLS) {
      if (nx >= ny && nx >= nz) nx = Math.ceil(nx / 2)
      else if (nz >= ny) nz = Math.ceil(nz / 2)
      else ny = Math.ceil(ny / 2)
    }
    const nCells = nx * ny * nz
    if (cellStart.length < nCells + 1) cellStart = new Int32Array(Math.ceil((nCells + 1) * 1.5))
    cellStart.fill(0, 0, nCells + 1)
    const clamp = (v, n) => (v < 1 ? 1 : v > n - 2 ? n - 2 : v)
    for (let i = 0; i < count; i++) {
      const cx = clamp(Math.floor(pos[i * 3] / H) - ox, nx)
      const cy = clamp(Math.floor(pos[i * 3 + 1] / H) - oy, ny)
      const cz = clamp(Math.floor(pos[i * 3 + 2] / H) - oz, nz)
      const c = (cx * ny + cy) * nz + cz
      cellOf[i] = c
      cellStart[c + 1]++
    }
    for (let c = 0; c < nCells; c++) cellStart[c + 1] += cellStart[c]
    // Distribui as partículas na ordem das células: conta de trás para frente a partir do fim
    // de cada célula (cellStart[c + 1] vira cellStart[c] de novo ao final)
    for (let i = count - 1; i >= 0; i--) sorted[--cellStart[cellOf[i] + 1]] = i
    // Agora cellStart[c + 1] é o início da célula c: desloca para cellStart[c] = início de c
    for (let c = 0; c < nCells; c++) cellStart[c] = cellStart[c + 1]
    cellStart[nCells] = count

    for (let i = 0; i < count; i++) {
      const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2]
      const c = cellOf[i]
      let nc = 0
      const base = i * MAX_NEIGHBORS
      for (let dx = -1; dx <= 1; dx++) {
        for (let dy = -1; dy <= 1; dy++) {
          const row = c + (dx * ny + dy) * nz
          for (let s = cellStart[row - 1], e = cellStart[row + 2]; s < e; s++) {
            const j = sorted[s]
            if (j === i) continue
            const rx = pos[j * 3] - x, ry = pos[j * 3 + 1] - y, rz = pos[j * 3 + 2] - z
            if (rx * rx + ry * ry + rz * rz < H2 && nc < MAX_NEIGHBORS) nbr[base + nc++] = j
          }
        }
      }
      nbrCount[i] = nc
    }
  }

  // Relaxação de densidade (Gauss-Seidel): cada partícula empurra as vizinhas conforme a pressão
  const relax = (dt) => {
    const dt2 = dt * dt
    for (let i = 0; i < count; i++) {
      const a = i * 3
      const x = pos[a], y = pos[a + 1], z = pos[a + 2]
      const base = i * MAX_NEIGHBORS
      const nc = nbrCount[i]
      let rho = 0
      let rhoNear = 0
      for (let n = 0; n < nc; n++) {
        const b = nbr[base + n] * 3
        const rx = pos[b] - x, ry = pos[b + 1] - y, rz = pos[b + 2] - z
        const r2 = rx * rx + ry * ry + rz * rz
        if (r2 >= H2) continue
        const q = 1 - Math.sqrt(r2) / H
        rho += q * q
        rhoNear += q * q * q
      }
      let P = STIFFNESS * (rho - REST_DENSITY)
      if (P < 0) P *= COHESION
      const PNear = STIFFNESS_NEAR * rhoNear
      let mx = 0, my = 0, mz = 0
      for (let n = 0; n < nc; n++) {
        const b = nbr[base + n] * 3
        const rx = pos[b] - x, ry = pos[b + 1] - y, rz = pos[b + 2] - z
        const r2 = rx * rx + ry * ry + rz * rz
        if (r2 >= H2 || r2 < 1e-12) continue
        const r = Math.sqrt(r2)
        const q = 1 - r / H
        const D = (dt2 * (P * q + PNear * q * q) * 0.5) / r
        const ux = rx * D, uy = ry * D, uz = rz * D
        pos[b] += ux
        pos[b + 1] += uy
        pos[b + 2] += uz
        mx -= ux
        my -= uy
        mz -= uz
      }
      pos[a] += mx
      pos[a + 1] += my
      pos[a + 2] += mz
    }
  }

  // Viscosidade (impulsos entre pares que se aproximam ou afastam)
  const viscosity = (dt) => {
    for (let i = 0; i < count; i++) {
      const a = i * 3
      const base = i * MAX_NEIGHBORS
      for (let n = 0, nc = nbrCount[i]; n < nc; n++) {
        const j = nbr[base + n]
        if (j < i) continue // cada par uma vez
        const b = j * 3
        const rx = pos[b] - pos[a], ry = pos[b + 1] - pos[a + 1], rz = pos[b + 2] - pos[a + 2]
        const r2 = rx * rx + ry * ry + rz * rz
        if (r2 >= H2 || r2 < 1e-12) continue
        const r = Math.sqrt(r2)
        const nx = rx / r, ny = ry / r, nz = rz / r
        const u = (vel[a] - vel[b]) * nx + (vel[a + 1] - vel[b + 1]) * ny + (vel[a + 2] - vel[b + 2]) * nz
        if (u <= 0) continue
        // Metade do impulso para cada uma (m/s)
        const I = 0.5 * dt * (1 - r / H) * (VISC_LINEAR * u + VISC_QUAD * u * u)
        const ix = nx * I, iy = ny * I, iz = nz * I
        vel[a] -= ix; vel[a + 1] -= iy; vel[a + 2] -= iz
        vel[b] += ix; vel[b + 1] += iy; vel[b + 2] += iz
      }
    }
  }

  // Cenário: chão (y = 0) com o buraco da piscina; paredes e fundo seguram a água
  const { x0, x1, z0, z1, depth } = pool
  const inFootprint = (x, z) => x > x0 && x < x1 && z > z0 && z < z1
  const collide = () => {
    for (let i = 0; i < count; i++) {
      const a = i * 3
      let x = pos[a], y = pos[a + 1], z = pos[a + 2]
      const px = prev[a], py = prev[a + 1], pz = prev[a + 2]
      // Dentro do buraco (abaixo do chão): paredes laterais e fundo
      const wasInside = inFootprint(px, pz) && py < RADIUS
      if ((inFootprint(x, z) || wasInside) && y < RADIUS) {
        if (wasInside || y < 0) {
          let hitWall = false
          if (x < x0 + RADIUS) { x = x0 + RADIUS; hitWall = true }
          if (x > x1 - RADIUS) { x = x1 - RADIUS; hitWall = true }
          if (z < z0 + RADIUS) { z = z0 + RADIUS; hitWall = true }
          if (z > z1 - RADIUS) { z = z1 - RADIUS; hitWall = true }
          if (hitWall) y += (py - y) * WALL_FRICTION
        }
        const floor = -depth + RADIUS
        if (y < floor) {
          y = floor
          x = px + (x - px) * (1 - WALL_FRICTION)
          z = pz + (z - pz) * (1 - WALL_FRICTION)
        }
      } else if (y < RADIUS) {
        // Chão seco fora da piscina
        y = RADIUS
        x = px + (x - px) * (1 - FLOOR_FRICTION)
        z = pz + (z - pz) * (1 - FLOOR_FRICTION)
      }
      pos[a] = x
      pos[a + 1] = y
      pos[a + 2] = z
    }
  }

  // Forças externas por passo (sucção, empurrão do jogador), definidas pelo jogo a cada quadro
  let attractor = null
  let pusher = null

  const applyAttractor = (dt) => {
    const t = attractor
    const k = 1 - Math.exp(-t.grip * dt)
    for (let i = 0; i < count; i++) {
      const a = i * 3
      const rx = t.x - pos[a], ry = t.y - pos[a + 1], rz = t.z - pos[a + 2]
      const d2 = rx * rx + ry * ry + rz * rz
      if (d2 > t.range * t.range || d2 < 1e-8) continue
      const d = Math.sqrt(d2)
      // Só dentro do cone à frente do bico
      const along = -(rx * t.dx + ry * t.dy + rz * t.dz) / d
      if (along < t.cosCone) continue
      // Mais forte perto do bico e no eixo do cone
      const w = (1 - d / t.range) * ((along - t.cosCone) / (1 - t.cosCone))
      const s = t.speed / d
      const kk = k * Math.min(1, w * 2.5)
      vel[a] += (rx * s - vel[a]) * kk
      vel[a + 1] += (ry * s - vel[a + 1]) * kk + GRAVITY * dt * Math.min(1, w * 4)
      vel[a + 2] += (rz * s - vel[a + 2]) * kk
    }
  }

  // Jogador: cilindro vertical que empurra a água para fora (o deslocamento vira velocidade)
  const applyPusher = () => {
    const p = pusher
    const r2max = p.radius * p.radius
    for (let i = 0; i < count; i++) {
      const a = i * 3
      const y = pos[a + 1]
      if (y < p.footY - RADIUS || y > p.footY + p.height) continue
      const dx = pos[a] - p.x, dz = pos[a + 2] - p.z
      const d2 = dx * dx + dz * dz
      if (d2 >= r2max) continue
      const d = Math.sqrt(d2)
      if (d < 1e-5) { pos[a] += p.radius; continue }
      const k = (p.radius - d) / d
      pos[a] += dx * k
      pos[a + 2] += dz * k
    }
  }

  const substep = (dt) => {
    for (let i = 0; i < count; i++) vel[i * 3 + 1] -= GRAVITY * dt
    if (attractor) applyAttractor(dt)
    for (let i = 0; i < count * 3; i++) {
      prev[i] = pos[i]
      pos[i] += vel[i] * dt
    }
    buildNeighbors()
    relax(dt)
    if (pusher) applyPusher()
    collide()
    const inv = 1 / dt
    for (let i = 0; i < count; i++) {
      const a = i * 3
      let vx = (pos[a] - prev[a]) * inv
      let vy = (pos[a + 1] - prev[a + 1]) * inv
      let vz = (pos[a + 2] - prev[a + 2]) * inv
      const s2 = vx * vx + vy * vy + vz * vz
      if (s2 > MAX_SPEED * MAX_SPEED) {
        const f = MAX_SPEED / Math.sqrt(s2)
        vx *= f; vy *= f; vz *= f
      }
      vel[a] = vx; vel[a + 1] = vy; vel[a + 2] = vz
    }
    viscosity(dt)
  }

  let acc = 0

  return {
    positions: pos,
    velocities: vel,
    get count() { return count },
    restDensity: REST_DENSITY,

    add(x, y, z, vx = 0, vy = 0, vz = 0) {
      if (count >= N) return false
      const a = count * 3
      pos[a] = x; pos[a + 1] = y; pos[a + 2] = z
      prev[a] = x; prev[a + 1] = y; prev[a + 2] = z
      vel[a] = vx; vel[a + 1] = vy; vel[a + 2] = vz
      count++
      return true
    },

    // Retira a partícula i (a última ocupa o lugar dela)
    remove(i) {
      count--
      if (i === count) return
      for (let c = 0; c < 3; c++) {
        pos[i * 3 + c] = pos[count * 3 + c]
        prev[i * 3 + c] = prev[count * 3 + c]
        vel[i * 3 + c] = vel[count * 3 + c]
      }
    },

    // Retira até `max` partículas a menos de `radius` do ponto; devolve quantas saíram
    capture(x, y, z, radius, max) {
      let taken = 0
      const r2 = radius * radius
      for (let i = count - 1; i >= 0 && taken < max; i--) {
        const a = i * 3
        const dx = pos[a] - x, dy = pos[a + 1] - y, dz = pos[a + 2] - z
        if (dx * dx + dy * dy + dz * dz < r2) {
          this.remove(i)
          taken++
        }
      }
      return taken
    },

    // Sucção: puxa a água dentro de um cone (ponta em x,y,z, direção d) para a ponta. null desliga
    setAttractor(t) { attractor = t },
    // Corpo do jogador (cilindro). null desliga
    setPusher(p) { pusher = p },

    // Avança em passos fixos
    step(dt) {
      acc = Math.min(acc + dt, SUBSTEP * MAX_SUBSTEPS)
      while (acc >= SUBSTEP) {
        substep(SUBSTEP)
        acc -= SUBSTEP
      }
    },
  }
}

// Partículas em grade preenchendo a piscina do fundo até `level`
export function fillPool(sim, pool, level) {
  const s = SPACING
  for (let y = -pool.depth + s / 2; y <= level - s / 2 + 1e-6; y += s) {
    for (let x = pool.x0 + s / 2; x <= pool.x1 - s / 2 + 1e-6; x += s) {
      for (let z = pool.z0 + s / 2; z <= pool.z1 - s / 2 + 1e-6; z += s) {
        sim.add(x, y, z)
      }
    }
  }
}
