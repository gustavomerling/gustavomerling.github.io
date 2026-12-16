import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { buildFluidHandle } from './FluidHandle.js'
import { buildFluidTank } from './FluidTank.js'
import { buildFluidNozzle } from './FluidNozzle.js'

// Corpo da ferramenta de fluido (a "arma" do MVP), montado por partes.
// Corpo quadrado com arestas arredondadas e três encaixes:
// - topo: encaixe circular (para o tanque)
// - base: encaixe quadrado (para o punho)
// - frente: encaixe circular (para o bico)
// Detalhes: 2 knobs e 2 switches na lateral esquerda, 1 saída de ar em cada
// lateral, e a tela LCD na traseira com atalhos e 3 botões embaixo.
// Origem no centro do corpo; a frente aponta para -Z. Unidades em metros.

const BODY_COLOR = 0x5a6578
const RIM_COLOR = 0xc9d1d9
const RECESS_COLOR = 0x12161d
const GLOW_COLOR = 0x4a9eff
const KNOB_CAP_COLOR = 0xf2f4f6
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

// Sólido de revolução a partir de um perfil [raio, altura] (eixo em +Y).
// Usado para peças com bordas arredondadas (knobs e botões).
function revolve(profile, segments = 32) {
  return new THREE.LatheGeometry(
    profile.map(([r, y]) => new THREE.Vector2(r, y)),
    segments,
  )
}

// Knob: base redonda com borda arredondada, corpo cônico e tampa branca.
// Altura total ~0.0131 m, eixo em +Y.
const KNOB_BODY = revolve([
  [0, 0], [0.0132, 0], [0.0140, 0.0008], [0.0136, 0.0020],
  [0.0112, 0.0046], [0.0100, 0.0086], [0.0094, 0.0100],
  [0.0084, 0.0106], [0, 0.0106],
])
const KNOB_CAP = revolve([
  [0, 0], [0.0084, 0], [0.0088, 0.0007], [0.0084, 0.0016],
  [0.0068, 0.0024], [0, 0.0026],
])

// Botão da traseira: topo levemente abaulado, borda arredondada. Eixo em +Y.
const REAR_BUTTON = revolve([
  [0, 0], [0.0062, 0], [0.0066, 0.0006], [0.0064, 0.0016],
  [0.0054, 0.0024], [0, 0.0027],
])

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
  const capMat = new THREE.MeshStandardMaterial({
    color: KNOB_CAP_COLOR,
    roughness: 0.35,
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

  const add = (geometry, material, position, rotation, parent = tool) => {
    const mesh = new THREE.Mesh(geometry, material)
    if (position) mesh.position.set(...position)
    if (rotation) mesh.rotation.set(...rotation)
    parent.add(mesh)
    return mesh
  }

  // Corpo quadrado com arestas arredondadas
  add(new RoundedBoxGeometry(BODY_W, BODY_H, BODY_D, 4, EDGE_RADIUS), bodyMat, [0, 0, 0])

  // Luz de estado no topo, à frente do encaixe circular
  add(new THREE.SphereGeometry(0.008, 16, 12), glowMat,
    [0, BODY_H / 2 - 0.002, -0.085])

  // Encaixe circular no topo: aro + fundo escuro
  const topY = BODY_H / 2 + EPS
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

  // Lateral esquerda (ferramenta usada com a mão direita): 2 switches e 2 knobs
  const LEFT_X = -(BODY_W / 2)

  // Um knob embaixo de cada switch (mesmas posições em z)
  const KNOB_Z = [-0.075, -0.025]
  const KNOB_Y = -0.01
  for (const z of KNOB_Z) {
    const knob = new THREE.Group()
    knob.position.set(LEFT_X, KNOB_Y, z)
    knob.rotation.set(0, 0, Math.PI / 2) // eixo do knob aponta para fora (-X)
    tool.add(knob)
    add(KNOB_BODY, recessMat, [0, 0, 0], null, knob) // base + corpo cônico
    add(KNOB_CAP, capMat, [0, 0.0091, 0], null, knob) // tampa branca, afundada no corpo
    add(new THREE.BoxGeometry(0.0016, 0.0008, 0.0055), recessMat,
      [0, 0.0119, 0.0022], null, knob) // marca indicadora
  }

  // Switches de luz (como a tomada da referência): placa rente à face e
  // tecla retangular saindo do centro, levemente inclinada
  for (const z of [-0.075, -0.025]) {
    const y = 0.03
    add(new RoundedBoxGeometry(0.002, 0.016, 0.02, 2, 0.0008), rimMat,
      [LEFT_X - 0.0005, y, z])
    add(new RoundedBoxGeometry(0.0045, 0.0095, 0.0095, 3, 0.0016), capMat,
      [LEFT_X - 0.0015, y, z], [0, 0, -0.2])
  }

  // Saídas de ar laterais: uma em cada lado, com 80% da altura do corpo.
  // Fenda escura rente à lateral, com lâminas finas no mesmo plano.
  const VENT_Z = 0.065
  const VENT_H = BODY_H * 0.8
  const SLATS = 8
  const SLAT_STEP = VENT_H / (SLATS + 1)
  for (const side of [-1, 1]) {
    const sx = side * (BODY_W / 2 + EPS)
    const rot = [0, side * Math.PI / 2, 0]
    add(new THREE.PlaneGeometry(0.066, VENT_H), recessMat, [sx, 0, VENT_Z], rot)
    for (let i = 0; i < SLATS; i++) {
      add(new THREE.PlaneGeometry(0.06, 0.0022), bodyMat,
        [side * (BODY_W / 2 + EPS + 0.0005),
          -VENT_H / 2 + SLAT_STEP * (i + 1), VENT_Z], rot)
    }
  }

  // Traseira (+z): tela LCD com aro, barra de status (hora) e 4 atalhos em blocos
  const rearZ = BODY_D / 2 + EPS
  add(new THREE.PlaneGeometry(0.086, 0.056), rimMat, [0, 0.02, rearZ])
  add(new THREE.PlaneGeometry(0.07, 0.042), lcdMat, [0, 0.02, rearZ + 0.001])
  // barra de status no topo da tela
  add(new THREE.PlaneGeometry(0.058, 0.0055), lcdBarMat,
    [0, 0.02 + 0.0145, rearZ + 0.002])
  // 4 atalhos em grade 2x2
  for (const [x, y] of [[-0.0165, 0.0005], [0.0165, 0.0005], [-0.0165, -0.0135], [0.0165, -0.0135]]) {
    add(new THREE.PlaneGeometry(0.028, 0.0115), lcdBarMat,
      [x, 0.02 + y, rearZ + 0.002])
  }

  // Três botões analógicos embaixo da tela: aro escuro fino + topo arredondado
  // (o do meio em laranja)
  const BUTTON_Y = -0.03
  for (const [x, mat] of [[-0.03, capMat], [0, accentMat], [0.03, capMat]]) {
    add(new THREE.CylinderGeometry(0.0085, 0.0085, 0.0015, 32), recessMat,
      [x, BUTTON_Y, rearZ + 0.0008], [Math.PI / 2, 0, 0])
    add(REAR_BUTTON, mat, [x, BUTTON_Y, rearZ + 0.0015], [Math.PI / 2, 0, 0])
  }

  // Topo, atrás do reservatório: grade de saída de ar com fendas
  add(new THREE.PlaneGeometry(0.054, 0.024), rimMat,
    [0, topY, 0.1], [-Math.PI / 2, 0, 0])
  add(new THREE.PlaneGeometry(0.048, 0.018), recessMat,
    [0, topY + 0.0004, 0.1], [-Math.PI / 2, 0, 0])
  for (let i = 0; i < 4; i++) {
    add(new THREE.BoxGeometry(0.04, 0.002, 0.0028), bodyMat,
      [0, topY + 0.0012, 0.0915 + i * 0.0055])
  }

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
