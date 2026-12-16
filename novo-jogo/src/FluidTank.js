import * as THREE from 'three'

// Reservatório de líquido da ferramenta de fluido. Encaixa no encaixe circular de cima.
// Origem na face de cima do corpo (centro do encaixe). Cresce para cima (+Y).
// Reto, no mesmo estilo do bico: plugue de encaixe, base sólida com nervuras,
// seção transparente com o nível do líquido visível, colares metálicos e tampa com bocal.
// Unidades em metros.

const BODY_COLOR = 0x5a6578
const RIM_COLOR = 0xc9d1d9
const RIB_COLOR = 0x2a2f38
const GLASS_COLOR = 0x6fb7ff
const LIQUID_COLOR = 0x2f7fd0
const PORT_COLOR = 0x12161d

const PLUG_R = 0.041 // cabe dentro do aro circular de cima (raio 0.045)
const PLUG_H = 0.008
const TANK_R = 0.046
const TANK_H = 0.14
const BASE_END = 0.03 // fim da base sólida
const GLASS_END = 0.11 // fim da seção transparente
const LIQUID_LEVEL = 0.075 // nível inicial do líquido (com o tanque na vertical)
export const TANK_LEVEL_MAX = GLASS_END // nível máximo: topo da seção transparente
export const TANK_LEVEL_MIN = BASE_END // nível mínimo: tanque vazio (fim da base sólida)
const WALL = 0.002
const LIQUID_R = TANK_R - 0.006
const LIQUID_SEGMENTS = 48

const UP = new THREE.Vector3(0, 1, 0)

export function buildFluidTank() {
  const tank = new THREE.Group()
  tank.name = 'fluid-tank'
  // Altura do líquido no eixo do tanque (m). Sobe ao sugar água (ver Game.jsx)
  tank.userData.level = LIQUID_LEVEL

  const bodyMat = new THREE.MeshStandardMaterial({
    color: BODY_COLOR,
    metalness: 0.5,
    roughness: 0.4,
  })
  const rimMat = new THREE.MeshStandardMaterial({
    color: RIM_COLOR,
    metalness: 0.7,
    roughness: 0.3,
  })
  const ribMat = new THREE.MeshStandardMaterial({
    color: RIB_COLOR,
    roughness: 0.8,
  })
  const glassMat = new THREE.MeshStandardMaterial({
    color: GLASS_COLOR,
    transparent: true,
    opacity: 0.25,
    roughness: 0.05,
    metalness: 0,
    depthWrite: false,
  })
  const liquidMat = new THREE.MeshStandardMaterial({
    color: LIQUID_COLOR,
    emissive: LIQUID_COLOR,
    emissiveIntensity: 0.6,
    roughness: 0.2,
    side: THREE.DoubleSide,
  })
  const portMat = new THREE.MeshStandardMaterial({
    color: PORT_COLOR,
    roughness: 0.9,
  })

  const add = (geometry, material, position, rotation) => {
    const mesh = new THREE.Mesh(geometry, material)
    if (position) mesh.position.set(...position)
    if (rotation) mesh.rotation.set(...rotation)
    tank.add(mesh)
    return mesh
  }

  const cyl = (r, len) => new THREE.CylinderGeometry(r, r, len, 48)

  // Plugue de encaixe (y < 0, metade dentro do corpo)
  add(cyl(PLUG_R, PLUG_H), rimMat, [0, -PLUG_H / 2, 0])

  // Base sólida
  add(cyl(TANK_R, BASE_END), bodyMat, [0, BASE_END / 2, 0])

  // Seção transparente
  add(cyl(TANK_R - WALL, GLASS_END - BASE_END), glassMat,
    [0, (BASE_END + GLASS_END) / 2, 0])

  // Líquido: malha recalculada a cada quadro (ver levelFluidTank)
  tank.userData.liquid = buildLiquidMesh(liquidMat)
  tank.add(tank.userData.liquid)

  // Tampa sólida
  add(cyl(TANK_R, TANK_H - GLASS_END), bodyMat,
    [0, GLASS_END + (TANK_H - GLASS_END) / 2, 0])

  // Colares metálicos nas bordas da seção transparente
  for (const y of [BASE_END, GLASS_END]) {
    add(new THREE.TorusGeometry(TANK_R + 0.0005, 0.003, 12, 48), rimMat,
      [0, y, 0], [Math.PI / 2, 0, 0])
  }

  // Nervuras de pegada na base: quatro aletas radiais
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2
    const rib = add(new THREE.BoxGeometry(0.006, 0.02, 0.006), ribMat,
      [Math.cos(a) * (TANK_R + 0.002), 0.012, Math.sin(a) * (TANK_R + 0.002)])
    rib.rotation.y = -a
  }

  // Tampa: bocal escuro de abastecimento e anel de acabamento
  add(new THREE.CircleGeometry(0.018, 32), portMat, [0, TANK_H + 0.0005, 0],
    [-Math.PI / 2, 0, 0])
  add(new THREE.TorusGeometry(0.02, 0.0035, 12, 40), rimMat,
    [0, TANK_H, 0], [Math.PI / 2, 0, 0])

  return tank
}

// Malha do líquido: paredes, face de corte (superfície) e base. Tamanho fixo, reescrita a cada quadro.
// Por segmento: 2 triângulos de parede (6 vértices), 1 de corte (3) e 1 de base (3) = 12 vértices
function buildLiquidMesh(material) {
  const count = LIQUID_SEGMENTS * 12
  const geometry = new THREE.BufferGeometry()
  const position = new THREE.BufferAttribute(new Float32Array(count * 3), 3)
  const normal = new THREE.BufferAttribute(new Float32Array(count * 3), 3)
  position.setUsage(THREE.DynamicDrawUsage)
  normal.setUsage(THREE.DynamicDrawUsage)
  geometry.setAttribute('position', position)
  geometry.setAttribute('normal', normal)
  const mesh = new THREE.Mesh(geometry, material)
  mesh.frustumCulled = false
  return mesh
}

const _n = new THREE.Vector3()
const _inv = new THREE.Matrix4()

// Superfície do líquido na horizontal do mundo (ou inclinada, se surfaceUp for passado: normal no mundo).
// Recalcula o volume (cilindro cortado pelo plano) com a orientação atual do tanque.
// Chamar a cada quadro, depois de mover a ferramenta.
export function levelFluidTank(tank, surfaceUp = UP) {
  tank.updateWorldMatrix(true, false)
  const mesh = tank.userData.liquid
  const pos = mesh.geometry.attributes.position.array
  const nor = mesh.geometry.attributes.normal.array

  // Normal da superfície (padrão: "para cima" do mundo), em coordenadas do tanque
  _inv.copy(tank.matrixWorld).invert()
  _n.copy(surfaceUp).transformDirection(_inv)
  const ny = _n.y
  const nx = _n.x
  const nz = _n.z
  const R = LIQUID_R
  const level = tank.userData.level

  // Altura do corte em cada ângulo: a superfície está em n·p = ny·level
  const cut = new Float32Array(LIQUID_SEGMENTS + 1)
  const far = ny >= 0 ? BASE_END : GLASS_END // extremidade oposta ao corte
  for (let i = 0; i <= LIQUID_SEGMENTS; i++) {
    const a = (i / LIQUID_SEGMENTS) * Math.PI * 2
    const g = ny * level - R * (nx * Math.cos(a) + nz * Math.sin(a))
    let h
    if (Math.abs(ny) < 1e-4) h = g >= 0 ? GLASS_END : BASE_END
    else h = Math.min(GLASS_END, Math.max(BASE_END, g / ny))
    cut[i] = h
  }

  let k = 0
  const put = (x, y, z, nx2, ny2, nz2) => {
    pos[k * 3] = x
    pos[k * 3 + 1] = y
    pos[k * 3 + 2] = z
    nor[k * 3] = nx2
    nor[k * 3 + 1] = ny2
    nor[k * 3 + 2] = nz2
    k++
  }
  const rimX = (i) => R * Math.cos((i / LIQUID_SEGMENTS) * Math.PI * 2)
  const rimZ = (i) => R * Math.sin((i / LIQUID_SEGMENTS) * Math.PI * 2)
  const radX = (i) => Math.cos((i / LIQUID_SEGMENTS) * Math.PI * 2)
  const radZ = (i) => Math.sin((i / LIQUID_SEGMENTS) * Math.PI * 2)

  // No eixo, o plano passa pelo nível do líquido (o centro da face de corte)
  const centerY = level

  for (let i = 0; i < LIQUID_SEGMENTS; i++) {
    const j = i + 1
    // Parede: do fim oposto até o corte
    const ax = rimX(i), az = rimZ(i), bx = rimX(j), bz = rimZ(j)
    const nA = [radX(i), 0, radZ(i)], nB = [radX(j), 0, radZ(j)]
    put(ax, far, az, ...nA)
    put(bx, far, bz, ...nB)
    put(bx, cut[j], bz, ...nB)
    put(ax, far, az, ...nA)
    put(bx, cut[j], bz, ...nB)
    put(ax, cut[i], az, ...nA)
    // Face de corte (a superfície, normal para cima do mundo)
    put(0, centerY, 0, _n.x, _n.y, _n.z)
    put(ax, cut[i], az, _n.x, _n.y, _n.z)
    put(bx, cut[j], bz, _n.x, _n.y, _n.z)
    // Base (normal para baixo do mundo)
    put(0, far, 0, -_n.x, -_n.y, -_n.z)
    put(bx, far, bz, -_n.x, -_n.y, -_n.z)
    put(ax, far, az, -_n.x, -_n.y, -_n.z)
  }

  mesh.geometry.attributes.position.needsUpdate = true
  mesh.geometry.attributes.normal.needsUpdate = true
}
