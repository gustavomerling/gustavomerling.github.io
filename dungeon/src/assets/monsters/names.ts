import { createRng, type Rng } from '../textures/rng'
import type { AttackKind, MonsterStats, MonsterTraits, ProjectileKind } from './types'

/**
 * Nomes a partir dos traços: [tamanho] Substantivo[-Ataque] [elemento] [voo] [de N Olhos].
 *
 * - Substantivo pelo plano corporal e pelos membros (Aranha/Octópode com 8
 *   pernas, Hexápode/Escaravelho com 6, Ciclope com 1 olho, Medusa com
 *   tentáculos...). Quem atira às vezes vira "Cuspidor", "Lançador"...
 * - Composto com hífen pelo ataque (Aranha-Lança, Bruto-Garra).
 * - Adjetivo do elemento (Ígneo, Gélido, Venenoso), concordando em gênero.
 * - Alado/Alada se tem asas; Flutuante se levita sem asas.
 * - Olhos (≠ 2): "de Seis Olhos" ou o morfema "Hexaocular"; 4 braços e
 *   6 patas também entram ("de Quatro Braços").
 * - Grande (≥ 2,2 m) / Pequeno (≤ 0,7 m) na frente.
 */

type Gender = 'm' | 'f'
type Noun = readonly [word: string, gender: Gender]
/** Adjetivo [masculino, feminino]. */
type Adj = readonly [string, string]

const NUMBERS = ['Zero', 'Um', 'Dois', 'Três', 'Quatro', 'Cinco', 'Seis', 'Sete', 'Oito']
const EYE_MORPHEME = ['', 'Monocular', 'Biocular', 'Triocular', 'Tetraocular', 'Pentaocular', 'Hexaocular', 'Heptaocular', 'Octocular']

const ELEMENT_ADJ: Record<'fire' | 'ice' | 'poison', Adj[]> = {
  fire: [
    ['Ígneo', 'Ígnea'],
    ['Flamejante', 'Flamejante'],
    ['Abrasador', 'Abrasadora'],
  ],
  ice: [
    ['Gélido', 'Gélida'],
    ['Glacial', 'Glacial'],
    ['Invernal', 'Invernal'],
  ],
  poison: [
    ['Venenoso', 'Venenosa'],
    ['Peçonhento', 'Peçonhenta'],
    ['Pútrido', 'Pútrida'],
  ],
}

const ATTACK_WORD: Record<Exclude<AttackKind, 'projectile'>, string[]> = {
  bite: ['Presa', 'Mandíbula'],
  claw: ['Garra', 'Navalha'],
  sting: ['Lança', 'Ferrão'],
  gore: ['Aríete', 'Chifre'],
}
const PROJECTILE_WORD: Record<ProjectileKind, string[]> = {
  fireball: ['Brasa', 'Fornalha'],
  iceShard: ['Geada', 'Estilha'],
  venomSpit: ['Cuspe', 'Bile'],
  eyeBeam: ['Raio', 'Lume'],
}
const SHOOTER_NOUN: Record<ProjectileKind, Noun[]> = {
  fireball: [
    ['Cuspidor', 'm'],
    ['Fornalha', 'f'],
  ],
  iceShard: [
    ['Lançador', 'm'],
    ['Geada', 'f'],
  ],
  venomSpit: [
    ['Cuspidor', 'm'],
    ['Escarrador', 'm'],
  ],
  eyeBeam: [
    ['Fitador', 'm'],
    ['Contemplador', 'm'],
  ],
}

const pick = <T>(rng: Rng, list: readonly T[]) => list[Math.floor(rng() * list.length)]

/** Substantivos possíveis para o corpo (os mais específicos entram por condição). */
function nouns(t: MonsterTraits): Noun[] {
  const out: Noun[] = []
  const add = (cond: boolean, ...n: Noun[]) => cond && out.push(...n)
  switch (t.plan) {
    case 'biped':
      add(true, ['Bruto', 'm'], ['Espreitador', 'm'], ['Carniçal', 'm'], ['Andarilho', 'm'], ['Fera', 'f'])
      add(t.size >= 1.8, ['Brutamontes', 'm'], ['Ogro', 'm'])
      add(t.size < 1, ['Diabrete', 'm'], ['Duende', 'm'])
      add(t.eyes === 1, ['Ciclope', 'm'], ['Ciclope', 'm'])
      add(t.wings > 0, ['Gárgula', 'f'])
      break
    case 'quadruped':
      add(true, ['Besta', 'f'], ['Fera', 'f'], ['Mastim', 'm'], ['Javardo', 'm'])
      add(t.legs === 4, ['Tetrápode', 'm'])
      add(t.legs === 6, ['Hexápode', 'm'], ['Hexápode', 'm'])
      add(t.size < 1.2, ['Galgo', 'm'])
      add(t.wings > 0 || t.horns > 0, ['Quimera', 'f'])
      add(t.wings > 0 && t.skin === 'scales', ['Draco', 'm'], ['Draco', 'm'])
      break
    case 'arachnid':
      if (t.legs === 8) add(true, ['Aranha', 'f'], ['Aranha', 'f'], ['Tecelã', 'f'], ['Octópode', 'm'])
      else add(true, ['Escaravelho', 'm'], ['Besouro', 'm'], ['Hexápode', 'm'])
      add(t.tail, ['Escorpião', 'm'], ['Escorpião', 'm'])
      break
    case 'serpent':
      add(true, ['Serpe', 'f'], ['Verme', 'm'], ['Rastejador', 'm'], ['Víbora', 'f'])
      add(t.arms > 0, ['Naja', 'f'])
      add(t.wings > 0, ['Dragonete', 'm'])
      break
    case 'floater':
      add(true, ['Vigia', 'm'], ['Observador', 'm'], ['Espectro', 'm'])
      add(t.eyes === 1, ['Olho', 'm'], ['Olho', 'm'])
      add(t.tentacles > 0, ['Medusa', 'f'], ['Medusa', 'f'])
      break
  }
  return out
}

export function monsterName(t: MonsterTraits, s: MonsterStats, seed: number): string {
  const rng = createRng(seed ^ 0x5eed1e55)
  let [noun, gender] = pick(rng, nouns(t))
  const adj = (a: Adj) => (gender === 'm' ? a[0] : a[1])

  // Quem atira às vezes é nomeado pelo tiro; senão o ataque entra no composto
  if (s.projectile && rng() < 0.35) [noun, gender] = pick(rng, SHOOTER_NOUN[s.projectile])
  else if (rng() < 0.4) {
    const word = s.projectile ? pick(rng, PROJECTILE_WORD[s.projectile]) : pick(rng, ATTACK_WORD[s.attack as Exclude<AttackKind, 'projectile'>])
    noun = `${noun}-${word}`
  }

  const before: string[] = []
  if (t.size >= 2.2) before.push(pick(rng, ['Grande', 'Enorme']))
  else if (t.size <= 0.7) before.push(adj(['Pequeno', 'Pequena']))

  const after: string[] = []
  if (t.element !== 'none') after.push(adj(pick(rng, ELEMENT_ADJ[t.element])))
  if (t.wings > 0) after.push(adj(['Alado', 'Alada']))
  else if (t.plan === 'floater') after.push('Flutuante')

  let phrase = ''
  const eyesInNoun = noun.startsWith('Ciclope') || noun.startsWith('Olho')
  if (t.eyes !== 2 && !eyesInNoun) {
    const word = t.eyes === 1 ? 'Olho' : 'Olhos'
    if (after.length < 2 && rng() < 0.4) after.push(EYE_MORPHEME[t.eyes])
    else phrase = `de ${NUMBERS[t.eyes]} ${word}`
  }
  if (!phrase && t.arms === 4) phrase = 'de Quatro Braços'
  if (!phrase && t.plan === 'quadruped' && t.legs === 6 && !noun.startsWith('Hexápode')) phrase = 'de Seis Patas'

  return [...before, noun, ...after, phrase].filter(Boolean).join(' ')
}
