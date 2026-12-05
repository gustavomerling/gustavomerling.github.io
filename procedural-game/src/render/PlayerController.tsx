import { useKeyboardControls } from '@react-three/drei'
import { useThree } from '@react-three/fiber'
import {
  CapsuleCollider,
  RigidBody,
  useAfterPhysicsStep,
  useBeforePhysicsStep,
  useRapier,
  type RapierCollider,
  type RapierRigidBody,
} from '@react-three/rapier'
import { useEffect, useLayoutEffect, useRef } from 'react'
import { Vector3, type Camera } from 'three'
import type { Control } from '../game/controls'
import { createFeelState, stepCameraFeel, type FeelMotion } from '../game/cameraFeel'
import {
  applyCollision,
  climbScale,
  createMoveState,
  stepMovement,
  type MoveInput,
  type MoveResult,
  type MoveState,
} from '../game/movement'
import { fellIntoPit, hurtByPit } from '../game/hazards'
import { combat } from '../game/runtime'
import { useGame } from '../game/store'
import type { PlayerSpawn } from '../world/level'
import { placeCamera, trackMotion } from './cameraRig'
import {
  bodyHeight,
  feetY,
  RADIUS,
  smoothEye,
  STAND_HALF,
  START_EYE,
  syncCrouchShape,
  updateCrouch,
  type KinematicController,
} from './playerCrouch'

/** Altura do corpo ao nascer (m): cai alguns centímetros até o chão. */
const SPAWN_Y = 1.5
const FALL_LIMIT = -25
/** Folga (m) para contar o pé como "no chão" e para soltar o corpo de volta um pouco acima dele. */
const SAFE_TOLERANCE = 0.05
/** Folga do controller do Rapier: pequena para não flutuar, maior que zero para não travar. */
const SKIN = 0.02
const MAX_STEP = 0.4
const MAX_SLOPE = (50 * Math.PI) / 180
const SNAP = 0.3

function useCharacterController() {
  const { world } = useRapier()
  const ref = useRef<KinematicController | null>(null)
  useEffect(() => {
    const kcc = world.createCharacterController(SKIN)
    kcc.enableAutostep(MAX_STEP, 0.2, false)
    kcc.enableSnapToGround(SNAP)
    kcc.setMaxSlopeClimbAngle(MAX_SLOPE)
    kcc.setApplyImpulsesToDynamicBodies(true)
    ref.current = kcc
    return () => {
      world.removeCharacterController(kcc)
      ref.current = null
    }
  }, [world])
  return ref
}

/**
 * Nível novo: olhar na horizontal, virado para `yaw`. A câmera é a mesma entre seeds,
 * então sem isso o jogador nasceria olhando para onde estava quando morreu (muitas vezes o chão).
 */
function useSpawnFacing(camera: Camera, yaw: number) {
  useLayoutEffect(() => {
    camera.rotation.set(0, yaw, 0, 'YXZ')
  }, [camera, yaw])
}

/** Lê o teclado e vira direção no mundo a partir do yaw da câmera. Escreve em `out` (sem alocar). */
function readInput(keys: Record<Control, boolean>, forward: Vector3, out: MoveInput) {
  const side = Number(keys.right) - Number(keys.left)
  const ahead = Number(keys.forward) - Number(keys.back)
  let x = -forward.z * side + forward.x * ahead
  let z = forward.x * side + forward.z * ahead
  const len = Math.hypot(x, z)
  if (len > 0) {
    x /= len
    z /= len
  }
  out.wishX = x
  out.wishZ = z
  out.jump = keys.jump
  out.sprint = keys.sprint
  out.crouch = keys.crouch
}

/** Tudo que um passo do jogador lê e escreve. Criado uma vez; os três primeiros são preenchidos a cada passo. */
type StepContext = {
  body: RapierRigidBody | null
  collider: RapierCollider | null
  controller: KinematicController | null
  move: MoveState
  input: MoveInput
  result: MoveResult
  motion: FeelMotion
  /** Último chão firme (centro do corpo em pé): para onde a queda num fosso devolve. */
  safe: Vector3
}

function createStepContext(): StepContext {
  return {
    body: null,
    collider: null,
    controller: null,
    move: createMoveState(),
    input: { wishX: 0, wishZ: 0, jump: false, sprint: false, crouch: false },
    result: { dx: 0, dy: 0, dz: 0, grounded: false },
    motion: { speed: 0, grounded: false, landSpeed: 0 },
    safe: new Vector3(),
  }
}

type Want = { x: number; y: number; z: number }

/**
 * Pede o passo ao controller. Subindo uma rampa, ele devolve o horizontal encurtado pela inclinação:
 * pede de novo com o horizontal compensado (`climbScale`), para a escada ter a velocidade do chão.
 */
function moveAlongSlope(controller: KinematicController, col: RapierCollider, want: Want) {
  controller.computeColliderMovement(col, want)
  const first = controller.computedMovement()
  if (!controller.computedGrounded() || first.y <= 1e-4) return first
  const k = climbScale(want.x, want.z, first.x, first.z)
  if (k === 1) return first
  want.x *= k
  want.z *= k
  controller.computeColliderMovement(col, want)
  return controller.computedMovement()
}

/** Um passo do jogador: velocidade → colisão → próxima posição do corpo. Anota o movimento para o feel. */
function stepPlayer(c: StepContext, dt: number) {
  const { body, collider: col, controller, move: state, result } = c
  if (!body || !col || !controller) return
  const wasGrounded = state.grounded
  stepMovement(state, c.input, dt)
  const vyBefore = state.vy
  const desiredDy = state.vy * dt + updateCrouch(c.input.crouch, state, col, controller)
  const moved = moveAlongSlope(controller, col, { x: state.vx * dt, y: desiredDy, z: state.vz * dt })
  result.dx = moved.x
  result.dy = moved.y
  result.dz = moved.z
  result.grounded = controller.computedGrounded()
  applyCollision(state, result, desiredDy, dt)
  syncCrouchShape(state, col)
  trackMotion(c.motion, state, wasGrounded, vyBefore)
  const pos = body.translation()
  body.setNextKinematicTranslation({ x: pos.x + moved.x, y: pos.y + moved.y, z: pos.z + moved.z })
}

/**
 * Jogador: corpo cinemático + character controller do Rapier.
 * `game/movement` decide a velocidade; o Rapier resolve colisão, degraus e rampas.
 * A câmera segue o corpo logo depois do passo de física, no mesmo frame, com o feel de `game/cameraFeel`.
 */
export function PlayerController({ spawn }: { spawn: PlayerSpawn }) {
  const body = useRef<RapierRigidBody>(null)
  const collider = useRef<RapierCollider>(null)
  const kcc = useCharacterController()
  const camera = useThree((s) => s.camera)
  useSpawnFacing(camera, spawn.yaw)
  const [, getKeys] = useKeyboardControls<Control>()
  const ctx = useRef(createStepContext())
  useLayoutEffect(() => void ctx.current.safe.set(spawn.x, SPAWN_Y, spawn.z), [spawn])
  const eye = useRef(START_EYE)
  const feel = useRef(createFeelState())
  const forward = useRef(new Vector3())
  const eyePos = useRef(new Vector3())

  useBeforePhysicsStep((world) => {
    const c = ctx.current
    c.body = body.current
    c.collider = collider.current
    c.controller = kcc.current
    camera.getWorldDirection(forward.current)
    forward.current.setY(0).normalize()
    readInput(useGame.getState().playing ? getKeys() : IDLE_KEYS, forward.current, c.input)
    stepPlayer(c, world.timestep)
  })

  useAfterPhysicsStep((world) => {
    const rb = body.current
    const col = collider.current
    const state = ctx.current.move
    if (!rb || !col) return
    const pos = rb.translation()
    const feet = feetY(pos.y, state)
    checkFalls(ctx.current, pos, feet)
    eye.current = smoothEye(eye.current, state, world.timestep)
    stepCameraFeel(feel.current, ctx.current.motion, world.timestep)
    eyePos.current.set(pos.x, feet + eye.current, pos.z)
    placeCamera(camera, eyePos.current, forward.current, feel.current)
    writePlayerBody(pos.x, feet, pos.z, state)
  })

  return (
    <RigidBody ref={body} type="kinematicPosition" position={[spawn.x, SPAWN_Y, spawn.z]} colliders={false} enabledRotations={[false, false, false]}>
      <CapsuleCollider ref={collider} args={[STAND_HALF, RADIUS]} />
    </RigidBody>
  )
}

const IDLE_KEYS: Record<Control, boolean> = {
  forward: false,
  back: false,
  left: false,
  right: false,
  jump: false,
  sprint: false,
  crouch: false,
}

/** Passa o corpo atual para o combate: é nele que os projéteis inimigos acertam. Agachar encolhe o alvo. */
function writePlayerBody(x: number, feet: number, z: number, state: MoveState) {
  const body = combat.player
  body.x = x
  body.z = z
  body.bottom = feet
  body.top = feet + bodyHeight(state)
}

/**
 * Pé no fundo de um fosso: dano e volta ao último chão firme. Abaixo de `FALL_LIMIT` (escapou do mapa):
 * volta sem dano. Em pé no chão, anota o lugar como firme (centro do corpo em pé, mesmo agachado).
 */
function checkFalls(c: StepContext, pos: { x: number; y: number; z: number }, feet: number) {
  if (pos.y < FALL_LIMIT) return teleport(c, c.safe)
  if (fellIntoPit(feet)) {
    hurtByPit(combat)
    return teleport(c, c.safe)
  }
  if (c.move.grounded && feet > -SAFE_TOLERANCE) c.safe.set(pos.x, feet + STAND_HALF + RADIUS + SAFE_TOLERANCE, pos.z)
}

function teleport({ body: rb, collider: col, move: state }: StepContext, at: { x: number; y: number; z: number }) {
  if (!rb || !col) return
  rb.setTranslation(at, true)
  rb.setNextKinematicTranslation(at)
  Object.assign(state, createMoveState())
  syncCrouchShape(state, col)
}
