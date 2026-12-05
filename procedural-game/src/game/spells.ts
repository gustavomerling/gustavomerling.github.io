import type { ShotSpec } from './projectiles'

/**
 * Magias do jogador. M2 tem só o slot de ataque com a bola de fogo.
 * Mutável de propósito: o painel de ajuste (só no dev) escreve aqui ao vivo.
 */
export const FIREBALL = {
  /** Velocidade (m/s): rápida o bastante para acertar sem precisar mirar muito à frente. */
  speed: 30,
  /** Raio da esfera de colisão (m). */
  radius: 0.22,
  /** Dano por acerto. O conjurador tem 36 de vida: 3 acertos. */
  damage: 12,
  /** Recarga entre disparos (s). Segurar o botão dispara de novo assim que volta. */
  cooldown: 0.4,
  /** Tempo de vida (s): some sozinha depois de ~75 m. */
  life: 2.5,
}

export type FireballConfig = typeof FIREBALL

export const FIREBALL_DEFAULTS: Readonly<FireballConfig> = Object.freeze({ ...FIREBALL })

/**
 * A bola de fogo em jogo: `FIREBALL` (a base, que o painel ajusta) com os upgrades comprados na loja por cima.
 * `game/upgrades` reescreve a cada passo do combate; o disparo e o HUD leem daqui, nunca do `FIREBALL`.
 */
export const liveFireball: FireballConfig = { ...FIREBALL }

/** Copia os valores atuais da bola de fogo para `out` (sem alocar: roda a cada disparo). */
export function writeFireballShot(out: ShotSpec): ShotSpec {
  out.owner = 'player'
  out.speed = liveFireball.speed
  out.radius = liveFireball.radius
  out.damage = liveFireball.damage
  out.life = liveFireball.life
  return out
}

/** Recarga de um slot de magia. `cooldown` conta para baixo até 0. */
export type SpellSlot = { cooldown: number }

/**
 * Avança a recarga e diz se a magia sai neste passo.
 * Quem chama dispara o projétil; aqui só mora a regra de tempo.
 */
export function stepSpellSlot(slot: SpellSlot, wantsCast: boolean, cooldown: number, dt: number): boolean {
  slot.cooldown = Math.max(0, slot.cooldown - dt)
  if (!wantsCast || slot.cooldown > 0) return false
  slot.cooldown = cooldown
  return true
}
