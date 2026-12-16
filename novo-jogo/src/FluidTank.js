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
const LIQUID_LEVEL = 0.075 // nível do líquido dentro do vidro
const WALL = 0.002

export function buildFluidTank() {
  const tank = new THREE.Group()
  tank.name = 'fluid-tank'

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

  // Seção transparente, com o líquido até o nível indicado
  add(cyl(TANK_R - WALL, GLASS_END - BASE_END), glassMat,
    [0, (BASE_END + GLASS_END) / 2, 0])
  const liquidH = LIQUID_LEVEL - BASE_END
  add(cyl(TANK_R - 0.006, liquidH), liquidMat,
    [0, BASE_END + liquidH / 2, 0])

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
