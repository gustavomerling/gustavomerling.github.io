/**
 * Game feel da câmera, em TS puro: balanço ao andar, mergulho ao aterrissar e FOV que abre
 * ao correr. Só produz números (deslocamento e FOV); quem aplica na câmera é o `render`.
 */
import { MOVE } from './movement'

/** Valores do feel da câmera. Mutável de propósito: o painel de ajuste (só no dev) escreve aqui. */
export const FEEL = {
  /** FOV vertical parado ou andando (graus). */
  baseFov: 75,
  /** Quanto o FOV abre na velocidade de corrida (graus). */
  sprintFovBoost: 12,
  /** Quão rápido o FOV chega no alvo (1/s). */
  fovSharpness: 6,
  /** Sobe e desce do balanço na velocidade de andar (m). */
  bobHeight: 0.03,
  /** Balanço lateral na velocidade de andar (m). */
  bobSide: 0.02,
  /** Distância de um passo (m): cada passo é um ciclo vertical. */
  bobStepLength: 2.4,
  /** Quão rápido o balanço some no ar e volta no chão (1/s). */
  bobFade: 10,
  /** Queda mais lenta que isso não mergulha (m/s). */
  landMinSpeed: 4,
  /** Profundidade do mergulho por m/s de queda acima do mínimo (m por m/s). */
  landDipPerSpeed: 0.012,
  /** Mergulho máximo (m). */
  landDipMax: 0.2,
  /** Rigidez da mola do mergulho (1/s): maior = volta mais rápido. */
  landSpring: 4,
  /** Amortecimento da mola: 1 volta sem quicar, menos que 1 quica. */
  landDamping: 0.85,
}

export type FeelConfig = typeof FEEL

/** Valores de fábrica, para o painel de ajuste poder voltar a eles. */
export const FEEL_DEFAULTS: Readonly<FeelConfig> = Object.freeze({ ...FEEL })

/** O que o feel precisa saber do movimento neste passo. */
export type FeelMotion = {
  /** Velocidade horizontal (m/s). */
  speed: number
  grounded: boolean
  /** Velocidade de queda no instante em que tocou o chão (m/s); 0 se não aterrissou agora. */
  landSpeed: number
}

export type FeelState = {
  phase: number
  bobWeight: number
  dip: number
  dipVel: number
  /** Saídas: deslocamento lateral (m, para a direita), vertical (m) e FOV (graus). */
  side: number
  lift: number
  fov: number
}

export function createFeelState(cfg: FeelConfig = FEEL): FeelState {
  return { phase: 0, bobWeight: 0, dip: 0, dipVel: 0, side: 0, lift: 0, fov: cfg.baseFov }
}

/** Passo maior que isso (aba em segundo plano, travada) é cortado para a mola não explodir. */
const MAX_DT = 1 / 20
const TWO_PI = Math.PI * 2

function approach(value: number, target: number, sharpness: number, dt: number): number {
  return value + (target - value) * (1 - Math.exp(-sharpness * dt))
}

function clamp01(x: number): number {
  return Math.min(1, Math.max(0, x))
}

/** Quanto do caminho entre andar e correr a velocidade já cobriu (0 a 1). */
export function sprintAmount(speed: number): number {
  const span = MOVE.sprintSpeed - MOVE.maxSpeed
  if (span <= 0) return 0
  return clamp01((speed - MOVE.maxSpeed) / span)
}

function stepBob(s: FeelState, m: FeelMotion, dt: number, cfg: FeelConfig) {
  s.bobWeight = approach(s.bobWeight, m.grounded ? 1 : 0, cfg.bobFade, dt)
  if (cfg.bobStepLength > 0) s.phase = (s.phase + (Math.PI * m.speed * dt) / cfg.bobStepLength) % TWO_PI
  const amp = s.bobWeight * Math.min(m.speed / Math.max(MOVE.maxSpeed, 0.01), 1.5)
  s.side = cfg.bobSide * amp * Math.sin(s.phase)
  return cfg.bobHeight * amp * Math.sin(2 * s.phase)
}

/**
 * Pico de uma mola parada em zero que leva um empurrão v0, em unidades de v0 / w.
 * Amortecimento 1 dá 1/e; menos que 1 (quica) dá mais; mais que 1 dá menos.
 */
export function springPeakFactor(damping: number): number {
  const z = Math.max(damping, 0.01)
  if (Math.abs(z - 1) < 1e-4) return 1 / Math.E
  if (z < 1) {
    const r = Math.sqrt(1 - z * z)
    return Math.exp((-z / r) * Math.atan2(r, z))
  }
  const r = Math.sqrt(z * z - 1)
  return Math.exp((-z / r) * Math.atanh(r / z))
}

/** Mola do mergulho. O empurrão é calculado para o pico dar a profundidade pedida, qualquer que seja o amortecimento. */
function stepDip(s: FeelState, m: FeelMotion, dt: number, cfg: FeelConfig) {
  if (m.landSpeed > cfg.landMinSpeed) {
    const depth = Math.min((m.landSpeed - cfg.landMinSpeed) * cfg.landDipPerSpeed, cfg.landDipMax)
    s.dipVel = Math.min(s.dipVel, (-depth * cfg.landSpring) / springPeakFactor(cfg.landDamping))
  }
  const w = cfg.landSpring
  s.dipVel += (-w * w * s.dip - 2 * cfg.landDamping * w * s.dipVel) * dt
  s.dip = Math.max(-cfg.landDipMax * 1.5, s.dip + s.dipVel * dt)
}

/** Avança um passo e escreve as saídas em `s` (sem alocar). */
export function stepCameraFeel(s: FeelState, m: FeelMotion, dt: number, cfg: FeelConfig = FEEL) {
  const step = Math.min(dt, MAX_DT)
  const bob = stepBob(s, m, step, cfg)
  stepDip(s, m, step, cfg)
  s.lift = bob + s.dip
  s.fov = approach(s.fov, cfg.baseFov + cfg.sprintFovBoost * sprintAmount(m.speed), cfg.fovSharpness, step)
}
