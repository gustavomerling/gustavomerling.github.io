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
import { SHAFT_L } from './FluidNozzle.js'
import { levelFluidTank, TANK_LEVEL_MAX, TANK_LEVEL_MIN } from './FluidTank.js'
import { buildPoolArea, groundHeightAt, isInPool, POOL } from './Pool.js'
import { createWaterJet, JET_GRAVITY } from './WaterJet.js'
import { TRIGGER_PULL } from './WeaponInteractions.js'

const SWITCH_TILT = 0.2 // mesmo ângulo do visualizador (/weapon)

// Sugar água: segurar o botão esquerdo com a ferramenta na mão, mirando na piscina
const SUCK_RATE = 0.015 // m/s de subida do nível do líquido no tanque
const SUCK_RANGE = 6 // m, distância máxima até a água mirada
const TRIGGER_SPEED = 30 // suavidade do gatilho (puxar e soltar)

// Jogar água: segurar o botão direito com a ferramenta na mão. O jato sai da ponta do bico
// na direção do crosshair e o nível do tanque desce até vazio
const POUR_RATE = 0.02 // m/s de descida do nível do líquido no tanque
const AIM_DISTANCE = 4 // m, ponto mirado à frente da câmera; o jato passa por ele
const JET_SPEED = 8 // m/s, velocidade média de saída do jato até o ponto mirado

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
const LOOK_SMOOTH = 22 // suavidade do olhar: a câmera segue o alvo do mouse com um pequeno atraso

// Inércia da arma na mão: ela alcança a posição da mão aos poucos (maior = mais rígida)
const HAND_FOLLOW = 24
const HAND_ROT_FOLLOW = 18
// Balanço da arma ao andar (metros): desligado, a arma só segue a câmera com inércia
const WALK_SWAY_X = 0
const WALK_SWAY_Y = 0
// Suavidade da aceleração do WASD (maior = pega velocidade e para mais rápido)
const MOVE_SMOOTH = 8
// Altura do jogador acompanha o piso (fundo da piscina e borda) com esta suavidade
const GROUND_FOLLOW = 8

const SKY_COLOR = 0xffffff // céu (fundo) e névoa, em branco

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
    renderer.setClearColor(SKY_COLOR)
    const canvas = renderer.domElement
    mount.appendChild(canvas)

    // Cena
    const scene = new THREE.Scene()
    scene.fog = new THREE.Fog(SKY_COLOR, 30, 80)

    const camera = new THREE.PerspectiveCamera(
      70,
      window.innerWidth / window.innerHeight,
      0.1,
      200,
    )
    // Yaw e pitch são controlados por nós (sem PointerLockControls),
    // para que o olhar só mude com movimento relativo do mouse.
    camera.rotation.order = 'YXZ'

    // Crosshair: fica dentro da cena, preso à câmera a 1,2 m. Assim a arma e as paredes
    // ficam na frente dele (teste de profundidade), como qualquer objeto do jogo
    scene.add(camera)
    const crosshair = new THREE.Group()
    const crossMat = new THREE.MeshBasicMaterial({ color: 0xe6edf3, transparent: true, opacity: 0.85 })
    const CROSS_Z = -1.2
    const CROSS_LEN = 0.034
    const CROSS_THICK = 0.0045
    const CROSS_GAP = 0.008
    for (const [w, h, x, y] of [
      [CROSS_LEN, CROSS_THICK, -(CROSS_GAP + CROSS_LEN / 2), 0],
      [CROSS_LEN, CROSS_THICK, CROSS_GAP + CROSS_LEN / 2, 0],
      [CROSS_THICK, CROSS_LEN, 0, -(CROSS_GAP + CROSS_LEN / 2)],
      [CROSS_THICK, CROSS_LEN, 0, CROSS_GAP + CROSS_LEN / 2],
    ]) {
      const bar = new THREE.Mesh(new THREE.PlaneGeometry(w, h), crossMat)
      bar.position.set(x, y, CROSS_Z)
      crosshair.add(bar)
    }
    camera.add(crosshair)

    // Luz
    scene.add(new THREE.HemisphereLight(0xdfe9f5, 0x1a2029, 1.2))
    const sun = new THREE.DirectionalLight(0xffffff, 1.5)
    sun.position.set(5, 12, 8)
    scene.add(sun)

    // Chão com grid branca e piscina com água
    const pool = buildPoolArea(scene)
    // Jato de água solto pela ferramenta (jogar água)
    const jet = createWaterJet(scene)
    // Onde a gota bate: a superfície da água na piscina (para), ou o chão fora dela (quica)
    const dropSurface = {
      heightAt: (x, z) => (isInPool(x, z) ? POOL.waterLevel : 0),
      isFloorAt: (x, z) => !isInPool(x, z),
    }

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
    const triggerRestX = parts.trigger.rotation.x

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
    const weapon = {
      phase: 'menu',
      t: 0,
      fromPos: null,
      fromQuat: null,
      inspect: 0,
      pos: new THREE.Vector3(), // posição suavizada na mão (inércia)
      quat: new THREE.Quaternion(), // rotação suavizada na mão (inércia)
    }
    // Velocidade horizontal atual do jogador (para suavizar a aceleração)
    const moveVel = new THREE.Vector3()
    // Olhar suavizado: a câmera segue player.yaw/pitch (alvo do mouse) com atraso
    const look = { yaw: 0, pitch: 0 }
    // Passo da arma: fase e intensidade do balanço
    const sway = { phase: 0, amount: 0 }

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

    // Sugar água: true enquanto o botão esquerdo está apertado com a ferramenta na mão
    const suck = { held: false }
    // Jogar água: true enquanto o botão direito está apertado com a ferramenta na mão
    const pour = { held: false }

    // Esc: a ferramenta vai para a frente da câmera e o jogo pausa (o jogador não se move)
    const pauseGame = () => {
      if (weapon.phase !== 'pickup' && weapon.phase !== 'carry') return
      weapon.phase = 'return'
      weapon.t = 0
      weapon.inspect = 0
      keys.inspect = false
      weapon.fromPos = fluidTool.position.clone()
      weapon.fromQuat = fluidTool.quaternion.clone()
      suck.held = false
      pour.held = false
      screen.setPaused(true)
      if (document.pointerLockElement === canvas) document.exitPointerLock()
    }
    // Perder o pointer lock pelo Esc também pausa (o navegador consome a tecla)
    // Tab libera o cursor de propósito: nesse caso não pausa
    const onLockChange = () => {
      suck.held = false
      pour.held = false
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

    // Sugar: botão esquerdo apertado com a ferramenta na mão e o mouse capturado
    // Jogar: botão direito apertado com a ferramenta na mão e o mouse capturado
    const onPointerDown = (e) => {
      if (weapon.phase !== 'carry' || !isLocked()) return
      if (e.button === 0) suck.held = true
      if (e.button === 2 && !keys.inspect) pour.held = true
    }
    const onPointerUp = (e) => {
      if (e.button === 0) suck.held = false
      if (e.button === 2) pour.held = false
    }
    // Botão direito não abre o menu do navegador sobre a cena
    const onContextMenu = (e) => e.preventDefault()
    canvas.addEventListener('pointerdown', onPointerDown)
    canvas.addEventListener('contextmenu', onContextMenu)
    window.addEventListener('pointerup', onPointerUp)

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

    // Mira na piscina: o centro da câmera cruza a superfície da água dentro da piscina, até SUCK_RANGE
    const aimDir = new THREE.Vector3()
    // Jato: ponta do bico, ponto mirado e velocidade de saída (reaproveitados a cada quadro)
    const tipPos = new THREE.Vector3()
    const aimPoint = new THREE.Vector3()
    const jetVel = new THREE.Vector3()
    const aimsAtPool = () => {
      camera.getWorldDirection(aimDir)
      if (aimDir.y >= -1e-4) return false
      const t = (POOL.waterLevel - camera.position.y) / aimDir.y
      if (t <= 0 || t > SUCK_RANGE) return false
      return isInPool(camera.position.x + aimDir.x * t, camera.position.z + aimDir.z * t)
    }

    let frameId = 0
    const animate = (time) => {
      frameId = requestAnimationFrame(animate)
      timer.update(time)
      const dt = Math.min(timer.getDelta(), 0.05)

      // Olhar suavizado (o alvo vem do mouse, sem saltos)
      const lookK = 1 - Math.exp(-LOOK_SMOOTH * dt)
      look.yaw += (player.yaw - look.yaw) * lookK
      look.pitch += (player.pitch - look.pitch) * lookK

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

      forward.set(-Math.sin(look.yaw), 0, -Math.cos(look.yaw))
      right.set(Math.cos(look.yaw), 0, -Math.sin(look.yaw))

      let speed = WALK_SPEED
      if (crouching) speed = CROUCH_SPEED
      else if (keys.sprint && moving && moveZ >= 0) speed = SPRINT_SPEED

      // Velocidade suavizada: o WASD acelera e para aos poucos, sem trancos
      const wish = new THREE.Vector3()
        .addScaledVector(forward, moveZ)
        .addScaledVector(right, moveX)
      if (wish.lengthSq() > 0) wish.normalize()
      moveVel.lerp(wish.multiplyScalar(speed), 1 - Math.exp(-MOVE_SMOOTH * dt))
      player.position.addScaledVector(moveVel, dt)

      // Pulo e gravidade
      if (keys.jumpPressed && player.grounded && !crouching && !idle) {
        player.velocityY = JUMP_SPEED
        player.grounded = false
      }
      keys.jumpPressed = false

      // Piso: o fundo da piscina fica abaixo do chão. No chão o jogador acompanha a altura
      // com suavidade (desce na piscina, sobe na borda); no ar, a gravidade decide
      const ground = groundHeightAt(player.position.x, player.position.z)
      if (player.grounded) {
        player.position.y += (ground - player.position.y) * Math.min(1, dt * GROUND_FOLLOW)
      } else {
        player.velocityY -= GRAVITY * dt
        player.position.y += player.velocityY * dt
        if (player.velocityY <= 0 && player.position.y <= ground) {
          player.position.y = ground
          player.velocityY = 0
          player.grounded = true
        }
      }

      // Água: ondulações ao andar dentro da piscina
      pool.update(dt, {
        x: player.position.x,
        z: player.position.z,
        moving: moving && player.grounded && isInPool(player.position.x, player.position.z),
      })

      // Aplica na câmera
      camera.position.set(
        player.position.x,
        player.position.y + player.eyeHeight,
        player.position.z,
      )
      camera.rotation.set(look.pitch, look.yaw, 0)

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
        if (weapon.t >= 1) {
          weapon.phase = 'carry'
          weapon.pos.copy(fluidTool.position)
          weapon.quat.copy(fluidTool.quaternion)
        }
      } else if (weapon.phase === 'carry') {
        // Tab: gira para mostrar a lateral esquerda (-X) para a câmera, enquanto segurado
        weapon.inspect += ((keys.inspect ? 1 : 0) - weapon.inspect) * Math.min(1, dt * INSPECT_SPEED)
        const k = weapon.inspect

        // Balanço: sobe e desce de leve enquanto anda no chão
        const walking = moving && player.grounded
        sway.amount += ((walking ? 1 : 0) - sway.amount) * Math.min(1, dt * 6)
        if (walking) sway.phase += dt * (keys.sprint && moveZ >= 0 ? 12 : 8)
        const bob = new THREE.Vector3(
          Math.cos(sway.phase) * WALK_SWAY_X,
          -Math.abs(Math.sin(sway.phase)) * WALK_SWAY_Y,
          0,
        ).multiplyScalar(sway.amount)

        // Alvo da mão, na câmera; a arma alcança o alvo aos poucos (inércia)
        const target = HAND_OFFSET.clone().lerp(INSPECT_OFFSET, k).add(bob)
          .applyQuaternion(camera.quaternion).add(camera.position)
        const targetQuat = camera.quaternion.clone()
          .multiply(IDENTITY_QUAT.clone().slerp(INSPECT_TURN, k))
        weapon.pos.lerp(target, 1 - Math.exp(-HAND_FOLLOW * dt))
        weapon.quat.slerp(targetQuat, 1 - Math.exp(-HAND_ROT_FOLLOW * dt))
        fluidTool.position.copy(weapon.pos)
        fluidTool.quaternion.copy(weapon.quat)
      }
      // Sugar água: o nível sobe enquanto o botão está apertado e a água está mirada.
      // O gatilho puxa só enquanto o tanque está enchendo
      const tank = parts.tank
      const sucking = suck.held && weapon.phase === 'carry' && !keys.inspect
        && tank.userData.level < TANK_LEVEL_MAX && aimsAtPool()
      if (sucking) {
        tank.userData.level = Math.min(TANK_LEVEL_MAX, tank.userData.level + SUCK_RATE * dt)
      }
      // Jogar água: o nível desce enquanto o botão direito está apertado, até vazio
      const pouring = pour.held && weapon.phase === 'carry' && !keys.inspect
        && tank.userData.level > TANK_LEVEL_MIN
      if (pouring) {
        tank.userData.level = Math.max(TANK_LEVEL_MIN, tank.userData.level - POUR_RATE * dt)
      }
      // Jato: sai da ponta do bico e passa pelo ponto mirado à frente da câmera. A velocidade
      // de saída compensa a gravidade, para o jato cruzar a mira e não cair abaixo dela
      parts.nozzle.updateWorldMatrix(true, false)
      parts.nozzle.localToWorld(tipPos.set(0, 0, -SHAFT_L))
      camera.getWorldDirection(aimDir)
      aimPoint.copy(camera.position).addScaledVector(aimDir, AIM_DISTANCE)
      const flightTime = tipPos.distanceTo(aimPoint) / JET_SPEED
      jetVel.copy(aimPoint).sub(tipPos).divideScalar(flightTime)
      jetVel.y += 0.5 * JET_GRAVITY * flightTime
      jet.update(dt, pouring, tipPos, jetVel, dropSurface)

      const triggerTarget = triggerRestX + ((sucking || pouring) ? TRIGGER_PULL : 0)
      parts.trigger.rotation.x += (triggerTarget - parts.trigger.rotation.x)
        * Math.min(1, dt * TRIGGER_SPEED)

      // Líquido do tanque: a superfície fica na horizontal, mesmo com a arma inclinada
      levelFluidTank(tank)
      screen.update()

      renderer.render(scene, camera)
    }
    animate()

    // Limpeza ao desmontar (inclui o StrictMode, que monta duas vezes em dev)
    return () => {
      cancelAnimationFrame(frameId)
      document.removeEventListener('mousemove', onMouseMove)
      canvas.removeEventListener('click', onClick)
      canvas.removeEventListener('pointerdown', onPointerDown)
      canvas.removeEventListener('contextmenu', onContextMenu)
      window.removeEventListener('pointerup', onPointerUp)
      canvas.removeEventListener('pointermove', onCanvasMove)
      screen.onPlay = null
      screen.onResume = null
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('pointerlockchange', onLockChange)
      if (isLocked()) document.exitPointerLock()
      jet.dispose()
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
