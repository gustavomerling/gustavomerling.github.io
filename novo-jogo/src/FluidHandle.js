import * as THREE from 'three'

// Punho da ferramenta de fluido. Encaixa no encaixe quadrado de baixo do corpo.
// Origem no centro do encaixe, na face de baixo do corpo. O punho desce (-Y)
// e inclina um pouco para trás (+Z). Inclui o gatilho na frente.
// Unidades em metros.

const GRIP_COLOR = 0x2a2f38
const PLUG_COLOR = 0xc9d1d9
const TRIGGER_COLOR = 0xff5a1f // laranja, como na referência de gatilho
const PIN_COLOR = 0x12161d

const PLUG_SIZE = 0.052 // cabe dentro do encaixe quadrado (0.06)
const PLUG_H = 0.012
const GRIP_W = 0.05 // espessura lateral do punho
const GRIP_BEVEL = 0.008

// Gatilho: lâmina em leque, com pivô no alto da frente do punho
const TRIGGER_R = 0.05 // raio do leque
const TRIGGER_W = 0.022 // largura (no eixo x)
const TRIGGER_BEVEL = 0.002
const TRIGGER_PIVOT = new THREE.Vector3(0, -0.02, -0.03)

// Silhueta do punho de lado. Shape usa x = frente (x positivo = -z) e y = altura
// (topo em y = -PLUG_H, para encaixar no plugue).
function gripShape() {
  const s = new THREE.Shape()
  const top = -PLUG_H
  s.moveTo(0.03, top) // topo, frente
  s.lineTo(-0.03, top) // topo, trás
  s.quadraticCurveTo(-0.06, top - 0.05, -0.065, top - 0.11) // costas do punho
  s.quadraticCurveTo(-0.06, top - 0.155, -0.035, top - 0.16) // base, costas
  s.lineTo(0.005, top - 0.16) // base, frente
  s.quadraticCurveTo(0.03, top - 0.155, 0.03, top - 0.12) // frente do punho
  s.lineTo(0.03, top) // fecha no topo
  return s
}

// Lâmina do gatilho: setor circular (leque), pivô no centro, sweeping para baixo e para frente
function triggerShape() {
  const s = new THREE.Shape()
  s.moveTo(0, 0)
  s.absarc(0, 0, TRIGGER_R, (-95 * Math.PI) / 180, (-35 * Math.PI) / 180, false)
  s.lineTo(0, 0)
  return s
}

export function buildFluidHandle() {
  const handle = new THREE.Group()
  handle.name = 'fluid-handle'

  const gripMat = new THREE.MeshStandardMaterial({
    color: GRIP_COLOR,
    roughness: 0.8,
    metalness: 0.1,
  })
  const plugMat = new THREE.MeshStandardMaterial({
    color: PLUG_COLOR,
    metalness: 0.7,
    roughness: 0.3,
  })
  const triggerMat = new THREE.MeshStandardMaterial({
    color: TRIGGER_COLOR,
    roughness: 0.4,
    metalness: 0.05,
  })
  const pinMat = new THREE.MeshStandardMaterial({
    color: PIN_COLOR,
    roughness: 0.6,
    metalness: 0.4,
  })

  // Plugue quadrado que entra no encaixe da base
  const plug = new THREE.Mesh(
    new THREE.BoxGeometry(PLUG_SIZE, PLUG_H, PLUG_SIZE),
    plugMat,
  )
  plug.position.set(0, -PLUG_H / 2, 0)
  handle.add(plug)

  // Punho: silhueta extrudada com bevel, depois virada para ficar de lado
  const depth = GRIP_W - 2 * GRIP_BEVEL
  const gripGeo = new THREE.ExtrudeGeometry(gripShape(), {
    depth,
    bevelEnabled: true,
    bevelThickness: GRIP_BEVEL,
    bevelSize: GRIP_BEVEL,
    bevelSegments: 3,
    curveSegments: 10,
  })
  gripGeo.translate(0, 0, -depth / 2) // centraliza a espessura em z
  gripGeo.rotateY(Math.PI / 2) // shape x vira -z: costas do punho em +z (para trás)
  handle.add(new THREE.Mesh(gripGeo, gripMat))

  // Gatilho: lâmina laranja em leque, centrada na largura do punho
  const triggerDepth = TRIGGER_W - 2 * TRIGGER_BEVEL
  const triggerGeo = new THREE.ExtrudeGeometry(triggerShape(), {
    depth: triggerDepth,
    bevelEnabled: true,
    bevelThickness: TRIGGER_BEVEL,
    bevelSize: TRIGGER_BEVEL,
    bevelSegments: 2,
    curveSegments: 16,
  })
  triggerGeo.translate(0, 0, -triggerDepth / 2)
  triggerGeo.rotateY(Math.PI / 2)
  const trigger = new THREE.Mesh(triggerGeo, triggerMat)
  trigger.position.copy(TRIGGER_PIVOT)
  handle.add(trigger)
  handle.userData.trigger = trigger

  // Eixo do pivô do gatilho (pino escuro atravessando a largura)
  const pin = new THREE.Mesh(
    new THREE.CylinderGeometry(0.003, 0.003, GRIP_W + 0.006, 16),
    pinMat,
  )
  pin.rotation.z = Math.PI / 2
  pin.position.copy(TRIGGER_PIVOT)
  handle.add(pin)

  return handle
}
