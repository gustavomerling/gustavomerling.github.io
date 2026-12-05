import type { Vec3 } from '../engine/vec'

/**
 * Escudo: o slot de defesa do M2. É uma barra de energia de `duration` segundos.
 * Segurar o botão direito levanta e gasta; soltar guarda o que sobrou, e dá para levantar de novo na hora.
 * Parado, a barra volta depois de um atraso. Gastar tudo quebra o escudo: atraso e recarga mais longos,
 * e ele só volta com a barra cheia.
 *
 * Levantado, é um painel de verdade: um retângulo na frente do olho, virado para a mira (inclusive para
 * cima ou para baixo). Projétil inimigo que encosta nele morre ali. O que passa pelo lado acerta o corpo.
 * Mutável de propósito: o painel de ajuste (só no dev) escreve aqui ao vivo.
 */
export const SHIELD = {
  /** Energia total: quanto tempo o escudo aguenta levantado somando todos os usos (s). */
  duration: 5,
  /** Depois de soltar sem gastar tudo: espera antes de começar a recarregar (s). */
  refillDelay: 1,
  /** Sem gastar tudo: tempo para encher a barra inteira (s). */
  refillTime: 1,
  /** Gastou tudo (quebrou): espera antes de começar a recarregar (s). */
  brokenDelay: 2,
  /** Quebrado: tempo para encher a barra inteira (s). Só volta a levantar cheio. */
  brokenRefillTime: 2,
  /** Largura do painel (m). */
  width: 2.9,
  /** Altura do painel (m). */
  height: 2.4,
  /** Distância do olho até o centro do painel, ao longo da mira (m). */
  distance: 2.4,
  /** Quanto o centro do painel fica abaixo da mira, no "para cima" da câmera (m). */
  drop: 0.05,
}

export type ShieldConfig = typeof SHIELD

export const SHIELD_DEFAULTS: Readonly<ShieldConfig> = Object.freeze({ ...SHIELD })

/**
 * O escudo em jogo: `SHIELD` (a base, que o painel ajusta) com os upgrades comprados na loja por cima.
 * `game/upgrades` reescreve a cada passo do combate; toda regra e o render leem daqui, nunca do `SHIELD`.
 */
export const liveShield: ShieldConfig = { ...SHIELD }

/** Quanto dura o brilho do escudo quando algo bate nele (s). */
export const SHIELD_FLASH = 0.25
/** Espessura do painel para a colisão (m). Os projéteis andam em subpassos menores que o raio. */
const THICKNESS = 0.1

export type ShieldState = {
  /** Energia restante (s), de 0 a `liveShield.duration`. */
  energy: number
  up: boolean
  /** Gastou tudo: não levanta até a barra encher. */
  broken: boolean
  /** Espera que falta antes da recarga começar (s). */
  delay: number
  /** Brilho de impacto (s que restam), para o render. */
  flash: number
  /** Frente do painel = a mira (normalizada). */
  fx: number
  fy: number
  fz: number
  /** Lado direito do painel (sempre horizontal, normalizado). */
  rx: number
  rz: number
}

export function createShieldState(): ShieldState {
  return { energy: liveShield.duration, up: false, broken: false, delay: 0, flash: 0, fx: 0, fy: 0, fz: -1, rx: 1, rz: 0 }
}

/** Nível novo: barra cheia, abaixado, sem quebra. */
export function resetShield(s: ShieldState) {
  s.energy = liveShield.duration
  s.up = false
  s.broken = false
  s.delay = 0
  s.flash = 0
}

function drain(s: ShieldState, held: boolean, dt: number) {
  s.energy = Math.max(0, s.energy - dt)
  if (s.energy === 0) {
    s.up = false
    s.broken = true
    s.delay = liveShield.brokenDelay
  } else if (!held) {
    s.up = false
    s.delay = liveShield.refillDelay
  }
}

function refill(s: ShieldState, dt: number) {
  if (s.delay > 0) {
    s.delay = Math.max(0, s.delay - dt)
    return
  }
  const time = s.broken ? liveShield.brokenRefillTime : liveShield.refillTime
  s.energy = time > 0 ? Math.min(liveShield.duration, s.energy + (dt * liveShield.duration) / time) : liveShield.duration
  if (s.energy >= liveShield.duration) s.broken = false
}

/**
 * Um passo do escudo. Segurar levanta se houver energia e ele não estiver quebrado
 * (inclusive durante o atraso ou a recarga); levantado, gasta; abaixado, recarrega.
 */
export function stepShield(s: ShieldState, held: boolean, dt: number) {
  s.flash = Math.max(0, s.flash - dt)
  if (s.energy > liveShield.duration) s.energy = liveShield.duration
  if (s.up) return drain(s, held, dt)
  if (held && !s.broken && s.energy > 0) {
    s.up = true
    return
  }
  refill(s, dt)
}

/**
 * Vira o painel para a mira. O lado direito fica sempre na horizontal (sem rolar), igual à câmera;
 * mira reta para cima ou para baixo mantém o último lado.
 */
export function aimShield(s: ShieldState, dir: Vec3) {
  s.fx = dir.x
  s.fy = dir.y
  s.fz = dir.z
  const flat = Math.hypot(dir.x, dir.z)
  if (flat < 1e-4) return
  s.rx = -dir.z / flat
  s.rz = dir.x / flat
}

export function isShieldUp(s: ShieldState): boolean {
  return s.up
}

/** Quanto falta para encostar num intervalo [-half, half] (0 se está dentro). */
function outside(v: number, half: number): number {
  return Math.max(Math.abs(v) - half, 0)
}

/**
 * Uma esfera em `pos` com raio `r` encosta no painel levantado? O painel é uma caixa fina centrada
 * `distance` à frente do `eye` na direção da mira e `drop` abaixo dela, no eixo "para cima" do painel.
 */
export function shieldHits(s: ShieldState, eye: Vec3, pos: Vec3, r: number): boolean {
  if (!s.up) return false
  // Para cima do painel = lado × frente.
  const ux = -s.rz * s.fy
  const uy = s.rz * s.fx - s.rx * s.fz
  const uz = s.rx * s.fy
  const px = pos.x - (eye.x + s.fx * liveShield.distance - ux * liveShield.drop)
  const py = pos.y - (eye.y + s.fy * liveShield.distance - uy * liveShield.drop)
  const pz = pos.z - (eye.z + s.fz * liveShield.distance - uz * liveShield.drop)
  const depth = outside(px * s.fx + py * s.fy + pz * s.fz, THICKNESS / 2)
  const side = outside(px * s.rx + pz * s.rz, liveShield.width / 2)
  const up = outside(px * ux + py * uy + pz * uz, liveShield.height / 2)
  return depth * depth + side * side + up * up < r * r
}

/** Energia disponível para o HUD (0 a 1). */
export function shieldFraction(s: ShieldState): number {
  return liveShield.duration > 0 ? Math.min(1, s.energy / liveShield.duration) : 0
}
