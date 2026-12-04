import { mixRGB, scaleRGB, type RGB } from '../textures/lib'
import { createRng, type Rng } from '../textures/rng'
import { monsterName } from './names'
import { deriveStats } from './stats'
import type { BodyPlan, Element, MonsterPalette, MonsterSpec, MonsterTraits, SkinKind, SkinPattern } from './types'

/** Sorteio ponderado: [valor, peso][] */
function weighted<T>(rng: Rng, list: readonly (readonly [T, number])[]): T {
  const total = list.reduce((s, [, w]) => s + w, 0)
  let r = rng() * total
  for (const [v, w] of list) if ((r -= w) < 0) return v
  return list[list.length - 1][0]
}

const pick = <T>(rng: Rng, list: readonly T[]) => list[Math.floor(rng() * list.length)]
const range = (rng: Rng, a: number, b: number) => a + (b - a) * rng()

/** Faixa de tamanho (m) por plano; o sorteio puxa para os menores (gigante é raro). */
const SIZE: Record<BodyPlan, [number, number]> = {
  biped: [0.6, 3.0],
  quadruped: [0.5, 2.6],
  arachnid: [0.4, 2.0],
  serpent: [0.5, 2.2],
  floater: [0.5, 1.8],
}

/** Cores de base por elemento: o elemento "pinta" o bicho (dá para ler o perigo de longe). */
const BASES: Record<Element, RGB[]> = {
  none: [
    [104, 84, 62],
    [78, 82, 60],
    [120, 110, 96],
    [70, 60, 66],
    [138, 104, 70],
    [92, 70, 58],
    [60, 66, 74],
  ],
  fire: [
    [140, 46, 30],
    [96, 34, 28],
    [56, 40, 36],
    [160, 82, 34],
  ],
  ice: [
    [150, 176, 196],
    [96, 128, 160],
    [196, 206, 214],
    [70, 96, 128],
  ],
  poison: [
    [74, 110, 52],
    [96, 62, 112],
    [56, 84, 70],
    [130, 140, 50],
  ],
}
const EYES: Record<Element, RGB[]> = {
  none: [
    [236, 200, 70],
    [210, 60, 40],
    [230, 230, 210],
    [120, 220, 120],
  ],
  fire: [
    [255, 170, 40],
    [255, 220, 90],
  ],
  ice: [
    [120, 230, 255],
    [220, 250, 255],
  ],
  poison: [
    [170, 255, 80],
    [220, 110, 255],
  ],
}
const ACCENTS: Record<Element, RGB[]> = {
  none: [
    [40, 32, 26],
    [180, 160, 120],
    [120, 60, 40],
  ],
  fire: [
    [30, 22, 20],
    [230, 140, 40],
  ],
  ice: [
    [240, 248, 255],
    [40, 60, 96],
  ],
  poison: [
    [210, 220, 60],
    [40, 30, 50],
    [200, 80, 160],
  ],
}

function makePalette(rng: Rng, element: Element, skin: SkinKind): MonsterPalette {
  const jitter = (c: RGB) => scaleRGB(c, range(rng, 0.85, 1.15))
  const base = jitter(pick(rng, BASES[element]))
  const accent = mixRGB(pick(rng, ACCENTS[element]), base, 0.25)
  const light = mixRGB(base, [230, 214, 180], 0.4)
  const bone = pick(rng, [
    [222, 210, 180],
    [200, 186, 150],
    [60, 52, 48],
    [170, 150, 120],
  ] as RGB[])
  const eye = pick(rng, EYES[element])
  // Quitina e escamas: olho de inseto/réptil (preto brilhante ou amarelado)
  const sclera: RGB = skin === 'chitin' || rng() < 0.2 ? [18, 14, 16] : rng() < 0.5 ? [226, 220, 196] : [200, 170, 60]
  return { base, accent, light, bone, eye, sclera }
}

/** Sorteia os traços do corpo. Mesma seed = mesmo monstro. */
export function generateTraits(seed: number): MonsterTraits {
  const rng = createRng(seed)
  const plan = weighted<BodyPlan>(rng, [
    ['biped', 25],
    ['quadruped', 25],
    ['arachnid', 20],
    ['serpent', 15],
    ['floater', 15],
  ])
  const [lo, hi] = SIZE[plan]
  const size = Math.round((lo + (hi - lo) * rng() ** 1.6) * 100) / 100
  const bulk = Math.round(range(rng, 0.8, 1.3) * 100) / 100

  const legs =
    plan === 'biped' ? 2 : plan === 'quadruped' ? (rng() < 0.2 ? 6 : 4) : plan === 'arachnid' ? (rng() < 0.4 ? 6 : 8) : 0
  const arms =
    plan === 'biped'
      ? pick(rng, [0, 2, 2, 2, 4])
      : plan === 'arachnid'
        ? rng() < 0.35
          ? 2
          : 0
        : plan === 'serpent'
          ? rng() < 0.2
            ? 2
            : 0
          : 0
  const tentacles = plan === 'floater' ? pick(rng, [0, 2, 3, 4, 4]) : 0
  const wingChance: Record<BodyPlan, number> = { biped: 0.25, quadruped: 0.25, arachnid: 0.15, serpent: 0.2, floater: 0.2 }
  const wings = rng() < wingChance[plan] ? 2 : 0

  const eyes =
    plan === 'arachnid'
      ? pick(rng, [2, 4, 6, 8, 8])
      : plan === 'floater'
        ? pick(rng, [1, 1, 1, 3, 5, 7])
        : weighted(rng, [
            [1, 12],
            [2, 50],
            [3, 12],
            [4, 10],
            [5, 4],
            [6, 5],
            [7, 3],
            [8, 4],
          ])

  const tailChance: Record<BodyPlan, number> = { biped: 0.35, quadruped: 0.75, arachnid: 0.4, serpent: 0, floater: 0 }
  const tail = rng() < tailChance[plan]
  const horns = rng() < 0.35 ? pick(rng, [1, 2, 2]) : 0
  const spikes = plan !== 'serpent' && plan !== 'floater' && rng() < 0.25

  const skin = weighted<SkinKind>(
    rng,
    plan === 'arachnid'
      ? [
          ['chitin', 70],
          ['fur', 20],
          ['leather', 10],
        ]
      : plan === 'serpent'
        ? [
            ['scales', 70],
            ['leather', 20],
            ['flesh', 10],
          ]
        : plan === 'quadruped'
          ? [
              ['fur', 45],
              ['leather', 25],
              ['scales', 20],
              ['chitin', 10],
            ]
          : plan === 'floater'
            ? [
                ['flesh', 60],
                ['leather', 20],
                ['chitin', 20],
              ]
            : [
                ['flesh', 30],
                ['leather', 30],
                ['fur', 20],
                ['scales', 20],
              ],
  )
  const pattern = weighted<SkinPattern>(rng, [
    ['plain', 45],
    ['spots', 30],
    ['stripes', 25],
  ])
  const element = weighted<Element>(rng, [
    ['none', 55],
    ['fire', 15],
    ['ice', 15],
    ['poison', 15],
  ])
  const palette = makePalette(rng, element, skin)
  return { plan, size, bulk, eyes, legs, arms, wings, tentacles, tail, horns, spikes, skin, pattern, element, palette }
}

/** Monstro completo: traços, ficha (derivada dos traços) e nome. */
export function generateMonster(seed: number): MonsterSpec {
  const s = seed >>> 0
  const traits = generateTraits(s)
  const stats = deriveStats(traits)
  return { ...traits, seed: s, stats, name: monsterName(traits, stats, s) }
}

/** Seed nova (aleatória de verdade, para o botão de sortear / spawn). */
export const randomMonsterSeed = () => Math.floor(Math.random() * 0x7fffffff)
