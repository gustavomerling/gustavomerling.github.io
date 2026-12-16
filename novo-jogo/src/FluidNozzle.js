import * as THREE from 'three'

// Bico da ferramenta de fluido. Encaixa no encaixe circular da frente do corpo.
// Origem no centro do encaixe, na face da frente do corpo. O bico é reto e aponta para -Z.
// Partes: plugue de encaixe, corpo sólido, seção transparente com líquido visível,
// colares metálicos, nervuras na base e anel na ponta.
// Unidades em metros.

const BODY_COLOR = 0x5a6578
const RIM_COLOR = 0xc9d1d9
const RIB_COLOR = 0x2a2f38
const GLASS_COLOR = 0x6fb7ff
const LIQUID_COLOR = 0x2f7fd0
const TIP_COLOR = 0x12161d

const PLUG_R = 0.026 // cabe dentro do aro circular da frente (raio 0.03)
const PLUG_H = 0.012
const SHAFT_R = 0.046 // mesmo diâmetro do reservatório (TANK_R)
export const SHAFT_L = 0.11 // comprimento do bico, da face da frente até a ponta
const GLASS_START = 0.03
const GLASS_END = 0.08
const LIQUID_LEVEL = 0.06 // nível do líquido dentro do vidro

export function buildFluidNozzle() {
  const nozzle = new THREE.Group()
  nozzle.name = 'fluid-nozzle'

  // Eixo do bico em "shaft": o y local vira -Z no mundo do bico
  const shaft = new THREE.Group()
  shaft.rotation.x = -Math.PI / 2
  nozzle.add(shaft)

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
  const tipMat = new THREE.MeshStandardMaterial({
    color: TIP_COLOR,
    roughness: 0.9,
  })

  const add = (geometry, material, position, rotation) => {
    const mesh = new THREE.Mesh(geometry, material)
    if (position) mesh.position.set(...position)
    if (rotation) mesh.rotation.set(...rotation)
    shaft.add(mesh)
    return mesh
  }

  const cyl = (r, len) => new THREE.CylinderGeometry(r, r, len, 36)

  // Plugue de encaixe (y < 0, metade dentro do corpo)
  add(cyl(PLUG_R, PLUG_H), rimMat, [0, -PLUG_H / 2, 0])

  // Corpo sólido: trecho de entrada e trecho de saída
  add(cyl(SHAFT_R, GLASS_START), bodyMat, [0, GLASS_START / 2, 0])
  add(cyl(SHAFT_R, SHAFT_L - GLASS_END), bodyMat,
    [0, GLASS_END + (SHAFT_L - GLASS_END) / 2, 0])

  // Seção transparente com o líquido visível dentro
  add(cyl(SHAFT_R - 0.001, GLASS_END - GLASS_START), glassMat,
    [0, (GLASS_START + GLASS_END) / 2, 0])
  const liquidH = LIQUID_LEVEL - GLASS_START
  add(cyl(SHAFT_R - 0.006, liquidH), liquidMat,
    [0, GLASS_START + liquidH / 2, 0])

  // Colares metálicos nas duas bordas da seção transparente
  for (const y of [GLASS_START, GLASS_END]) {
    add(new THREE.TorusGeometry(SHAFT_R + 0.0005, 0.003, 12, 40), rimMat,
      [0, y, 0], [Math.PI / 2, 0, 0])
  }

  // Nervuras de pegada na base: quatro pequenas aletas radiais
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2
    const rib = add(new THREE.BoxGeometry(0.006, 0.02, 0.006), ribMat,
      [Math.cos(a) * (SHAFT_R + 0.002), 0.012, Math.sin(a) * (SHAFT_R + 0.002)])
    rib.rotation.y = -a
  }

  // Ponta: disco escuro (saída) e anel de acabamento
  add(new THREE.CircleGeometry(0.03, 32), tipMat, [0, SHAFT_L + 0.0005, 0],
    [-Math.PI / 2, 0, 0])
  add(new THREE.TorusGeometry(0.034, 0.0035, 12, 40), rimMat,
    [0, SHAFT_L, 0], [Math.PI / 2, 0, 0])

  return nozzle
}
