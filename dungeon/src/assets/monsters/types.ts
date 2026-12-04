import type { RGB } from '../textures/lib'

/** Plano corporal: decide o esqueleto e o jeito de andar. */
export type BodyPlan = 'biped' | 'quadruped' | 'arachnid' | 'serpent' | 'floater'
export type Element = 'none' | 'fire' | 'ice' | 'poison'
export type SkinKind = 'flesh' | 'leather' | 'scales' | 'fur' | 'chitin'
export type SkinPattern = 'plain' | 'spots' | 'stripes'
export type AttackKind = 'bite' | 'claw' | 'sting' | 'gore' | 'projectile'
export type ProjectileKind = 'fireball' | 'iceShard' | 'venomSpit' | 'eyeBeam'
/** Agressivo persegue; territorial vigia e só ataca de perto; arisco foge. */
export type Temperament = 'aggressive' | 'territorial' | 'skittish'
export type DangerLevel = 1 | 2 | 3 | 4 | 5

export const PLAN_LABELS: Record<BodyPlan, string> = {
  biped: 'Bípede',
  quadruped: 'Quadrúpede',
  arachnid: 'Aracnídeo',
  serpent: 'Serpente',
  floater: 'Flutuante',
}
export const ELEMENT_LABELS: Record<Element, string> = { none: 'Nenhum', fire: 'Fogo', ice: 'Gelo', poison: 'Veneno' }
export const SKIN_LABELS: Record<SkinKind, string> = {
  flesh: 'Pele nua',
  leather: 'Couro',
  scales: 'Escamas',
  fur: 'Pelo',
  chitin: 'Quitina',
}
export const PATTERN_LABELS: Record<SkinPattern, string> = { plain: 'liso', spots: 'manchas', stripes: 'listras' }
export const ATTACK_LABELS: Record<AttackKind, string> = {
  bite: 'Mordida',
  claw: 'Garra',
  sting: 'Ferrão',
  gore: 'Chifrada',
  projectile: 'Projétil',
}
export const PROJECTILE_LABELS: Record<ProjectileKind, string> = {
  fireball: 'Bola de fogo',
  iceShard: 'Estilhaço de gelo',
  venomSpit: 'Cuspe venenoso',
  eyeBeam: 'Raio ocular',
}
export const TEMPERAMENT_LABELS: Record<Temperament, string> = {
  aggressive: 'Agressivo',
  territorial: 'Territorial',
  skittish: 'Arisco',
}
export const DANGER_LABELS: Record<DangerLevel, string> = {
  1: 'Inofensivo',
  2: 'Incômodo',
  3: 'Perigoso',
  4: 'Temível',
  5: 'Mortal',
}
/** Cor do selo de perigo (verde → vermelho → roxo). */
export const DANGER_COLORS: Record<DangerLevel, string> = {
  1: '#7fae5a',
  2: '#c3b84a',
  3: '#e0a84a',
  4: '#d8612f',
  5: '#c0304a',
}

export interface MonsterPalette {
  base: RGB
  /** Manchas/listras. */
  accent: RGB
  /** Barriga, focinho, lado claro. */
  light: RGB
  /** Chifres, dentes, espinhos, garras. */
  bone: RGB
  /** Íris (brilha no escuro). */
  eye: RGB
  /** Esclera; preta = olho de aranha (brilho seco). */
  sclera: RGB
}

/** Traços sorteados: tudo o que muda o corpo. */
export interface MonsterTraits {
  plan: BodyPlan
  /** Altura aproximada em metros (serpente: grossura × 4; ela é comprida). */
  size: number
  /** Corpulência 0,8 (magro) .. 1,3 (troncudo). */
  bulk: number
  eyes: number
  legs: number
  arms: number
  /** 0 ou 2: com asas, voa. */
  wings: number
  /** Tentáculos pendurados (só flutuantes). */
  tentacles: number
  tail: boolean
  horns: number
  /** Crista de espinhos nas costas. */
  spikes: boolean
  skin: SkinKind
  pattern: SkinPattern
  element: Element
  palette: MonsterPalette
}

/** Números derivados dos traços (ver stats.ts). */
export interface MonsterStats {
  health: number
  strength: number
  damage: number
  defense: number
  /** m/s */
  speed: number
  /** Alcance de visão, m. */
  sight: number
  /** Alcance do ataque principal, m. */
  attackRange: number
  attack: AttackKind
  projectile: ProjectileKind | null
  flies: boolean
  temperament: Temperament
  /** Pontuação de ameaça bruta (de onde sai o nível de perigo). */
  threat: number
  danger: DangerLevel
  dangerLabel: string
}

export interface MonsterSpec extends MonsterTraits {
  seed: number
  name: string
  stats: MonsterStats
}
