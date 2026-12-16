import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { buildFluidHandle } from './FluidHandle.js'
import { buildFluidTank } from './FluidTank.js'
import { buildFluidNozzle } from './FluidNozzle.js'
import { buildFluidScreen } from './FluidScreen.js'

// Corpo da ferramenta de fluido (a "arma" do MVP), montado por partes.
// Corpo quadrado com arestas arredondadas e três encaixes:
// - topo: encaixe circular (para o tanque)
// - base: encaixe quadrado (para o punho)
// - frente: encaixe circular (para o bico)
// Detalhes: 2 knobs e 2 switches na lateral esquerda, 1 saída de ar em cada
// lateral, e a tela LCD na traseira (sistema básico, ver FluidScreen.js) com 3 botões embaixo.
// Knobs, switches e botões têm LED e rótulo de placeholder (texto provisório).
// Origem no centro do corpo; a frente aponta para -Z. Unidades em metros.

const BODY_COLOR = 0x5a6578
const RIM_COLOR = 0xc9d1d9
const RECESS_COLOR = 0x12161d
const GLOW_COLOR = 0x4a9eff
const KNOB_CAP_COLOR = 0xf2f4f6
const PAD_COLOR = 0x111418 // controle da traseira: preto/escuro

// Intensidade de emissão dos LEDs: acesos e apagados (o visualizador alterna)
export const LED_ON = 1.6
export const LED_OFF = 0.15

// Knobs: 13 posições (0 a 12) em arco de 300°. A marca começa apontando para 0.
export const KNOB_POSITIONS = 13
export const KNOB_STEP = ((300 / (KNOB_POSITIONS - 1)) * Math.PI) / 180
export const KNOB_ZERO_ANGLE = (240 * Math.PI) / 180 // rotação do spin para a posição 0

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

// Retângulo de cantos arredondados no plano XY, centrado na origem
function roundedRectShape(w, h, r) {
  const x = -w / 2
  const y = -h / 2
  const shape = new THREE.Shape()
  shape.moveTo(x + r, y)
  shape.lineTo(x + w - r, y)
  shape.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false)
  shape.lineTo(x + w, y + h - r)
  shape.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false)
  shape.lineTo(x + r, y + h)
  shape.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false)
  shape.lineTo(x, y + r)
  shape.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false)
  return shape
}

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

// Botão OK do controle da traseira: topo levemente abaulado, borda arredondada.
// Eixo em +Z (já girado), para o rótulo e a face ficarem voltados para a traseira.
const REAR_BUTTON = revolve([
  [0, 0], [0.0048, 0], [0.0051, 0.0005], [0.0049, 0.0013],
  [0.0042, 0.0019], [0, 0.0022],
])
REAR_BUTTON.rotateX(Math.PI / 2)

// Setor de anel (raio interno a externo) entre os ângulos a0 e a1 no plano XY,
// extrudado em +Z com borda suave. Visto da traseira: +X direita, +Y cima.
function annularSectorGeometry(rIn, rOut, a0, a1) {
  const shape = new THREE.Shape()
  shape.moveTo(rOut * Math.cos(a0), rOut * Math.sin(a0))
  shape.absarc(0, 0, rOut, a0, a1, false)
  shape.lineTo(rIn * Math.cos(a1), rIn * Math.sin(a1))
  shape.absarc(0, 0, rIn, a1, a0, true)
  shape.closePath()
  return new THREE.ExtrudeGeometry(shape, {
    depth: 0.001,
    bevelEnabled: true,
    bevelThickness: 0.0003,
    bevelSize: 0.0003,
    bevelSegments: 2,
    curveSegments: 24,
  })
}

// Seta (triângulo apontando para cima; o chamador gira) em canvas, sobre plano transparente.
function buildArrowIcon(size) {
  const canvas = document.createElement('canvas')
  canvas.width = 128
  canvas.height = 128
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = LABEL_COLOR
  ctx.beginPath()
  ctx.moveTo(64, 22)
  ctx.lineTo(112, 104)
  ctx.lineTo(16, 104)
  ctx.closePath()
  ctx.fill()
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  const material = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
  })
  return new THREE.Mesh(new THREE.PlaneGeometry(size, size), material)
}

// Rótulo de placeholder: texto claro desenhado num canvas, sobre plano transparente.
// Largura e altura em metros; o texto é só provisório.
const LABEL_COLOR = '#e6ecf2'
function buildLabel(text, width, height) {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = Math.round((512 * height) / width)
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = LABEL_COLOR
  ctx.font = `bold ${Math.round(canvas.height * 0.6)}px monospace`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, canvas.width / 2, canvas.height / 2)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  const material = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
  })
  return new THREE.Mesh(new THREE.PlaneGeometry(width, height), material)
}

export function buildFluidTool() {
  const tool = new THREE.Group()
  tool.name = 'fluid-tool'

  const bodyMat = new THREE.MeshStandardMaterial({
    color: BODY_COLOR,
    metalness: 0.5,
    roughness: 0.4,
  })
  // Riscos de ar: preto chapado, rente à superfície (sem relevo)
  const slatMat = new THREE.MeshStandardMaterial({
    color: 0x050505,
    roughness: 0.9,
    side: THREE.DoubleSide,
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
  const padMat = new THREE.MeshStandardMaterial({
    color: PAD_COLOR,
    roughness: 0.5,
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

  const add = (geometry, material, position, rotation, parent = tool) => {
    const mesh = new THREE.Mesh(geometry, material)
    if (position) mesh.position.set(...position)
    if (rotation) mesh.rotation.set(...rotation)
    parent.add(mesh)
    return mesh
  }

  // LED com material próprio, para acender e apagar cada um separadamente
  const led = (geometry, position, rotation = [0, 0, 0]) => {
    const mesh = new THREE.Mesh(geometry, glowMat.clone())
    mesh.position.set(...position)
    mesh.rotation.set(...rotation)
    mesh.material.emissiveIntensity = LED_OFF
    tool.add(mesh)
    return mesh
  }

  // Partes que o visualizador anima (ver parts no fim da função)
  const knobSpins = []
  const knobLeds = []
  const switches = []
  const dpadCaps = {}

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

  // Um knob e um switch por posição em z (mesmas posições para os dois)
  const CONTROL_Z = [-0.08, -0.018]
  const KNOB_Y = -0.02
  const KNOB_RING_R = 0.0205 // anel circular de escala, em volta do knob
  const KNOB_NUM_R = 0.0255 // raio dos números 1 a 12
  const KNOB_NUM_W = 0.0055
  const KNOB_NUM_H = 0.0042
  for (const z of CONTROL_Z) {
    const knob = new THREE.Group()
    knob.position.set(LEFT_X, KNOB_Y, z)
    knob.rotation.set(0, 0, Math.PI / 2) // eixo do knob aponta para fora (-X)
    tool.add(knob)
    // Grupo que gira em torno do próprio eixo (o visualizador usa)
    const spin = new THREE.Group()
    knob.add(spin)
    knobSpins.push(spin)
    spin.rotation.y = KNOB_ZERO_ANGLE
    add(KNOB_BODY, recessMat, [0, 0, 0], null, spin) // base + corpo cônico
    add(KNOB_CAP, capMat, [0, 0.0091, 0], null, spin) // tampa branca, afundada no corpo
    add(new THREE.BoxGeometry(0.0016, 0.0008, 0.0055), recessMat,
      [0, 0.0119, 0.0022], null, spin) // marca indicadora
  }

  // Escala de cada knob, como na referência: anel fino + números 1 a 12 em arco.
  // Plano da lateral: +z é a direita de quem olha, +y é para cima.
  // Ângulo medido a partir do topo, no sentido horário.
  const scalePos = (z, r, deg) => {
    const a = (deg * Math.PI) / 180
    return [LEFT_X - 0.0004, KNOB_Y + r * Math.cos(a), z + r * Math.sin(a)]
  }
  for (const z of CONTROL_Z) {
    // Anel com intervalo embaixo (onde fica o LED), centrado em -90° no plano
    const RING_GAP = (44 * Math.PI) / 180
    add(new THREE.RingGeometry(KNOB_RING_R, KNOB_RING_R + 0.0008, 64, 1,
      -Math.PI / 2 + RING_GAP / 2, 2 * Math.PI - RING_GAP), capMat,
      [LEFT_X - 0.0004, KNOB_Y, z], [0, -Math.PI / 2, 0])
    for (let n = 0; n < KNOB_POSITIONS; n++) {
      const deg = -150 + (n * 300) / (KNOB_POSITIONS - 1)
      const label = buildLabel(String(n), KNOB_NUM_W, KNOB_NUM_H)
      label.position.set(...scalePos(z, KNOB_NUM_R, deg))
      label.rotation.set(0, -Math.PI / 2, 0)
      tool.add(label)
    }
    // LED no gap de baixo da escala
    knobLeds.push(led(new THREE.CircleGeometry(0.0016, 16),
      scalePos(z, KNOB_RING_R, 180), [0, -Math.PI / 2, 0]))
  }

  // Switches de luz (como a tomada da referência): placa rente à face e
  // tecla retangular saindo do centro, levemente inclinada. Mais altos que antes.
  CONTROL_Z.forEach((z, i) => {
    const y = 0.024
    add(new RoundedBoxGeometry(0.002, 0.026, 0.02, 2, 0.0008), rimMat,
      [LEFT_X - 0.0005, y, z])
    const cap = add(new RoundedBoxGeometry(0.0045, 0.018, 0.0095, 3, 0.0016), capMat,
      [LEFT_X - 0.0015, y, z], [0, 0, -0.2])
    // LED acima de cada switch, com rótulo acima dele
    const switchLed = led(new THREE.CircleGeometry(0.0016, 16),
      [LEFT_X - 0.0004, 0.0455, z], [0, -Math.PI / 2, 0])
    switches.push({ cap, led: switchLed })
    const label = buildLabel(`SW ${i + 1}`, 0.016, 0.0045)
    label.position.set(LEFT_X - 0.0004, 0.0515, z)
    label.rotation.set(0, -Math.PI / 2, 0)
    tool.add(label)
  })

  // Saídas de ar laterais: uma em cada lado, a 80% da altura do corpo.
  // 14 riscos pretos de cantos arredondados, rentes à superfície.
  const VENT_Z = 0.065
  const VENT_L = 0.066 // comprimento da área de riscos (eixo z)
  const VENT_H = BODY_H * 0.8
  const SLATS = 14
  const SLAT_STEP = VENT_H / (SLATS + 1)
  const SLAT_T = 0.0016 // espessura do risco (altura na face)
  const sideSlotGeo = new THREE.ShapeGeometry(
    roundedRectShape(VENT_L - 0.006, SLAT_T, SLAT_T / 2), 6)
  for (const side of [-1, 1]) {
    for (let i = 0; i < SLATS; i++) {
      const y = -VENT_H / 2 + SLAT_STEP * (i + 1)
      // colado à face (0,2 mm acima), para parecer parte do corpo
      add(sideSlotGeo, slatMat, [side * (BODY_W / 2 + 0.0002), y, VENT_Z],
        [0, side * Math.PI / 2, 0])
    }
  }

  // Traseira (+z): aro da tela LCD; a tela é um sistema básico desenhado em canvas
  const rearZ = BODY_D / 2 + EPS
  add(new THREE.PlaneGeometry(0.086, 0.056), rimMat, [0, 0.02, rearZ])
  const screen = buildFluidScreen()
  screen.mesh.position.set(0, 0.02, rearZ + 0.001)
  tool.add(screen.mesh)

  // Controle direcional embaixo da tela (estilo controle de TV): setores escuros com
  // setas (cima, direita, baixo, esquerda) e OK no centro. Anel claro separa o OK
  const PAD_Y = -0.03
  const PAD_R = 0.0155 // raio externo dos setores
  const PAD_IN = 0.0075 // raio interno dos setores (abre espaço para o OK)
  const PAD_GAP = 0.09 // rad entre setores
  const SECTOR_HALF = (Math.PI / 2 - PAD_GAP) / 2
  add(new THREE.CylinderGeometry(PAD_R + 0.001, PAD_R + 0.001, 0.0012, 48), recessMat,
    [0, PAD_Y, rearZ + 0.0008], [Math.PI / 2, 0, 0])
  add(new THREE.RingGeometry(0.006, 0.0064, 48), rimMat, [0, PAD_Y, rearZ + 0.0015])
  const DIRS = { up: Math.PI / 2, right: 0, down: -Math.PI / 2, left: Math.PI }
  for (const [name, center] of Object.entries(DIRS)) {
    const geo = annularSectorGeometry(PAD_IN, PAD_R, center - SECTOR_HALF, center + SECTOR_HALF)
    const cap = add(geo, padMat, [0, PAD_Y, rearZ + 0.0015])
    const icon = buildArrowIcon(0.0055)
    icon.position.set(Math.cos(center) * 0.0115, Math.sin(center) * 0.0115, 0.0016)
    icon.rotation.z = center - Math.PI / 2
    cap.add(icon)
    dpadCaps[name] = cap
  }
  const okCap = add(REAR_BUTTON, padMat, [0, PAD_Y, rearZ + 0.0021])
  const okText = buildLabel('OK', 0.007, 0.003)
  okText.position.z = 0.0024
  okCap.add(okText)
  dpadCaps.ok = okCap

  // Topo, atrás do reservatório: saída de ar com 14 riscos pretos
  const TOP_VENT_Z0 = 0.088 // início da área de riscos (eixo z)
  const TOP_VENT_D = 0.024 // profundidade da área de riscos (eixo z)
  const TOP_VENT_W = 0.04 // largura dos riscos (eixo x)
  const TOP_SLOTS = 14
  const TOP_SLOT_T = 0.0009
  const topSlotGeo = new THREE.ShapeGeometry(
    roundedRectShape(TOP_VENT_W, TOP_SLOT_T, TOP_SLOT_T / 2), 6)
  for (let i = 0; i < TOP_SLOTS; i++) {
    const z = TOP_VENT_Z0 + (TOP_VENT_D / (TOP_SLOTS + 1)) * (i + 1)
    add(topSlotGeo, slatMat, [0, BODY_H / 2 + 0.0002, z], [-Math.PI / 2, 0, 0])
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

  // Partes animadas pelo visualizador (/weapon)
  tool.userData.parts = {
    nozzle,
    tank,
    trigger: handle.userData.trigger,
    knobs: knobSpins.map((spin, i) => ({ spin, led: knobLeds[i] })),
    switches,
    dpad: dpadCaps, // { up, right, down, left, ok }: malhas que o visualizador anima
    screen,
  }

  // Pontos de encaixe nomeados, para as próximas partes se prenderem neles
  tool.userData.sockets = {
    top: new THREE.Vector3(0, BODY_H / 2, TOP_SOCKET_Z),
    bottom: new THREE.Vector3(0, -BODY_H / 2, BOTTOM_SOCKET_Z),
    front: new THREE.Vector3(0, 0, -BODY_D / 2),
  }

  return tool
}
