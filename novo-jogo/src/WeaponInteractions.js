import * as THREE from 'three'
import {
  LED_ON,
  LED_OFF,
  KNOB_POSITIONS,
  KNOB_STEP,
  KNOB_ZERO_ANGLE,
} from './FluidTool.js'

// Interações do visualizador da ferramenta (/weapon).
// Hover clareia a parte sob o mouse e mostra o nome. Clique (sem arrastar) aciona a parte:
// - Bico e armazenamento: giram e saem do encaixe; para encaixar, deslizam de volta e giram.
// - Chaves: viram e acendem/apagam o LED.
// - Knobs: avançam uma posição na escala (LED acende fora da posição 0).
// - Gatilho: puxa e solta.
// - Botões: afundam e alternam o LED.
// Uma parte não aceita novo clique enquanto a animação anterior não termina.

const HOVER_TINT = 0.35 // quanto a cor clareia no hover (0 a 1)
const SPIN = Math.PI * 2 // desencaixar gira neste sentido; encaixar, no sentido oposto
const DETACH = 0.09 // quanto bico e armazenamento saem do corpo (m)
const SWITCH_TILT = 0.2 // mesmo ângulo usado no modelo
export const TRIGGER_PULL = -0.45 // rad (sentido que puxa o gatilho)
const BUTTON_TRAVEL = 0.0012 // m
const CLICK_SLOP = 5 // px: mais que isso de movimento é arrasto, não clique
const WHITE = new THREE.Color(0xffffff)

function ease(k) {
  return k < 0.5 ? 2 * k * k : 1 - ((-2 * k + 2) ** 2) / 2
}

export function attachWeaponInteractions({ tool, camera, canvas, onHover }) {
  const parts = tool.userData.parts
  const tweens = []

  // Anima uma propriedade até `to` em `dur` segundos. Resolve quando termina.
  const tween = (obj, key, to, dur) => new Promise((resolve) => {
    tweens.push({ obj, key, from: obj[key], to, dur, t: 0, resolve })
  })
  const wait = (dur) => new Promise((resolve) => {
    tweens.push({ obj: null, dur, t: 0, resolve })
  })

  function update(dt) {
    for (let i = tweens.length - 1; i >= 0; i--) {
      const tw = tweens[i]
      tw.t += dt
      const k = Math.min(tw.t / tw.dur, 1)
      if (tw.obj) tw.obj[tw.key] = tw.from + (tw.to - tw.from) * ease(k)
      if (k >= 1) {
        tweens.splice(i, 1)
        tw.resolve()
      }
    }
  }

  const setLed = (led, on) => {
    led.material.emissiveIntensity = on ? LED_ON : LED_OFF
  }

  // Posições de repouso, guardadas antes de qualquer animação
  const nozzleRestZ = parts.nozzle.position.z
  const tankRestY = parts.tank.position.y
  const triggerRestX = parts.trigger.rotation.x

  const state = {
    nozzleOut: false,
    tankOut: false,
    knobPos: parts.knobs.map(() => 0),
    switchOn: parts.switches.map(() => false),
  }

  // Ações por parte. Cada uma é uma sequência de animações.
  const actions = {
    nozzle: async () => {
      const n = parts.nozzle
      if (!state.nozzleOut) {
        await tween(n.rotation, 'z', n.rotation.z + SPIN, 0.7) // gira
        await tween(n.position, 'z', nozzleRestZ - DETACH, 0.5) // se separa
      } else {
        await tween(n.position, 'z', nozzleRestZ, 0.5) // encaixa
        await tween(n.rotation, 'z', n.rotation.z - SPIN, 0.7) // gira para travar (anti-horário)
      }
      state.nozzleOut = !state.nozzleOut
    },

    tank: async () => {
      const t = parts.tank
      if (!state.tankOut) {
        // Eixo do armazenamento aponta para +Y: sinal invertido em relação ao bico
        await tween(t.rotation, 'y', t.rotation.y - SPIN, 0.7) // gira (horário visto de cima)
        await tween(t.position, 'y', tankRestY + DETACH, 0.5)
      } else {
        await tween(t.position, 'y', tankRestY, 0.5)
        await tween(t.rotation, 'y', t.rotation.y + SPIN, 0.7) // gira para travar (anti-horário visto de cima)
      }
      state.tankOut = !state.tankOut
    },

    trigger: async () => {
      const t = parts.trigger
      await tween(t.rotation, 'x', triggerRestX + TRIGGER_PULL, 0.12)
      await wait(0.15)
      await tween(t.rotation, 'x', triggerRestX, 0.25)
    },

    knob: (i) => async () => {
      state.knobPos[i] = (state.knobPos[i] + 1) % KNOB_POSITIONS
      const k = parts.knobs[i]
      await tween(k.spin.rotation, 'y', KNOB_ZERO_ANGLE - state.knobPos[i] * KNOB_STEP, 0.25)
      setLed(k.led, state.knobPos[i] > 0)
    },

    switch: (i) => async () => {
      const s = parts.switches[i]
      state.switchOn[i] = !state.switchOn[i]
      await tween(s.cap.rotation, 'z', state.switchOn[i] ? SWITCH_TILT : -SWITCH_TILT, 0.15)
      setLed(s.led, state.switchOn[i])
    },

    // Cada seta (ou OK) afunda e volta; a tela recebe o id em press()
    dpad: (name) => async () => {
      const cap = parts.dpad[name]
      const restZ = cap.userData.restZ
      await tween(cap.position, 'z', restZ - BUTTON_TRAVEL, 0.08)
      await tween(cap.position, 'z', restZ, 0.12)
    },
  }

  // Lista de partes clicáveis: id, nome para o hover, meshes e ação
  const picks = []
  const addPick = (id, label, objs, act) => {
    const meshes = []
    for (const obj of objs) {
      obj.traverse((child) => {
        if (!child.isMesh) return
        // Material próprio por mesh, para destacar só a parte sob o mouse
        child.material = child.material.clone()
        child.userData.baseColor = child.material.color.clone()
        child.userData.pickId = id
        meshes.push(child)
      })
    }
    picks.push({ id, label, meshes, act })
  }

  addPick('nozzle', 'Nozzle', [parts.nozzle], actions.nozzle)
  addPick('tank', 'Storage', [parts.tank], actions.tank)
  addPick('trigger', 'Trigger', [parts.trigger], actions.trigger)
  parts.knobs.forEach((k, i) => {
    addPick(`knob${i + 1}`, `Knob ${i + 1}`, [k.spin, k.led], actions.knob(i))
  })
  parts.switches.forEach((s, i) => {
    addPick(`switch${i + 1}`, `Switch ${i + 1}`, [s.cap, s.led], actions.switch(i))
  })
  const DPAD_NAMES = { up: 'Up', down: 'Down', left: 'Left', right: 'Right', ok: 'OK' }
  for (const [name, cap] of Object.entries(parts.dpad)) {
    cap.userData.restZ = cap.position.z
    addPick(name, DPAD_NAMES[name], [cap], actions.dpad(name))
  }

  const pickById = (id) => picks.find((p) => p.id === id)

  // Clique: uma parte por vez
  const busy = new Set()
  function press(id) {
    const p = pickById(id)
    if (!p) return Promise.resolve()
    // A tela LCD reage a cada aperto, mesmo com a animação da peça ainda em curso
    parts.screen.input(id)
    if (busy.has(id)) return Promise.resolve()
    busy.add(id)
    return Promise.resolve()
      .then(() => p.act())
      .finally(() => busy.delete(id))
  }

  const setTint = (id, on) => {
    for (const m of pickById(id).meshes) {
      m.material.color.copy(m.userData.baseColor)
      if (on) m.material.color.lerp(WHITE, HOVER_TINT)
    }
  }

  // A tela LCD recebe toques (sem animar peças e sem destaque no hover)
  const screen = parts.screen
  screen.mesh.userData.pickId = 'screen'
  const allMeshes = [...picks.flatMap((p) => p.meshes), screen.mesh]

  const raycaster = new THREE.Raycaster()
  const pointer = new THREE.Vector2()

  function hitAt(clientX, clientY) {
    const rect = canvas.getBoundingClientRect()
    pointer.set(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1,
    )
    raycaster.setFromCamera(pointer, camera)
    return raycaster.intersectObjects(allMeshes, false)[0] ?? null
  }

  const labelOf = (id) => (id === 'screen' ? 'Screen (tap)' : pickById(id).label)

  let hoverId = null
  const onMove = (e) => {
    const hit = hitAt(e.clientX, e.clientY)
    const id = hit ? hit.object.userData.pickId : null
    canvas.style.cursor = id ? 'pointer' : 'default'
    // Hover na tela LCD: o item sob o ponteiro fica selecionado
    if (id === 'screen') screen.hover(hit.uv.x, hit.uv.y)
    if (id === hoverId) return
    if (hoverId && hoverId !== 'screen') setTint(hoverId, false)
    hoverId = id
    if (id && id !== 'screen') setTint(id, true)
    if (onHover) onHover(id ? labelOf(id) : null)
  }
  const onLeave = () => {
    if (hoverId && hoverId !== 'screen') setTint(hoverId, false)
    hoverId = null
    canvas.style.cursor = 'default'
    if (onHover) onHover(null)
  }

  let downAt = null
  const onDown = (e) => {
    downAt = { x: e.clientX, y: e.clientY }
  }
  const onUp = (e) => {
    if (!downAt) return
    const moved = Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y)
    downAt = null
    if (moved > CLICK_SLOP) return
    const hit = hitAt(e.clientX, e.clientY)
    if (!hit) return
    const id = hit.object.userData.pickId
    if (id === 'screen') screen.tap(hit.uv.x, hit.uv.y)
    else press(id)
  }

  canvas.addEventListener('pointermove', onMove)
  canvas.addEventListener('pointerleave', onLeave)
  canvas.addEventListener('pointerdown', onDown)
  canvas.addEventListener('pointerup', onUp)

  return {
    update,
    press,
    ids: picks.map((p) => p.id),
    dispose() {
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerleave', onLeave)
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointerup', onUp)
      canvas.style.cursor = ''
    },
  }
}
