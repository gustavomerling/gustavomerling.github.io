import type { AttackKind, DangerLevel, MonsterStats, MonsterTraits, ProjectileKind, SkinKind, Temperament } from './types'
import { DANGER_LABELS } from './types'

/**
 * Ficha do monstro, DERIVADA dos traços (nada é sorteado aqui):
 *
 * - massa m = tamanho² × corpulência.
 * - Força: cresce com tamanho × corpulência; +braços; quadrúpede/serpente +;
 *   chifres +. (1..20)
 * - Defesa: couraça da pele (pele nua 0, pelo 1, couro 2, escamas 4,
 *   quitina 6) + espinhos 2 + chifres + tamanho. (0..20)
 * - Vida: 6 + 24·m + 1,5·defesa (+4 com 6 pernas ou mais).
 * - Projétil: elemento + (3+ olhos e ≥ 0,9 m, ou ≥ 1,6 m, ou flutuante) = cuspe/sopro
 *   elemental; sem elemento, 6+ olhos (ou flutuante de um olho) = raio ocular.
 * - Ataque corpo a corpo: aracnídeo com cauda = ferrão; flutuante com
 *   tentáculos = ferrão; quadrúpede com chifres = chifrada; com braços = garra;
 *   o resto morde.
 * - Dano: 1 + 0,8·força·(peso do ataque) + 2 se elementar (+2 ferrão venenoso).
 * - Velocidade: base do plano (quadrúpede/aracnídeo correm, flutuante
 *   vagueia), +6 pernas, ×1,35 com asas, mais lento quanto mais pesado.
 * - Visão: 4 + 3,2·√olhos + tamanho/2 (+2 voando).
 * - Temperamento: chifres, espinhos, elemento, tamanho grande, muitos olhos e
 *   ataque de ferrão/chifre somam; bicho pequeno subtrai. ≥2 agressivo,
 *   1 ou atirador = territorial, senão arisco.
 * - Perigo 1..5: soma ponderada de vida, dano, velocidade e defesa, mais
 *   bônus por projétil, voo e agressividade.
 */

const ARMOR: Record<SkinKind, number> = { flesh: 0, fur: 1, leather: 2, scales: 4, chitin: 6 }
const ATTACK_WEIGHT: Record<AttackKind, number> = { bite: 1, claw: 0.9, sting: 1.1, gore: 1.2, projectile: 0.8 }
const BASE_SPEED = { biped: 1.6, quadruped: 2.8, arachnid: 2.6, serpent: 1.5, floater: 1.1 } as const

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
const r1 = (v: number) => Math.round(v * 10) / 10

/** Limiares da pontuação de ameaça para cada nível de perigo. */
export const DANGER_STEPS = [12.5, 17, 23, 30]

export function deriveStats(t: MonsterTraits): MonsterStats {
  const { plan, size, bulk, eyes, legs, arms, horns, spikes, element } = t
  const m = size * size * bulk
  const flies = t.wings > 0 || plan === 'floater'
  const elemental = element !== 'none'

  const strength = clamp(
    Math.round(1 + 5.5 * size * bulk + 1.2 * arms + (plan === 'quadruped' ? 1.5 : plan === 'serpent' ? 1 : 0) + horns * 0.5),
    1,
    20,
  )
  const defense = clamp(Math.round(ARMOR[t.skin] + (spikes ? 2 : 0) + horns * 0.5 + size * 1.5), 0, 20)
  const health = Math.round(6 + 24 * m + defense * 1.5 + (legs >= 6 ? 4 : 0))

  let projectile: ProjectileKind | null = null
  if (elemental && ((eyes >= 3 && size >= 0.9) || size >= 1.6 || plan === 'floater'))
    projectile = element === 'fire' ? 'fireball' : element === 'ice' ? 'iceShard' : 'venomSpit'
  else if (eyes >= 6 || (plan === 'floater' && eyes === 1)) projectile = 'eyeBeam'

  let melee: AttackKind = 'bite'
  if ((plan === 'arachnid' && t.tail) || (plan === 'floater' && t.tentacles > 0)) melee = 'sting'
  else if (plan === 'quadruped' && horns > 0) melee = 'gore'
  else if (arms > 0) melee = 'claw'
  const attack: AttackKind = projectile ? 'projectile' : melee

  const damage = Math.max(
    1,
    Math.round(1 + strength * 0.8 * ATTACK_WEIGHT[attack] + (elemental ? 2 : 0) + (melee === 'sting' && element === 'poison' ? 2 : 0)),
  )

  let speed = BASE_SPEED[plan] + (legs >= 6 ? 0.3 : 0)
  if (t.wings > 0) speed *= 1.35
  speed = clamp(r1(speed * Math.max(0.45, 1.15 - 0.12 * size * bulk)), 0.6, 5)

  const sight = Math.round(4 + 3.2 * Math.sqrt(eyes) + size * 0.5 + (flies ? 2 : 0))
  const attackRange = projectile ? Math.round(5 + eyes * 0.6 + size) : r1(0.6 + 0.35 * size + (melee === 'sting' || melee === 'gore' ? 0.3 : 0))

  const score =
    horns +
    (spikes ? 1 : 0) +
    (elemental ? 1 : 0) +
    (size > 1.6 ? 1 : 0) +
    (eyes >= 4 ? 1 : 0) +
    (melee === 'sting' || melee === 'gore' ? 1 : 0) -
    (size < 0.8 ? 1 : 0)
  const temperament: Temperament = score >= 2 ? 'aggressive' : score === 1 || projectile ? 'territorial' : 'skittish'

  const threat =
    health * 0.08 +
    damage * 0.9 +
    speed * 0.8 +
    defense * 0.35 +
    (projectile ? 3 : 0) +
    (flies ? 2 : 0) +
    (temperament === 'aggressive' ? 2 : 0)
  const danger = (1 + DANGER_STEPS.filter((s) => threat >= s).length) as DangerLevel

  return {
    threat: Math.round(threat * 10) / 10,
    health,
    strength,
    damage,
    defense,
    speed,
    sight,
    attackRange,
    attack,
    projectile,
    flies,
    temperament,
    danger,
    dangerLabel: DANGER_LABELS[danger],
  }
}
