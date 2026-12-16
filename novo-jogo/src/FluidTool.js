import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { buildFluidHandle } from './FluidHandle.js'
import { buildFluidTank } from './FluidTank.js'
import { buildFluidNozzle } from './FluidNozzle.js'

// Corpo da ferramenta de fluido (a "arma" do MVP), montado por partes.
// Corpo quadrado com arestas arredondadas e detalhes, com três encaixes:
// - topo: encaixe circular (para o tanque)
// - base: encaixe quadrado (para o punho)
// - frente: encaixe circular (para o bico)
// Origem no centro do corpo; a frente aponta para -Z. Unidades em metros.

const BODY_COLOR = 0x5a6578
const RIM_COLOR = 0xc9d1d9
const RECESS_COLOR = 0x12161d
const GLOW_COLOR = 0x4a9eff
const LCD_COLOR = 0x2f7fd0
const LCD_BAR_COLOR = 0x9fd4ff
const ACCENT_COLOR = 0xff5a1f // laranja, mesmo acento do gatilho

const BODY_W = 0.12 // x
const BODY_H = 0.13 // y
const BODY_D = 0.24 // z (frente em -z)

const TOP_SOCKET_R = 0.045
const TOP_SOCKET_Z = 0.03 // deslocado para trás, como o tanque
const BOTTOM_SOCKET_S = 0.06 // lado do encaixe quadrado
const BOTTOM_SOCKET_Z = 0.03
const FRONT_SOCKET_R = 0.03

const EDGE_RADIUS = 0.008 // arredondamento das arestas (menor que a folga do aro de cima)
const EPS = 0.0015 // distância para não brigar com a face (z-fighting)

export function buildFluidTool() {
  const tool = new THREE.Group()
  tool.name = 'fluid-tool'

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
  const recessMat = new THREE.MeshStandardMaterial({
    color: RECESS_COLOR,
    roughness: 0.9,
  })
  const accentMat = new THREE.MeshStandardMaterial({
    color: ACCENT_COLOR,
    roughness: 0.4,
  })
  const glowMat = new THREE.MeshStandardMaterial({
    color: GLOW_COLOR,
    emissive: GLOW_COLOR,
    emissiveIntensity: 1.6,
    roughness: 0.2,
  })
  const lcdMat = new THREE.MeshStandardMaterial({
    color: 0x0b1f33,
    emissive: LCD_COLOR,
    emissiveIntensity: 0.9,
    roughness: 0.4,
  })
  const lcdBarMat = new THREE.MeshStandardMaterial({
    color: LCD_BAR_COLOR,
    emissive: LCD_BAR_COLOR,
    emissiveIntensity: 1.2,
    roughness: 0.3,
  })

  const add = (geometry, material, position, rotation) => {
    const mesh = new THREE.Mesh(geometry, material)
    if (position) mesh.position.set(...position)
    if (rotation) mesh.rotation.set(...rotation)
    tool.add(mesh)
    return mesh
  }

  // Corpo quadrado com arestas arredondadas
  add(new RoundedBoxGeometry(BODY_W, BODY_H, BODY_D, 4, EDGE_RADIUS), bodyMat, [0, 0, 0])

  // Ranhuras de ventilação nas duas laterais (com aro fino)
  for (const side of [-1, 1]) {
    const sx = side * (BODY_W / 2)
    add(new THREE.BoxGeometry(0.0015, 0.058, 0.09), rimMat,
      [sx + side * 0.0005, 0, 0.05])
    for (const y of [0.025, 0.0, -0.025]) {
      add(new THREE.BoxGeometry(0.004, 0.006, 0.08), recessMat,
        [side * (BODY_W / 2 + 0.001), y, 0.05])
    }
  }

  // Controles todos na lateral esquerda (ferramenta usada com a mão direita)
  const LEFT_X = -(BODY_W / 2)

  // Botões circulares: aro metálico, tampa e marca central
  const buttons = [
    { y: -0.02, r: 0.009, accent: false },
    { y: -0.04, r: 0.008, accent: true },
  ]
  for (const b of buttons) {
    const z = -0.04
    add(new THREE.CylinderGeometry(b.r + 0.003, b.r + 0.003, 0.004, 24), rimMat,
      [LEFT_X - 0.002, b.y, z], [0, 0, Math.PI / 2])
    add(new THREE.CylinderGeometry(b.r, b.r, 0.01, 24), b.accent ? accentMat : rimMat,
      [LEFT_X - 0.005, b.y, z], [0, 0, Math.PI / 2])
    add(new THREE.CylinderGeometry(b.r * 0.35, b.r * 0.35, 0.003, 16), recessMat,
      [LEFT_X - 0.0105, b.y, z], [0, 0, Math.PI / 2])
  }

  // Dois switches (chave de duas posições) com base, pinos de fim de curso,
  // alavanca e LED de estado
  for (const [i, y] of [[0, 0.035], [1, -0.005]]) {
    const z = -0.075
    add(new THREE.BoxGeometry(0.008, 0.018, 0.026), recessMat,
      [LEFT_X - 0.003, y, z])
    // pinos de fim de curso (em cima e embaixo da base)
    add(new THREE.BoxGeometry(0.0035, 0.003, 0.004), rimMat,
      [LEFT_X - 0.0045, y + 0.0105, z])
    add(new THREE.BoxGeometry(0.0035, 0.003, 0.004), rimMat,
      [LEFT_X - 0.0045, y - 0.0105, z])
    // alavanca, inclinada (alterna entre as duas posições do switch)
    add(new THREE.BoxGeometry(0.006, 0.007, 0.014), i === 0 ? accentMat : rimMat,
      [LEFT_X - 0.008, y + 0.004, z], [0.5, 0, 0])
    // pino de pivô da alavanca
    add(new THREE.CylinderGeometry(0.0022, 0.0022, 0.009, 12), rimMat,
      [LEFT_X - 0.0075, y + 0.004, z], [0, 0, Math.PI / 2])
    // LED de estado acima do switch
    add(new THREE.SphereGeometry(0.0025, 12, 8), glowMat,
      [LEFT_X - 0.002, y + 0.0125, z - 0.012])
  }

  // Traseira (+z): tela LCD com aro, linhas de varredura e barras de nível
  const rearZ = BODY_D / 2 + EPS
  add(new THREE.PlaneGeometry(0.086, 0.056), rimMat, [0, 0.02, rearZ])
  add(new THREE.PlaneGeometry(0.07, 0.042), lcdMat, [0, 0.02, rearZ + 0.001])
  for (let i = 0; i < 6; i++) {
    add(new THREE.PlaneGeometry(0.07, 0.0012), recessMat,
      [0, 0.02 - 0.016 + i * 0.0064, rearZ + 0.0015])
  }
  for (let i = 0; i < 4; i++) {
    add(new THREE.PlaneGeometry(0.0075, 0.0085), lcdBarMat,
      [-0.027 + i * 0.0105, 0.0055, rearZ + 0.002])
  }

  // Traseira: grade de saída de ar quente, embaixo (aro, fundo e fendas)
  add(new THREE.PlaneGeometry(0.078, 0.036), rimMat, [0, -0.037, rearZ])
  add(new THREE.PlaneGeometry(0.07, 0.03), recessMat, [0, -0.037, rearZ + 0.0007])
  for (let i = 0; i < 6; i++) {
    add(new THREE.BoxGeometry(0.06, 0.0028, 0.003), bodyMat,
      [0, -0.022 - i * 0.0056, rearZ + 0.0015])
  }

  // Topo, atrás do reservatório: grade de saída de ar com fendas
  const topY = BODY_H / 2 + EPS
  add(new THREE.PlaneGeometry(0.054, 0.024), rimMat,
    [0, topY, 0.1], [-Math.PI / 2, 0, 0])
  add(new THREE.PlaneGeometry(0.048, 0.018), recessMat,
    [0, topY + 0.0004, 0.1], [-Math.PI / 2, 0, 0])
  for (let i = 0; i < 4; i++) {
    add(new THREE.BoxGeometry(0.04, 0.002, 0.0028), bodyMat,
      [0, topY + 0.0012, 0.0915 + i * 0.0055])
  }

  // Luz de estado no topo, à frente do encaixe circular
  add(new THREE.SphereGeometry(0.008, 16, 12), glowMat,
    [0, BODY_H / 2 - 0.002, -0.085])

  // Encaixe circular no topo: aro + fundo escuro
  add(new THREE.RingGeometry(TOP_SOCKET_R, TOP_SOCKET_R + 0.006, 48), rimMat,
    [0, topY, TOP_SOCKET_Z], [-Math.PI / 2, 0, 0])
  add(new THREE.CircleGeometry(TOP_SOCKET_R, 48), recessMat,
    [0, topY - 0.0005, TOP_SOCKET_Z], [-Math.PI / 2, 0, 0])

  // Encaixe quadrado embaixo: aro + fundo escuro
  const bottomY = -BODY_H / 2 - EPS
  add(new THREE.PlaneGeometry(BOTTOM_SOCKET_S + 0.012, BOTTOM_SOCKET_S + 0.012), rimMat,
    [0, bottomY, BOTTOM_SOCKET_Z], [Math.PI / 2, 0, 0])
  add(new THREE.PlaneGeometry(BOTTOM_SOCKET_S, BOTTOM_SOCKET_S), recessMat,
    [0, bottomY - 0.0005, BOTTOM_SOCKET_Z], [Math.PI / 2, 0, 0])

  // Encaixe circular na frente: aro + fundo escuro (face em -Z)
  const frontZ = -BODY_D / 2 - EPS
  add(new THREE.RingGeometry(FRONT_SOCKET_R, FRONT_SOCKET_R + 0.005, 40), rimMat,
    [0, 0, frontZ], [0, Math.PI, 0])
  add(new THREE.CircleGeometry(FRONT_SOCKET_R, 40), recessMat,
    [0, 0, frontZ + 0.0005], [0, Math.PI, 0])

  // Reservatório preso ao encaixe circular de cima (origem na face de cima)
  const tank = buildFluidTank()
  tank.position.set(0, BODY_H / 2, TOP_SOCKET_Z)
  tool.add(tank)

  // Bico preso ao encaixe circular da frente (origem na face da frente)
  const nozzle = buildFluidNozzle()
  nozzle.position.set(0, 0, -BODY_D / 2)
  tool.add(nozzle)

  // Punho preso ao encaixe quadrado de baixo
  const handleSocket = new THREE.Vector3(0, -BODY_H / 2, BOTTOM_SOCKET_Z)
  const handle = buildFluidHandle()
  handle.position.copy(handleSocket)
  tool.add(handle)

  // Pontos de encaixe nomeados, para as próximas partes se prenderem neles
  tool.userData.sockets = {
    top: new THREE.Vector3(0, BODY_H / 2, TOP_SOCKET_Z),
    bottom: new THREE.Vector3(0, -BODY_H / 2, BOTTOM_SOCKET_Z),
    front: new THREE.Vector3(0, 0, -BODY_D / 2),
  }

  return tool
}
