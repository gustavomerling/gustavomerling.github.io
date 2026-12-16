import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import {
  buildFluidTool,
  KNOB_POSITIONS,
  KNOB_STEP,
  KNOB_ZERO_ANGLE,
  LED_ON,
  LED_OFF,
} from './FluidTool.js'

const SWITCH_TILT = 0.2 // mesmo ângulo do visualizador (/weapon)

// Pedestal da ferramenta no início: a traseira (LCD, menu) fica virada para o jogador
const PEDESTAL_POS = new THREE.Vector3(0, 0, 0)
const PEDESTAL_HEIGHT = 1.0
const TOOL_CENTER_Y = PEDESTAL_HEIGHT + 0.45

// Ponto de partida: bem colado na traseira (LCD), para o menu ocupar a tela
const START_POS = new THREE.Vector3(0, 0, 0.26)
// Mão do jogador, em coordenadas da câmera (x direita, y cima, z frente)
const HAND_OFFSET = new THREE.Vector3(0.2, -0.2, -0.55)
const PICKUP_TIME = 0.9 // segundos da transição do pedestal para a mão
const PEDESTAL_CENTER = new THREE.Vector3(PEDESTAL_POS.x, TOOL_CENTER_Y, PEDESTAL_POS.z)
// Esc (pausa): a ferramenta fica na frente da câmera, com a traseira (LCD) virada para o jogador
const MENU_OFFSET = new THREE.Vector3(0, 0, -0.26)
// Tab (segurado): a lateral esquerda da ferramenta vai para perto da câmera
const INSPECT_OFFSET = new THREE.Vector3(0, -0.02, -0.3)
const INSPECT_SPEED = 10 // suavidade de entrar e sair da visão de lado
const INSPECT_TURN = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 2)
const IDENTITY_QUAT = new THREE.Quaternion()

// Alturas e velocidades (metros e metros por segundo)
const EYE_STAND = 1.6
const EYE_MENU = TOOL_CENTER_Y - START_POS.y // menu: altura do início, dentro do corpo a câmera não fica
const EYE_CROUCH = 0.9
const EYE_LERP = 12 // suavidade da troca em pé/agachado
const WALK_SPEED = 3.5
const SPRINT_SPEED = 6.5
const CROUCH_SPEED = 1.8
const JUMP_SPEED = 4.6
const GRAVITY = 14

const MOUSE_SENSITIVITY = 0.0022 // radianos por pixel
const MAX_MOUSE_DELTA = 200 // descarta saltos absurdos do navegador
const PITCH_LIMIT = Math.PI / 2 - 0.05

const KEY_MAP = {
  KeyW: 'forward',
  KeyS: 'back',
  KeyA: 'left',
  KeyD: 'right',
  ShiftLeft: 'sprint',
  ShiftRight: 'sprint',
  KeyC: 'crouch',
  Space: 'jump',
  Tab: 'inspect',
}

// Suavização do início e do fim da transição
const smoothstep = (k) => k * k * (3 - 2 * k)

export default function Game() {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setClearColor(0x0d1117)
    const canvas = renderer.domElement
    mount.appendChild(canvas)

    // Cena
    const scene = new THREE.Scene()
    scene.fog = new THREE.Fog(0x0d1117, 30, 80)

    const camera = new THREE.PerspectiveCamera(
      70,
      window.innerWidth / window.innerHeight,
      0.1,
      200,
    )
    // Yaw e pitch são controlados por nós (sem PointerLockControls),
    // para que o olhar só mude com movimento relativo do mouse.
    camera.rotation.order = 'YXZ'

    // Luz
    scene.add(new THREE.HemisphereLight(0xdfe9f5, 0x1a2029, 1.2))
    const sun = new THREE.DirectionalLight(0xffffff, 1.5)
    sun.position.set(5, 12, 8)
    scene.add(sun)

    // Chão: plano escuro com grid por cima
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(200, 200),
      new THREE.MeshStandardMaterial({ color: 0x1a2029, roughness: 0.9 }),
    )
    floor.rotation.x = -Math.PI / 2
    scene.add(floor)

    const grid = new THREE.GridHelper(200, 200, 0x4a9eff, 0x2a3a4d)
    grid.position.y = 0.01
    scene.add(grid)

    // Pedestal com a ferramenta de fluido (vitrine para inspeção)
    const pedestal = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, PEDESTAL_HEIGHT, 0.6),
      new THREE.MeshStandardMaterial({ color: 0x3a4454, metalness: 0.3, roughness: 0.6 }),
    )
    pedestal.position.set(PEDESTAL_POS.x, PEDESTAL_HEIGHT / 2, PEDESTAL_POS.z)
    scene.add(pedestal)

    const fluidTool = buildFluidTool()
    fluidTool.position.set(PEDESTAL_POS.x, TOOL_CENTER_Y, PEDESTAL_POS.z)
    scene.add(fluidTool)
    const parts = fluidTool.userData.parts
    const screen = parts.screen

    // Controles físicos clicáveis no jogo (pausa e Tab): controle direcional, OK, knobs e chaves.
    // Knobs e chaves mudam de posição e acendem o LED; o knob 1 também avança a seleção do LCD
    const controls = []
    const addControl = (obj, id) => obj.traverse((child) => {
      if (!child.isMesh) return
      child.userData.control = id
      controls.push(child)
    })
    for (const [name, cap] of Object.entries(parts.dpad)) addControl(cap, name)
    const knobPos = parts.knobs.map(() => 0)
    const switchOn = parts.switches.map(() => false)
    parts.knobs.forEach((k, i) => addControl(k.spin, `knob${i + 1}`))
    parts.switches.forEach((sw, i) => addControl(sw.cap, `switch${i + 1}`))
    const pressControl = (id) => {
      const knob = /^knob(\d)$/.exec(id)
      if (knob) {
        const i = Number(knob[1]) - 1
        knobPos[i] = (knobPos[i] + 1) % KNOB_POSITIONS
        parts.knobs[i].spin.rotation.y = KNOB_ZERO_ANGLE - knobPos[i] * KNOB_STEP
        parts.knobs[i].led.material.emissiveIntensity = knobPos[i] > 0 ? LED_ON : LED_OFF
        if (i === 0) screen.input('knob1')
        return
      }
      const sw = /^switch(\d)$/.exec(id)
      if (sw) {
        const i = Number(sw[1]) - 1
        switchOn[i] = !switchOn[i]
        parts.switches[i].cap.rotation.z = switchOn[i] ? SWITCH_TILT : -SWITCH_TILT
        parts.switches[i].led.material.emissiveIntensity = switchOn[i] ? LED_ON : LED_OFF
        return
      }
      screen.input(id) // controle direcional e OK
    }

    // Estado do jogador: começa colado na traseira da ferramenta, olhando reto para ela
    // (na altura do centro da ferramenta). Antes do Play a altura não muda
    const player = {
      position: START_POS.clone(), // y = pé, no chão
      velocityY: 0,
      grounded: true,
      eyeHeight: EYE_MENU,
      yaw: 0,
      pitch: 0,
    }

    // Ferramenta: 'menu' (no pedestal), 'pickup' (indo para a mão) ou 'carry' (na mão)
    const weapon = { phase: 'menu', t: 0, fromPos: null, fromQuat: null, inspect: 0 }

    // Clique no LCD: com o mouse livre usa a posição do ponteiro; com pointer lock usa o centro
    const raycaster = new THREE.Raycaster()
    const ndc = new THREE.Vector2()
    const screenHit = (clientX, clientY, objects = [screen.mesh]) => {
      if (isLocked()) {
        ndc.set(0, 0)
      } else {
        const rect = canvas.getBoundingClientRect()
        ndc.set(((clientX - rect.left) / rect.width) * 2 - 1,
          -((clientY - rect.top) / rect.height) * 2 + 1)
      }
      raycaster.setFromCamera(ndc, camera)
      return raycaster.intersectObjects(objects, false)[0] ?? null
    }
    const controlHit = (clientX, clientY) => screenHit(clientX, clientY, controls)

    // Play no LCD: a ferramenta sai do pedestal e vai para a mão
    screen.onPlay = () => {
      weapon.phase = 'pickup'
      weapon.t = 0
      weapon.fromPos = fluidTool.position.clone()
      weapon.fromQuat = fluidTool.quaternion.clone()
      requestLock()
    }

    // Resume: a ferramenta volta da frente da câmera para a mão, como no Play
    screen.onResume = () => {
      if (weapon.phase !== 'paused') return
      weapon.phase = 'pickup'
      weapon.t = 0
      weapon.fromPos = fluidTool.position.clone()
      weapon.fromQuat = fluidTool.quaternion.clone()
      requestLock()
    }

    // Esc: a ferramenta vai para a frente da câmera e o jogo pausa (o jogador não se move)
    const pauseGame = () => {
      if (weapon.phase !== 'pickup' && weapon.phase !== 'carry') return
      weapon.phase = 'return'
      weapon.t = 0
      weapon.inspect = 0
      keys.inspect = false
      weapon.fromPos = fluidTool.position.clone()
      weapon.fromQuat = fluidTool.quaternion.clone()
      screen.setPaused(true)
      if (document.pointerLockElement === canvas) document.exitPointerLock()
    }
    // Perder o pointer lock pelo Esc também pausa (o navegador consome a tecla)
    // Tab libera o cursor de propósito: nesse caso não pausa
    const onLockChange = () => {
      if (document.pointerLockElement !== canvas && !keys.inspect) pauseGame()
    }
    document.addEventListener('pointerlockchange', onLockChange)

    // Mouse: só olha quando o pointer lock está ativo
    const isLocked = () => document.pointerLockElement === canvas

    const requestLock = () => {
      if (isLocked()) return
      try {
        const result = canvas.requestPointerLock({ unadjustedMovement: true })
        if (result && typeof result.catch === 'function') {
          // Navegador sem movimento "não ajustado": tenta de novo sem a opção
          result.catch(() => canvas.requestPointerLock())
        }
      } catch {
        canvas.requestPointerLock()
      }
    }

    // Antes de começar: mouse livre, sem movimento. Clique com o cursor na tela toca o LCD
    // (Play). Depois de começar, clique captura o mouse
    const onClick = (e) => {
      if (weapon.phase === 'menu' || weapon.phase === 'paused') {
        const hit = screenHit(e.clientX, e.clientY)
        if (hit) screen.tap(hit.uv.x, hit.uv.y)
        else {
          const c = controlHit(e.clientX, e.clientY)
          if (c) pressControl(c.object.userData.control)
        }
        return
      }
      if (weapon.phase === 'return') return
      // Tab segurado (mouse livre): clique nos controles físicos aciona a tela
      if (weapon.phase === 'carry' && keys.inspect) {
        const c = controlHit(e.clientX, e.clientY)
        if (c) pressControl(c.object.userData.control)
        return
      }
      requestLock()
    }

    // Hover no menu: o item sob o cursor fica selecionado, e o cursor vira mão
    const onCanvasMove = (e) => {
      const inMenu = weapon.phase === 'menu' || weapon.phase === 'paused'
      const inspecting = weapon.phase === 'carry' && keys.inspect
      if (!inMenu && !inspecting) return
      const hit = screenHit(e.clientX, e.clientY)
      if (hit && inMenu) screen.hover(hit.uv.x, hit.uv.y)
      const clickable = hit || controlHit(e.clientX, e.clientY)
      canvas.style.cursor = clickable ? 'pointer' : 'default'
    }
    canvas.addEventListener('pointermove', onCanvasMove)

    const onMouseMove = (e) => {
      if (!isLocked()) return
      const dx = Math.max(-MAX_MOUSE_DELTA, Math.min(MAX_MOUSE_DELTA, e.movementX))
      const dy = Math.max(-MAX_MOUSE_DELTA, Math.min(MAX_MOUSE_DELTA, e.movementY))
      player.yaw -= dx * MOUSE_SENSITIVITY
      player.pitch -= dy * MOUSE_SENSITIVITY
      player.pitch = Math.max(-PITCH_LIMIT, Math.min(PITCH_LIMIT, player.pitch))
    }

    document.addEventListener('mousemove', onMouseMove)
    canvas.addEventListener('click', onClick)

    // Teclado
    const keys = {
      forward: false,
      back: false,
      left: false,
      right: false,
      sprint: false,
      crouch: false,
      jump: false,
      inspect: false,
    }
    const onKeyDown = (e) => {
      if (e.code === 'Escape') {
        if (!e.repeat) pauseGame()
        return
      }
      const action = KEY_MAP[e.code]
      if (!action) return
      if (action === 'jump' && !e.repeat) keys.jumpPressed = true
      keys[action] = true
      // Espaço e Tab não rolam a página nem trocam o foco
      if (action === 'jump' || action === 'inspect') e.preventDefault()
      // Tab: libera o cursor enquanto segurado
      if (action === 'inspect' && !e.repeat && weapon.phase === 'carry' && isLocked()) {
        document.exitPointerLock()
      }
    }
    const onKeyUp = (e) => {
      const action = KEY_MAP[e.code]
      if (!action) return
      keys[action] = false
      // Soltar Tab volta a capturar o mouse (se o navegador permitir)
      if (action === 'inspect' && weapon.phase === 'carry') requestLock()
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)

    // Redimensionar
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', onResize)

    // Loop
    const timer = new THREE.Timer()
    const forward = new THREE.Vector3()
    const right = new THREE.Vector3()
    let frameId = 0
    const animate = (time) => {
      frameId = requestAnimationFrame(animate)
      timer.update(time)
      const dt = Math.min(timer.getDelta(), 0.05)

      // Antes do Play, o jogador fica parado (só o menu da arma existe)
      const idle = weapon.phase === 'menu' || weapon.phase === 'return' || weapon.phase === 'paused'

      // Agachar e correr
      const crouching = !idle && keys.crouch
      const eyeTarget = idle ? player.eyeHeight : crouching ? EYE_CROUCH : EYE_STAND
      player.eyeHeight += (eyeTarget - player.eyeHeight) * Math.min(1, EYE_LERP * dt)

      // Direção de movimento no plano do chão, seguindo o olhar
      const moveX = idle ? 0 : (keys.right ? 1 : 0) - (keys.left ? 1 : 0)
      const moveZ = idle ? 0 : (keys.forward ? 1 : 0) - (keys.back ? 1 : 0)
      const moving = moveX !== 0 || moveZ !== 0

      forward.set(-Math.sin(player.yaw), 0, -Math.cos(player.yaw))
      right.set(Math.cos(player.yaw), 0, -Math.sin(player.yaw))

      let speed = WALK_SPEED
      if (crouching) speed = CROUCH_SPEED
      else if (keys.sprint && moving && moveZ >= 0) speed = SPRINT_SPEED

      if (moving) {
        const wish = new THREE.Vector3()
          .addScaledVector(forward, moveZ)
          .addScaledVector(right, moveX)
        if (wish.lengthSq() > 0) wish.normalize()
        player.position.addScaledVector(wish, speed * dt)
      }

      // Pulo e gravidade
      if (keys.jumpPressed && player.grounded && !crouching && !idle) {
        player.velocityY = JUMP_SPEED
        player.grounded = false
      }
      keys.jumpPressed = false

      if (!player.grounded || player.velocityY !== 0) {
        player.velocityY -= GRAVITY * dt
        player.position.y += player.velocityY * dt
        if (player.position.y <= 0) {
          player.position.y = 0
          player.velocityY = 0
          player.grounded = true
        }
      }

      // Aplica na câmera
      camera.position.set(
        player.position.x,
        player.position.y + player.eyeHeight,
        player.position.z,
      )
      camera.rotation.set(player.pitch, player.yaw, 0)

      // Ferramenta: no pedestal até Play; depois vai para a mão e segue a câmera
      if (weapon.phase === 'return' || weapon.phase === 'paused') {
        // Pausa: a ferramenta fica na frente da câmera; no Esc ela chega lá suavemente
        const menuPos = MENU_OFFSET.clone().applyQuaternion(camera.quaternion).add(camera.position)
        if (weapon.phase === 'return') {
          weapon.t = Math.min(1, weapon.t + dt / PICKUP_TIME)
          const k = smoothstep(weapon.t)
          fluidTool.position.lerpVectors(weapon.fromPos, menuPos, k)
          fluidTool.quaternion.slerpQuaternions(weapon.fromQuat, camera.quaternion, k)
          if (weapon.t >= 1) weapon.phase = 'paused'
        } else {
          fluidTool.position.copy(menuPos)
          fluidTool.quaternion.copy(camera.quaternion)
        }
      } else if (weapon.phase === 'pickup') {
        const hand = HAND_OFFSET.clone().applyQuaternion(camera.quaternion).add(camera.position)
        weapon.t = Math.min(1, weapon.t + dt / PICKUP_TIME)
        const k = smoothstep(weapon.t)
        fluidTool.position.lerpVectors(weapon.fromPos, hand, k)
        fluidTool.quaternion.slerpQuaternions(weapon.fromQuat, camera.quaternion, k)
        if (weapon.t >= 1) weapon.phase = 'carry'
      } else if (weapon.phase === 'carry') {
        // Tab: gira para mostrar a lateral esquerda (-X) para a câmera, enquanto segurado
        weapon.inspect += ((keys.inspect ? 1 : 0) - weapon.inspect) * Math.min(1, dt * INSPECT_SPEED)
        const k = weapon.inspect
        const hand = HAND_OFFSET.clone().lerp(INSPECT_OFFSET, k)
          .applyQuaternion(camera.quaternion).add(camera.position)
        fluidTool.position.copy(hand)
        fluidTool.quaternion.copy(camera.quaternion).multiply(IDENTITY_QUAT.clone().slerp(INSPECT_TURN, k))
      }
      screen.update()

      renderer.render(scene, camera)
    }
    animate()

    // Limpeza ao desmontar (inclui o StrictMode, que monta duas vezes em dev)
    return () => {
      cancelAnimationFrame(frameId)
      document.removeEventListener('mousemove', onMouseMove)
      canvas.removeEventListener('click', onClick)
      canvas.removeEventListener('pointermove', onCanvasMove)
      screen.onPlay = null
      screen.onResume = null
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('pointerlockchange', onLockChange)
      if (isLocked()) document.exitPointerLock()
      renderer.dispose()
      canvas.remove()
    }
  }, [])

  return (
    <>
      <div ref={mountRef} className="scene" />
    </>
  )
}
