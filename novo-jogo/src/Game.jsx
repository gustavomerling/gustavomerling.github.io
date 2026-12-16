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
import { levelFluidTank } from './FluidTank.js'
import { buildGround } from './Ground.js'
import { buildSoftbody, BLOB_COLOR } from './Softbody.js'
import { SHAFT_L } from './FluidNozzle.js'

const SWITCH_TILT = 0.2 // mesmo ângulo do visualizador (/weapon)

// Posição da ferramenta no início (antes do Play, sem pedestal): a traseira (LCD, menu) fica virada para o jogador
const REST_POS = new THREE.Vector3(0, 1.45, 0)
const TOOL_CENTER_Y = REST_POS.y

// Ponto de partida: bem colado na traseira (LCD), para o menu ocupar a tela
const START_POS = new THREE.Vector3(0, 0, 0.26)
// Mão do jogador, em coordenadas da câmera (x direita, y cima, z frente)
const HAND_OFFSET = new THREE.Vector3(0.2, -0.2, -0.55)
const PICKUP_TIME = 0.9 // segundos da transição da posição inicial para a mão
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
// Balanço do líquido com A/D: inclinação por m/s de movimento lateral, limite (rad), mola e amortecimento
const SLOSH_GAIN = 0.05
const SLOSH_MAX = 0.35
const SLOSH_STIFF = 60
const SLOSH_DAMP = 6

const SKY_COLOR = 0xffffff // céu (fundo) e névoa, em branco

// Gelatina azul (etapa 7a): raio de repouso e centro (y = raio, apoiada no chão), à frente do jogador
const BLOB_RADIUS = 0.6
const BLOB_CENTER = new THREE.Vector3(0, BLOB_RADIUS, -3)
const PLAYER_RADIUS = 0.35 // raio do corpo do jogador para colisão com a gelatina

// Gelatina com a ferramenta (etapa 7b): botão direito puxa até o bico; botão esquerdo arremessa
const SUCK_RANGE = 8 // alcance da puxada (m)
const SUCK_CONE = Math.cos(THREE.MathUtils.degToRad(20)) // cone de mira da puxada (cosseno do ângulo)
const ABSORB_DIST = 0.4 // a gelatina puxada entra na arma (guardada) ao chegar a esta distância do centro da arma (m)
const SHOOT_SPEED = 9 // velocidade com que a gelatina guardada sai pelo bico (m/s)

// Goo guardada na arma (etapa 7c): o líquido do tanque sobe e vira goo azul; volta ao normal ao disparar
const GOO_LEVEL = 0.095 // nível do líquido com goo guardada (m; vai de 0.03 a 0.11)
const GOO_TINT = new THREE.Color(BLOB_COLOR)
const GOO_FADE = 6 // velocidade da transição (por segundo)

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

    // Chão com grid branca
    buildGround(scene)

    // Gelatina azul (softbody): colide com o jogador e com o chão
    const blob = buildSoftbody({ center: BLOB_CENTER, radius: BLOB_RADIUS })
    scene.add(blob.mesh)

    // Ferramenta de fluido (no início, flutua na altura dos olhos, sem pedestal)
    const fluidTool = buildFluidTool()
    fluidTool.position.copy(REST_POS)
    scene.add(fluidTool)
    const parts = fluidTool.userData.parts
    const screen = parts.screen
    // Líquido do tanque: cor original, para voltar a ela quando não há goo guardada
    const liquidMat = parts.tank.userData.liquid.material
    const liquidTint = liquidMat.color.clone()
    const levelBase = parts.tank.userData.level // nível normal do líquido
    const gooFill = { v: 0 } // 0 = líquido normal, 1 = goo guardada (suavizado)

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

    // Ferramenta: 'menu' (posição inicial), 'pickup' (indo para a mão) ou 'carry' (na mão)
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
    // Líquido: inclinação da superfície para o lado (rad) e sua velocidade, como mola
    const slosh = { angle: 0, vel: 0 }
    // Gelatina com a ferramenta: botão direito segurado (active) e se a gelatina está presa no bico
    // active: botão direito segurado; held: gelatina já travada na puxada; stored: gelatina guardada na arma
    const suck = { active: false, held: false, stored: false }
    const aimDir = new THREE.Vector3()
    const tipLocal = new THREE.Vector3(0, 0, -SHAFT_L)
    const tipWorld = new THREE.Vector3()
    const blobCenter = new THREE.Vector3()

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

    // Play no LCD: a ferramenta sai da posição inicial e vai para a mão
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

    // Só em desenvolvimento: permite inspecionar o jogador (automação)
    if (import.meta.env.DEV) window.__game = { player }

    // Esc: a ferramenta vai para a frente da câmera e o jogo pausa (o jogador não se move)
    const pauseGame = () => {
      if (weapon.phase !== 'pickup' && weapon.phase !== 'carry') return
      weapon.phase = 'return'
      weapon.t = 0
      weapon.inspect = 0
      keys.inspect = false
      suck.active = false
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

    // Gelatina: botão direito segurado puxa (mirando); botão esquerdo, com a gelatina presa no bico,
    // arremessa na direção da mira. Só com a ferramenta na mão e o mouse capturado
    const onPointerDown = (e) => {
      if (weapon.phase !== 'carry' || !isLocked() || keys.inspect) return
      if (e.button === 2) suck.active = true
      if (e.button === 0 && suck.stored) {
        // Dispara a gelatina guardada pelo bico, na direção da mira
        camera.getWorldDirection(aimDir)
        fluidTool.updateMatrixWorld(true)
        parts.nozzle.localToWorld(tipWorld.copy(tipLocal))
        blobCenter.copy(tipWorld).addScaledVector(aimDir, BLOB_RADIUS + 0.05)
        blob.shoot(blobCenter, aimDir, SHOOT_SPEED)
        blob.mesh.visible = true
        suck.stored = false
      }
    }
    const onPointerUp = (e) => {
      if (e.button === 2) suck.active = false
    }
    const onBlur = () => {
      suck.active = false
    }
    canvas.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointerup', onPointerUp)
    window.addEventListener('blur', onBlur)

    // Botão direito não abre o menu do navegador sobre a cena
    const onContextMenu = (e) => e.preventDefault()
    canvas.addEventListener('contextmenu', onContextMenu)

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
    const surfaceUp = new THREE.Vector3()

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

      // Piso plano (y = 0): no chão o jogador fica em y = 0; no ar, a gravidade decide
      if (!player.grounded) {
        player.velocityY -= GRAVITY * dt
        player.position.y += player.velocityY * dt
        if (player.velocityY <= 0 && player.position.y <= 0) {
          player.position.y = 0
          player.velocityY = 0
          player.grounded = true
        }
      }

      // Gelatina: o jogador não atravessa (é empurrado para fora) e empurra a gelatina pelo corpo
      // Enquanto o botão direito puxa, a gelatina passa pelo jogador (não é empurrada por ele)
      if (!suck.stored && !suck.active) blob.pushOut(player.position, PLAYER_RADIUS)

      // Aplica na câmera
      camera.position.set(
        player.position.x,
        player.position.y + player.eyeHeight,
        player.position.z,
      )
      camera.rotation.set(look.pitch, look.yaw, 0)

      // Ferramenta: na posição inicial até Play; depois vai para a mão e segue a câmera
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
      // Gelatina e ferramenta: com a arma na mão, botão direito puxa a gelatina (dentro do cone de
      // mira) até o bico e ela fica presa lá; soltar o botão solta a gelatina
      const grabbing = weapon.phase === 'carry' && suck.active && !keys.inspect && !suck.stored
      if (grabbing) {
        camera.getWorldDirection(aimDir)
        blob.getCenter(blobCenter)
        const toBlob = blobCenter.clone().sub(camera.position)
        const inCone = toBlob.length() <= SUCK_RANGE && toBlob.normalize().dot(aimDir) >= SUCK_CONE
        // Com a gelatina travada na puxada, ela segue a arma até entrar nela
        if (!suck.held && inCone) suck.held = true
        if (suck.held && blobCenter.distanceTo(fluidTool.position) < ABSORB_DIST) {
          suck.stored = true
          suck.held = false
          suck.active = false
          blob.setPull(null)
          blob.mesh.visible = false
        } else {
          blob.setPull(suck.held ? fluidTool.position : null)
        }
      } else {
        suck.held = false
        blob.setPull(null)
      }
      if (!suck.stored) {
        blob.step(dt, suck.active ? null : {
          x: player.position.x,
          z: player.position.z,
          radius: PLAYER_RADIUS,
          height: player.position.y + player.eyeHeight,
          vx: moveVel.x,
          vz: moveVel.z,
        })
      }

      // Líquido do tanque: a superfície fica na horizontal, mesmo com a arma inclinada.
      // O nível é fixo por enquanto (o modelo define o nível inicial)
      // Balanço do líquido com A/D: a superfície inclina para o lado oposto ao movimento
      // (a água fica para trás), como mola com um pouco de oscilação
      const lateralVel = moveVel.dot(right)
      const sloshTarget = THREE.MathUtils.clamp(-lateralVel * SLOSH_GAIN, -SLOSH_MAX, SLOSH_MAX)
      slosh.vel += (SLOSH_STIFF * (sloshTarget - slosh.angle) - SLOSH_DAMP * slosh.vel) * dt
      slosh.angle += slosh.vel * dt
      surfaceUp.set(0, 1, 0).multiplyScalar(Math.cos(slosh.angle))
        .addScaledVector(right, Math.sin(slosh.angle))
      const tank = parts.tank
      // Goo guardada: o nível sobe e a cor vira goo azul (suavizado)
      gooFill.v += ((suck.stored ? 1 : 0) - gooFill.v) * (1 - Math.exp(-GOO_FADE * dt))
      tank.userData.level = levelBase + (GOO_LEVEL - levelBase) * gooFill.v
      liquidMat.color.copy(liquidTint).lerp(GOO_TINT, gooFill.v)
      liquidMat.emissive.copy(liquidMat.color)
      levelFluidTank(tank, surfaceUp)
      screen.update()

      renderer.render(scene, camera)
    }
    animate()

    // Limpeza ao desmontar (inclui o StrictMode, que monta duas vezes em dev)
    return () => {
      cancelAnimationFrame(frameId)
      document.removeEventListener('mousemove', onMouseMove)
      canvas.removeEventListener('click', onClick)
      canvas.removeEventListener('contextmenu', onContextMenu)
      canvas.removeEventListener('pointermove', onCanvasMove)
      canvas.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('blur', onBlur)
      screen.onPlay = null
      screen.onResume = null
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('pointerlockchange', onLockChange)
      if (isLocked()) document.exitPointerLock()
      blob.dispose()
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
