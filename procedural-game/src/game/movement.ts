/**
 * Física do movimento do jogador, em TS puro (sem three nem Rapier) para testar no vitest.
 * Produz a velocidade desejada; quem resolve colisão é o character controller do Rapier.
 * O jogo é de esquiva: aceleração alta e parada rápida no chão, controle de ar forte.
 */

/**
 * Valores do movimento. Mutável de propósito: o painel de ajuste (só no dev) escreve aqui
 * ao vivo. Gravidade e impulso do pulo saem de `jumpHeight` e `jumpTimeToApex`.
 */
export const MOVE = {
  /** Velocidade andando (m/s). */
  maxSpeed: 7.5,
  /** Velocidade correndo, com Shift (m/s). */
  sprintSpeed: 11,
  /** Velocidade agachado, com Ctrl ou C (m/s). */
  crouchSpeed: 3.5,
  /** Ganho de velocidade no chão (m/s²): ~0,1 s até a máxima. */
  groundAccel: 75,
  /** Freio sem input no chão (m/s²): para em ~0,12 s. */
  groundFriction: 60,
  /** Mudar de direção no ar ainda funciona, só que mais devagar. */
  airAccel: 35,
  /** Sem input no ar o momento cai devagar. */
  airFriction: 10,
  /** Altura do pulo segurado (m). */
  jumpHeight: 3,
  /** Tempo até o topo do pulo (s): menor = pulo mais seco. */
  jumpTimeToApex: 0.5,
  /** Cair é mais rápido que subir: pulo menos flutuante. */
  fallGravityScale: 1.25,
  /** Soltar o pulo na subida corta a velocidade: toque = pulinho, segurar = pulo cheio. */
  jumpCutScale: 0.45,
  maxFallSpeed: 40,
  /** Ainda pula logo depois de sair da borda. */
  coyoteTime: 0.1,
  /** Pulo apertado pouco antes de tocar o chão vale ao tocar. */
  jumpBuffer: 0.12,
}

export type MoveConfig = typeof MOVE

/** Valores de fábrica, para o painel de ajuste poder voltar a eles. */
export const MOVE_DEFAULTS: Readonly<MoveConfig> = Object.freeze({ ...MOVE })

export function jumpGravity(cfg: MoveConfig): number {
  return (2 * cfg.jumpHeight) / cfg.jumpTimeToApex ** 2
}

export function jumpSpeed(cfg: MoveConfig): number {
  return (2 * cfg.jumpHeight) / cfg.jumpTimeToApex
}

export type MoveState = {
  vx: number
  vy: number
  vz: number
  grounded: boolean
  coyote: number
  buffer: number
  jumpHeld: boolean
  /** Sobe enquanto está no ar por causa de um pulo (para o corte do pulo). */
  jumping: boolean
  /** Quem decide é o controller (precisa saber se cabe em pé); aqui só limita a velocidade. */
  crouched: boolean
}

/** Direção desejada já no mundo (normalizada ou zero) e o botão de pulo. */
export type MoveInput = {
  wishX: number
  wishZ: number
  jump: boolean
  sprint: boolean
  crouch: boolean
}

export function createMoveState(): MoveState {
  return { vx: 0, vy: 0, vz: 0, grounded: false, coyote: 0, buffer: 0, jumpHeld: false, jumping: false, crouched: false }
}

function targetSpeed(state: MoveState, input: MoveInput, cfg: MoveConfig): number {
  if (state.crouched) return cfg.crouchSpeed
  return input.sprint ? cfg.sprintSpeed : cfg.maxSpeed
}

/**
 * Leva a velocidade horizontal até a velocidade alvo como um vetor (não eixo a eixo),
 * para a diagonal não ser mais rápida e a troca de strafe ser limpa.
 */
function stepHorizontal(state: MoveState, input: MoveInput, dt: number, cfg: MoveConfig) {
  const hasInput = input.wishX !== 0 || input.wishZ !== 0
  const speed = targetSpeed(state, input, cfg)
  const targetX = input.wishX * speed
  const targetZ = input.wishZ * speed
  const accel = state.grounded ? cfg.groundAccel : cfg.airAccel
  const friction = state.grounded ? cfg.groundFriction : cfg.airFriction
  const rate = (hasInput ? accel : friction) * dt
  const dx = targetX - state.vx
  const dz = targetZ - state.vz
  const dist = Math.hypot(dx, dz)
  if (dist <= rate) {
    state.vx = targetX
    state.vz = targetZ
    return
  }
  state.vx += (dx / dist) * rate
  state.vz += (dz / dist) * rate
}

function updateJumpTimers(state: MoveState, input: MoveInput, dt: number, cfg: MoveConfig) {
  const pressed = input.jump && !state.jumpHeld
  state.jumpHeld = input.jump
  state.buffer = pressed ? cfg.jumpBuffer : Math.max(0, state.buffer - dt)
  state.coyote = state.grounded ? cfg.coyoteTime : Math.max(0, state.coyote - dt)
}

function stepVertical(state: MoveState, input: MoveInput, dt: number, cfg: MoveConfig) {
  updateJumpTimers(state, input, dt, cfg)
  if (state.buffer > 0 && state.coyote > 0) {
    state.vy = jumpSpeed(cfg)
    state.buffer = 0
    state.coyote = 0
    state.grounded = false
    state.jumping = true
    return
  }
  if (state.jumping && !input.jump && state.vy > 0) {
    state.vy *= cfg.jumpCutScale
    state.jumping = false
  }
  const scale = state.vy < 0 ? cfg.fallGravityScale : 1
  state.vy = Math.max(-cfg.maxFallSpeed, state.vy - jumpGravity(cfg) * scale * dt)
}

/** Avança um passo: atualiza a velocidade em `state` (sem alocar). Mover e colidir é com o chamador. */
export function stepMovement(state: MoveState, input: MoveInput, dt: number, cfg: MoveConfig = MOVE) {
  stepHorizontal(state, input, dt, cfg)
  stepVertical(state, input, dt, cfg)
}

/** Resultado da colisão: o que o controller conseguiu mover de fato neste passo. */
export type MoveResult = {
  dx: number
  dy: number
  dz: number
  grounded: boolean
}

/** Subida mínima no passo (m) para contar como escalada. */
const CLIMB_EPSILON = 1e-4
/** Teto da compensação de rampa: 1/cos²(38°). A escada tem ~30°; mais que isso não amplia deslize em parede. */
const MAX_CLIMB_SCALE = 1.6

/**
 * Na rampa, o controller projeta o passo horizontal no plano inclinado e devolve só cos²θ dele.
 * Devolve quanto multiplicar o passo pedido para andar no plano horizontal o mesmo que no chão.
 * 1 se não encurtou, ou se quase não andou (aí é parede, não rampa).
 */
export function climbScale(wantX: number, wantZ: number, movedX: number, movedZ: number): number {
  const want = Math.hypot(wantX, wantZ)
  const moved = Math.hypot(movedX, movedZ)
  if (moved >= want || moved < want * 0.3) return 1
  return Math.min(MAX_CLIMB_SCALE, want / moved)
}

/**
 * Ajusta a velocidade ao que a colisão permitiu: zera a queda no chão, a subida no teto
 * e a velocidade horizontal que bateu na parede (para não acumular empurrando o muro).
 */
export function applyCollision(state: MoveState, result: MoveResult, desiredDy: number, dt: number) {
  state.grounded = result.grounded
  if (result.grounded && state.vy < 0) {
    state.vy = 0
    state.jumping = false
  }
  if (state.vy > 0 && desiredDy > 0 && result.dy < desiredDy * 0.5) {
    state.vy = 0
    state.jumping = false
  }
  // Subindo com chão embaixo (rampa da escada, degrau): o passo encurtou por causa da inclinação, não de uma
  // parede. Cortar a velocidade aqui deixava a subida na metade da velocidade do chão.
  if (dt <= 0 || (result.grounded && result.dy > CLIMB_EPSILON)) return
  const blockedX = Math.abs(result.dx) < Math.abs(state.vx * dt) - 1e-4
  const blockedZ = Math.abs(result.dz) < Math.abs(state.vz * dt) - 1e-4
  if (blockedX) state.vx = result.dx / dt
  if (blockedZ) state.vz = result.dz / dt
}
