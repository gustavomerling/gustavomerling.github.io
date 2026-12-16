import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { buildFluidTool } from './FluidTool.js'

// Vitrine da ferramenta: pedestal à frente do ponto de partida (provisório, etapa 3)
const PEDESTAL_POS = new THREE.Vector3(0, 0, 0)
const PEDESTAL_HEIGHT = 1.0
const SHOWCASE_SPIN = 0.6 // radianos por segundo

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

export default function Game() {
  const mountRef = useRef(null)
  const [locked, setLocked] = useState(false)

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
    fluidTool.position.set(PEDESTAL_POS.x, PEDESTAL_HEIGHT + 0.45, PEDESTAL_POS.z)
    scene.add(fluidTool)

    // Estado do jogador
    const player = {
      position: new THREE.Vector3(0, 0, 5), // y = pé, no chão
      velocityY: 0,
      grounded: true,
      eyeHeight: EYE_STAND,
      yaw: 0,
      pitch: 0,
    }

    // Mouse: só olha quando o pointer lock está ativo
    const isLocked = () => document.pointerLockElement === canvas
    const onPointerLockChange = () => setLocked(isLocked())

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

    const onMouseMove = (e) => {
      if (!isLocked()) return
      const dx = Math.max(-MAX_MOUSE_DELTA, Math.min(MAX_MOUSE_DELTA, e.movementX))
      const dy = Math.max(-MAX_MOUSE_DELTA, Math.min(MAX_MOUSE_DELTA, e.movementY))
      player.yaw -= dx * MOUSE_SENSITIVITY
      player.pitch -= dy * MOUSE_SENSITIVITY
      player.pitch = Math.max(-PITCH_LIMIT, Math.min(PITCH_LIMIT, player.pitch))
    }

    document.addEventListener('pointerlockchange', onPointerLockChange)
    document.addEventListener('mousemove', onMouseMove)
    canvas.addEventListener('click', requestLock)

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

      // Agachar e correr
      const crouching = keys.crouch
      const eyeTarget = crouching ? EYE_CROUCH : EYE_STAND
      player.eyeHeight += (eyeTarget - player.eyeHeight) * Math.min(1, EYE_LERP * dt)

      // Direção de movimento no plano do chão, seguindo o olhar
      const moveX = (keys.right ? 1 : 0) - (keys.left ? 1 : 0)
      const moveZ = (keys.forward ? 1 : 0) - (keys.back ? 1 : 0)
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
      if (keys.jumpPressed && player.grounded && !crouching) {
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

      // Vitrine: gira devagar a ferramenta no pedestal
      fluidTool.rotation.y += SHOWCASE_SPIN * dt

      // Aplica na câmera
      camera.position.set(
        player.position.x,
        player.position.y + player.eyeHeight,
        player.position.z,
      )
      camera.rotation.set(player.pitch, player.yaw, 0)

      renderer.render(scene, camera)
    }
    animate()

    // Limpeza ao desmontar (inclui o StrictMode, que monta duas vezes em dev)
    return () => {
      cancelAnimationFrame(frameId)
      document.removeEventListener('pointerlockchange', onPointerLockChange)
      document.removeEventListener('mousemove', onMouseMove)
      canvas.removeEventListener('click', requestLock)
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
      {!locked && (
        <div className="hint" aria-hidden="true">
          <p>Click to capture the mouse</p>
          <p className="hint-small">
            WASD move · Shift sprint · C crouch · Space jump · Esc releases the mouse
          </p>
        </div>
      )}
    </>
  )
}
