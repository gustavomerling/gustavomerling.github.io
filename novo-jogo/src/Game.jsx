import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { buildFluidTool } from './FluidTool.js'

// Pedestal da ferramenta no início: a traseira (LCD, menu) fica virada para o jogador
const PEDESTAL_POS = new THREE.Vector3(0, 0, 0)
const PEDESTAL_HEIGHT = 1.0
const TOOL_CENTER_Y = PEDESTAL_HEIGHT + 0.45

// Ponto de partida: bem colado na traseira (LCD), para o menu ocupar a tela
const START_POS = new THREE.Vector3(0, 0, 0.26)
// Mão do jogador, em coordenadas da câmera (x direita, y cima, z frente)
const HAND_OFFSET = new THREE.Vector3(0.2, -0.2, -0.55)
const PICKUP_TIME = 0.9 // segundos da transição do pedestal para a mão

// Alturas e velocidades (metros e metros por segundo)
const EYE_STAND = 1.6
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
    const screen = fluidTool.userData.parts.screen

    // Estado do jogador: começa colado na traseira da ferramenta, olhando reto para ela
    // (na altura do centro da ferramenta). Antes do Play a altura não muda
    const player = {
      position: START_POS.clone(), // y = pé, no chão
      velocityY: 0,
      grounded: true,
      eyeHeight: TOOL_CENTER_Y - START_POS.y,
      yaw: 0,
      pitch: 0,
    }

    // Ferramenta: 'menu' (no pedestal), 'pickup' (indo para a mão) ou 'carry' (na mão)
    const weapon = { phase: 'menu', t: 0, fromPos: null, fromQuat: null }

    // Clique no LCD: com o mouse livre usa a posição do ponteiro; com pointer lock usa o centro
    const raycaster = new THREE.Raycaster()
    const ndc = new THREE.Vector2()
    const screenHit = (clientX, clientY) => {
      if (isLocked()) {
        ndc.set(0, 0)
      } else {
        const rect = canvas.getBoundingClientRect()
        ndc.set(((clientX - rect.left) / rect.width) * 2 - 1,
          -((clientY - rect.top) / rect.height) * 2 + 1)
      }
      raycaster.setFromCamera(ndc, camera)
      return raycaster.intersectObject(screen.mesh, false)[0] ?? null
    }

    // Play no LCD: a ferramenta sai do pedestal e vai para a mão
    screen.onPlay = () => {
      weapon.phase = 'pickup'
      weapon.t = 0
      weapon.fromPos = fluidTool.position.clone()
      weapon.fromQuat = fluidTool.quaternion.clone()
      requestLock()
    }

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
      if (weapon.phase === 'menu') {
        const hit = screenHit(e.clientX, e.clientY)
        if (hit) screen.tap(hit.uv.x, hit.uv.y)
        return
      }
      requestLock()
    }

    // Hover no menu: o item sob o cursor fica selecionado, e o cursor vira mão
    const onCanvasMove = (e) => {
      if (weapon.phase !== 'menu') return
      const hit = screenHit(e.clientX, e.clientY)
      canvas.style.cursor = hit ? 'pointer' : 'default'
      if (hit) screen.hover(hit.uv.x, hit.uv.y)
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
    }
    const onKeyDown = (e) => {
      const action = KEY_MAP[e.code]
      if (!action) return
      if (action === 'jump' && !e.repeat) keys.jumpPressed = true
      keys[action] = true
      if (action === 'jump') e.preventDefault() // Espaço não rola a página
    }
    const onKeyUp = (e) => {
      const action = KEY_MAP[e.code]
      if (action) keys[action] = false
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
      const idle = weapon.phase === 'menu'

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
      if (weapon.phase !== 'menu') {
        const hand = HAND_OFFSET.clone().applyQuaternion(camera.quaternion).add(camera.position)
        if (weapon.phase === 'pickup') {
          weapon.t = Math.min(1, weapon.t + dt / PICKUP_TIME)
          const k = smoothstep(weapon.t)
          fluidTool.position.lerpVectors(weapon.fromPos, hand, k)
          fluidTool.quaternion.slerpQuaternions(weapon.fromQuat, camera.quaternion, k)
          if (weapon.t >= 1) weapon.phase = 'carry'
        } else {
          fluidTool.position.copy(hand)
          fluidTool.quaternion.copy(camera.quaternion)
        }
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
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('resize', onResize)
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
