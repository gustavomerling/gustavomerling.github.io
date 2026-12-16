import * as THREE from 'three'

// Piscina do sandbox: um buraco no chão em que o jogador pode andar. A água é uma superfície
// que se mexe (ondas de fundo e ondulações ao andar dentro dela). Sem simulação de partículas
// por enquanto (ver DECISOES.md). Unidades em metros. Chão com grid branca, sem piscina por cima.

export const POOL = { x0: -3, x1: 3, z0: -9, z1: -4, depth: 1.2, waterLevel: -0.25 }

const FLOOR_HALF = 100 // metade do tamanho do chão
const GRID_STEP = 1
const GRID_Y = 0.01
const GRID_COLOR = 0xffffff
const FLOOR_COLOR = 0xc4cad3 // cinza claro, para a grid branca aparecer

const WATER_SEGMENTS = 48
const RIPPLE_MAX = 12
const RIPPLE_INTERVAL = 0.3 // segundos entre ondulações ao andar dentro da água
const RIPPLE_SPEED = 1.6 // m/s, velocidade da frente da ondulação
const RIPPLE_AMP = 0.05 // metros
const RIPPLE_LIFE = 3.5 // segundos

export const isInPool = (x, z) =>
  x >= POOL.x0 && x <= POOL.x1 && z >= POOL.z0 && z <= POOL.z1

// Altura do piso em (x, z): dentro da piscina é o fundo, fora é o chão
export function groundHeightAt(x, z) {
  return isInPool(x, z) ? -POOL.depth : 0
}

// Monta chão (com buraco), grid, paredes, fundo e água. Retorna { update(dt, probe) }
export function buildPoolArea(scene) {
  const { x0, x1, z0, z1, depth, waterLevel } = POOL
  const W = x1 - x0
  const D = z1 - z0
  const cx = (x0 + x1) / 2
  const cz = (z0 + z1) / 2

  // Chão com buraco da piscina. Na forma 2D, y = -z do mundo (o chão é girado em X)
  const shape = new THREE.Shape()
  shape.moveTo(-FLOOR_HALF, -FLOOR_HALF)
  shape.lineTo(FLOOR_HALF, -FLOOR_HALF)
  shape.lineTo(FLOOR_HALF, FLOOR_HALF)
  shape.lineTo(-FLOOR_HALF, FLOOR_HALF)
  shape.closePath()
  const hole = new THREE.Path()
  hole.moveTo(x0, -z0)
  hole.lineTo(x1, -z0)
  hole.lineTo(x1, -z1)
  hole.lineTo(x0, -z1)
  hole.closePath()
  shape.holes.push(hole)
  const floor = new THREE.Mesh(
    new THREE.ShapeGeometry(shape),
    new THREE.MeshStandardMaterial({ color: FLOOR_COLOR, roughness: 0.9 }),
  )
  floor.rotation.x = -Math.PI / 2
  scene.add(floor)

  // Grid branca de 1 m. As linhas são cortadas onde passam pela piscina
  const H = FLOOR_HALF
  const gridPoints = []
  const seg = (ax, az, bx, bz) => gridPoints.push(ax, GRID_Y, az, bx, GRID_Y, bz)
  for (let c = -H; c <= H; c += GRID_STEP) {
    // Linha ao longo de X, em z = c
    if (c >= z0 && c <= z1) {
      seg(-H, c, x0, c)
      seg(x1, c, H, c)
    } else {
      seg(-H, c, H, c)
    }
    // Linha ao longo de Z, em x = c
    if (c >= x0 && c <= x1) {
      seg(c, -H, c, z0)
      seg(c, z1, c, H)
    } else {
      seg(c, -H, c, H)
    }
  }
  const gridGeometry = new THREE.BufferGeometry()
  gridGeometry.setAttribute('position', new THREE.Float32BufferAttribute(gridPoints, 3))
  scene.add(new THREE.LineSegments(gridGeometry, new THREE.LineBasicMaterial({ color: GRID_COLOR })))

  // Paredes e fundo da piscina (dos dois lados, para aparecer de qualquer ângulo)
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x8fc3d6, roughness: 0.5, side: THREE.DoubleSide })
  const bottomMat = new THREE.MeshStandardMaterial({ color: 0x5f9fb8, roughness: 0.6, side: THREE.DoubleSide })
  const wall = (w, rotY, x, z) => {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, depth), wallMat)
    mesh.position.set(x, -depth / 2, z)
    mesh.rotation.y = rotY
    scene.add(mesh)
  }
  wall(D, Math.PI / 2, x0, cz)
  wall(D, Math.PI / 2, x1, cz)
  wall(W, 0, cx, z0)
  wall(W, 0, cx, z1)
  const bottom = new THREE.Mesh(new THREE.PlaneGeometry(W, D), bottomMat)
  bottom.rotation.x = -Math.PI / 2
  bottom.position.set(cx, -depth, cz)
  scene.add(bottom)

  // Água: superfície com vértices deslocados a cada quadro (ondas e ondulações)
  const waterGeometry = new THREE.PlaneGeometry(W, D, WATER_SEGMENTS, WATER_SEGMENTS)
  waterGeometry.rotateX(-Math.PI / 2)
  const position = waterGeometry.attributes.position
  position.setUsage(THREE.DynamicDrawUsage)
  const count = position.count
  // Posição de repouso de cada vértice (x e z locais; y é recalculado)
  const base = new Float32Array(count * 2)
  for (let i = 0; i < count; i++) {
    base[i * 2] = position.getX(i)
    base[i * 2 + 1] = position.getZ(i)
  }
  const waterMaterial = new THREE.MeshStandardMaterial({
    color: 0x2f8fd0,
    roughness: 0.15,
    metalness: 0,
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
    depthWrite: false,
  })
  const water = new THREE.Mesh(waterGeometry, waterMaterial)
  water.position.set(cx, waterLevel, cz)
  scene.add(water)

  // Ondulações ativas (posição no mundo e idade em segundos)
  const ripples = []
  let time = 0
  let sinceRipple = RIPPLE_INTERVAL

  // Altura da água em (x, z) do mundo: ondas de fundo mais as ondulações
  const heightAt = (x, z) => {
    let h = 0.02 * Math.sin(x * 1.3 + time * 1.1)
      + 0.015 * Math.sin(z * 1.7 - time * 0.9)
      + 0.01 * Math.sin((x + z) * 2.1 + time * 1.6)
    for (const r of ripples) {
      const front = Math.hypot(x - r.x, z - r.z) - RIPPLE_SPEED * r.age
      h += RIPPLE_AMP * Math.exp(-r.age * 1.2) * Math.exp(-front * front * 10) * Math.cos(front * 14)
    }
    return h
  }

  return {
    // probe: { x, z, moving } do jogador. Ao andar dentro da água, solta ondulações
    update(dt, probe) {
      time += dt
      for (const r of ripples) r.age += dt
      while (ripples.length && ripples[0].age > RIPPLE_LIFE) ripples.shift()

      sinceRipple += dt
      if (probe && probe.moving && isInPool(probe.x, probe.z) && sinceRipple >= RIPPLE_INTERVAL) {
        sinceRipple = 0
        ripples.push({ x: probe.x, z: probe.z, age: 0 })
        if (ripples.length > RIPPLE_MAX) ripples.shift()
      }

      for (let i = 0; i < count; i++) {
        position.setY(i, heightAt(base[i * 2] + cx, base[i * 2 + 1] + cz))
      }
      position.needsUpdate = true
      waterGeometry.computeVertexNormals()
    },
  }
}
