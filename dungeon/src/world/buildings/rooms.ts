/**
 * Biblioteca de tipos de cômodo e de arquétipos de construção.
 *
 * Cada cômodo declara piso, janelas, luz e uma lista de "peças" (features):
 * móveis por id (com alternativas — a primeira que existir no catálogo é
 * usada), quantidade, e objetos que vão em cima. O decorador (decorate.ts)
 * interpreta as peças mantendo portas, escadas e caminhos livres.
 */

import type { ArchetypeId, RoomTypeId } from './types'

/** Como a peça é posta no cômodo. */
export type FeatureKind =
  /** costas na parede (1 célula) */
  | 'wall'
  /** canto (duas paredes) */
  | 'corner'
  /** miolo da sala */
  | 'center'
  /** 2 células ao longo da parede (mesa comprida, banco, altar, lareira...) */
  | 'wall2'
  /** cabeceira na parede */
  | 'bed'
  /** mesa comprida + dois bancos */
  | 'dining'
  /** mesa + cadeira */
  | 'desk'
  /** lareira encostada numa parede EXTERNA (ganha chaminé) */
  | 'fireplace'
  /** fileiras de bancos viradas para o fundo (capela) */
  | 'pews'
  /** objetos soltos no chão */
  | 'floor'

export interface Feature {
  kind: FeatureKind
  /** Alternativas de id (móvel; em 'floor', objetos). */
  ids: string[]
  /** Quantidade [mín, máx]. */
  n: [number, number]
  /** Chance de a peça aparecer (padrão 1). */
  p?: number
  /** Objetos em cima (sorteados desta lista, 1..3 por móvel). */
  items?: string[]
}

export interface RoomType {
  id: RoomTypeId
  name: string
  /** Menor lado interno aceito. */
  minSide: number
  /** Textura do piso. */
  floor: string
  /** 0 = sem janela, 1 = poucas, 2 = muitas. */
  windows: 0 | 1 | 2
  /** Vitral em vez de postigo. */
  leaded?: boolean
  /** Tochas por ~20 células de chão. */
  torches: number
  /** Lampião pendurado no meio (salas grandes). */
  lantern?: boolean
  features: Feature[]
}

const TABLEWARE = ['plate', 'bowl', 'goblet', 'jug', 'candle']
const WRITING = ['open-book', 'book', 'book-stack', 'scroll', 'inkwell', 'candle']

export const ROOM_TYPES: Record<RoomTypeId, RoomType> = {
  bedroom: {
    id: 'bedroom',
    name: 'Quarto',
    minSide: 3,
    floor: 'wood-planks',
    windows: 1,
    torches: 0.6,
    features: [
      { kind: 'bed', ids: ['bed'], n: [1, 2] },
      { kind: 'wall', ids: ['chest'], n: [1, 1], items: ['candle', 'book'] },
      { kind: 'corner', ids: ['wardrobe'], n: [0, 1], p: 0.7 },
      { kind: 'wall', ids: ['wooden-table'], n: [0, 1], p: 0.5, items: ['candle', 'jug', 'flower-pot'] },
      { kind: 'center', ids: ['rug'], n: [0, 1], p: 0.5 },
    ],
  },
  kitchen: {
    id: 'kitchen',
    name: 'Cozinha',
    minSide: 3,
    floor: 'cobblestone',
    windows: 1,
    torches: 0.5,
    features: [
      { kind: 'fireplace', ids: ['fireplace'], n: [1, 1] },
      { kind: 'corner', ids: ['cauldron'], n: [0, 1], p: 0.7 },
      { kind: 'center', ids: ['wooden-table'], n: [1, 1], items: ['bowl', 'jug', 'plate', 'candle'] },
      { kind: 'wall', ids: ['barrel', 'crate'], n: [1, 3], items: ['jug', 'bowl'] },
    ],
  },
  dining: {
    id: 'dining',
    name: 'Sala de jantar',
    minSide: 4,
    floor: 'wood-planks',
    windows: 2,
    torches: 0.8,
    lantern: true,
    features: [
      { kind: 'dining', ids: ['long-table'], n: [1, 2], items: TABLEWARE },
      { kind: 'corner', ids: ['candelabra'], n: [1, 1] },
      { kind: 'wall', ids: ['chest', 'barrel'], n: [0, 2] },
    ],
  },
  common: {
    id: 'common',
    name: 'Salão da taverna',
    minSide: 5,
    floor: 'wood-planks',
    windows: 2,
    torches: 1,
    lantern: true,
    features: [
      { kind: 'fireplace', ids: ['fireplace'], n: [1, 1], p: 0.8 },
      { kind: 'wall2', ids: ['long-table'], n: [1, 1], items: ['jug', 'goblet', 'goblet', 'coins'] },
      { kind: 'dining', ids: ['long-table'], n: [1, 3], items: TABLEWARE },
      { kind: 'center', ids: ['wooden-table'], n: [0, 2], items: ['goblet', 'jug', 'candle'] },
      { kind: 'wall', ids: ['barrel'], n: [2, 4], items: ['goblet'] },
      { kind: 'wall', ids: ['stool', 'wooden-chair'], n: [1, 3] },
    ],
  },
  pantry: {
    id: 'pantry',
    name: 'Despensa',
    minSide: 3,
    floor: 'cobblestone',
    windows: 0,
    torches: 0.6,
    features: [
      { kind: 'wall', ids: ['barrel'], n: [2, 4] },
      { kind: 'corner', ids: ['crate-stack', 'crate'], n: [1, 2] },
      { kind: 'wall', ids: ['crate'], n: [1, 3], items: ['jug', 'bowl'] },
      { kind: 'wall', ids: ['chest'], n: [0, 1], p: 0.5 },
    ],
  },
  study: {
    id: 'study',
    name: 'Biblioteca / escritório',
    minSide: 3,
    floor: 'wood-planks',
    windows: 1,
    leaded: true,
    torches: 0.6,
    features: [
      { kind: 'wall', ids: ['bookshelf'], n: [2, 6], items: ['book-stack', 'book'] },
      { kind: 'desk', ids: ['wooden-table'], n: [1, 1], items: WRITING },
      { kind: 'center', ids: ['rug'], n: [0, 1], p: 0.6 },
      { kind: 'corner', ids: ['candelabra'], n: [0, 1], p: 0.6 },
      { kind: 'floor', ids: ['book', 'scroll', 'open-scroll'], n: [0, 2] },
    ],
  },
  shop: {
    id: 'shop',
    name: 'Loja',
    minSide: 4,
    floor: 'wood-planks',
    windows: 2,
    torches: 0.8,
    lantern: true,
    features: [
      { kind: 'wall2', ids: ['market-stall', 'long-table'], n: [1, 2], items: ['coins', 'jug', 'bowl', 'goblet', 'book'] },
      { kind: 'wall', ids: ['crate', 'barrel', 'chest'], n: [2, 5], items: ['jug', 'bowl', 'coins'] },
      { kind: 'corner', ids: ['crate-stack'], n: [0, 1], p: 0.6 },
      { kind: 'wall', ids: ['bookshelf'], n: [0, 2], p: 0.5, items: ['book-stack'] },
    ],
  },
  workshop: {
    id: 'workshop',
    name: 'Oficina / ferraria',
    minSide: 3,
    floor: 'dirt',
    windows: 1,
    torches: 0.8,
    features: [
      { kind: 'center', ids: ['anvil'], n: [1, 1] },
      { kind: 'corner', ids: ['cauldron'], n: [1, 1] },
      { kind: 'wall', ids: ['wooden-table'], n: [1, 1], items: ['bowl', 'jug', 'candle'] },
      { kind: 'wall', ids: ['crate', 'barrel'], n: [1, 3] },
    ],
  },
  nave: {
    id: 'nave',
    name: 'Nave da capela',
    minSide: 5,
    floor: 'old-stone',
    windows: 2,
    leaded: true,
    torches: 0.7,
    lantern: true,
    features: [
      { kind: 'pews', ids: ['wooden-bench'], n: [2, 8] },
      { kind: 'corner', ids: ['candelabra'], n: [2, 2] },
      { kind: 'corner', ids: ['stone-column'], n: [0, 2], p: 0.5 },
    ],
  },
  sacristy: {
    id: 'sacristy',
    name: 'Sacristia',
    minSide: 3,
    floor: 'old-stone',
    windows: 1,
    leaded: true,
    torches: 0.6,
    features: [
      { kind: 'wall', ids: ['chest'], n: [1, 2], items: ['goblet', 'coins', 'candle'] },
      { kind: 'wall', ids: ['bookshelf'], n: [1, 2], items: ['book'] },
      { kind: 'desk', ids: ['wooden-table'], n: [0, 1], items: WRITING },
    ],
  },
  guard: {
    id: 'guard',
    name: 'Sala da guarda',
    minSide: 3,
    floor: 'cobblestone',
    windows: 1,
    torches: 1,
    features: [
      { kind: 'center', ids: ['wooden-table'], n: [1, 1], items: ['goblet', 'jug', 'coins', 'candle'] },
      { kind: 'wall', ids: ['stool', 'wooden-chair'], n: [1, 3] },
      { kind: 'wall', ids: ['chest', 'crate'], n: [1, 2] },
      { kind: 'bed', ids: ['bed'], n: [0, 2], p: 0.5 },
    ],
  },
  cellar: {
    id: 'cellar',
    name: 'Porão',
    minSide: 3,
    floor: 'dirt',
    windows: 0,
    torches: 0.8,
    features: [
      { kind: 'wall', ids: ['barrel'], n: [2, 6] },
      { kind: 'corner', ids: ['crate-stack', 'crate'], n: [1, 3] },
    ],
  },
  attic: {
    id: 'attic',
    name: 'Sótão',
    minSide: 3,
    floor: 'wood-planks',
    windows: 1,
    torches: 0.4,
    features: [
      { kind: 'wall', ids: ['crate', 'chest', 'barrel'], n: [2, 5] },
      { kind: 'corner', ids: ['crate-stack'], n: [0, 1] },
      { kind: 'bed', ids: ['bed'], n: [0, 1], p: 0.4 },
    ],
  },
  stable: {
    id: 'stable',
    name: 'Estábulo / celeiro',
    minSide: 4,
    floor: 'dirt',
    windows: 1,
    torches: 0.5,
    lantern: true,
    features: [
      { kind: 'wall', ids: ['haystack', 'crate'], n: [3, 8] },
      { kind: 'corner', ids: ['crate-stack', 'barrel'], n: [1, 2] },
      { kind: 'wall', ids: ['handcart', 'barrel'], n: [0, 1] },
      { kind: 'wall', ids: ['wooden-fence'], n: [0, 4], p: 0.7 },
      { kind: 'corner', ids: ['ladder'], n: [0, 1], p: 0.5 },
    ],
  },
  hall: {
    id: 'hall',
    name: 'Corredor / escada',
    minSide: 2,
    floor: 'wood-planks',
    windows: 1,
    torches: 1,
    features: [{ kind: 'wall', ids: ['wooden-chair', 'chest'], n: [0, 1], p: 0.4 }],
  },
  living: {
    id: 'living',
    name: 'Sala com lareira',
    minSide: 3,
    floor: 'wood-planks',
    windows: 1,
    torches: 0.5,
    features: [
      { kind: 'fireplace', ids: ['fireplace'], n: [1, 1] },
      { kind: 'center', ids: ['rug'], n: [0, 1], p: 0.8 },
      { kind: 'center', ids: ['wooden-table'], n: [1, 1], items: ['jug', 'bowl', 'candle'] },
      { kind: 'wall', ids: ['wooden-chair', 'stool'], n: [1, 2] },
      { kind: 'bed', ids: ['bed'], n: [0, 1], p: 0.5 },
      { kind: 'wall', ids: ['chest', 'barrel'], n: [0, 2] },
    ],
  },
}

export interface Archetype {
  id: ArchetypeId
  name: string
  /** Largura (X) e profundidade (Z) das paredes externas [mín, máx]. */
  w: [number, number]
  d: [number, number]
  /** Andares [mín, máx]. */
  floors: [number, number]
  /** Altura livre do térreo (andares de cima: 3). */
  groundH: number
  /** Cômodos totais [mín, máx] (padrão do sorteio). */
  rooms: [number, number]
  /** Tipo do cômodo da porta. */
  entry: RoomTypeId
  /** Programa do térreo (em ordem de prioridade) e dos andares de cima. */
  ground: RoomTypeId[]
  upper: RoomTypeId[]
  /** Paredes externas: térreo e andares de cima. */
  wallGround: string[]
  wallUpper: string[]
  /** Paredes internas. */
  inner: string
  roof: string[]
  /** Moldura de madeira nos cantos e na linha dos pisos dos andares de cima. */
  timber: boolean
  /** Porta dupla (celeiro). */
  wideDoor?: boolean
}

export const ARCHETYPES: Record<ArchetypeId, Archetype> = {
  cottage: {
    id: 'cottage',
    name: 'Chalé',
    w: [7, 9],
    d: [6, 8],
    floors: [1, 1],
    groundH: 3,
    rooms: [1, 3],
    entry: 'living',
    ground: ['bedroom', 'kitchen', 'pantry'],
    upper: [],
    wallGround: ['stone-wall', 'plaster-wall'],
    wallUpper: ['plaster-wall'],
    inner: 'plaster-wall',
    roof: ['wood-planks', 'old-stone'],
    timber: true,
  },
  townhouse: {
    id: 'townhouse',
    name: 'Sobrado',
    w: [7, 9],
    d: [12, 14],
    floors: [2, 3],
    groundH: 3,
    rooms: [4, 7],
    entry: 'hall',
    ground: ['kitchen', 'dining', 'workshop', 'pantry'],
    upper: ['bedroom', 'study', 'bedroom', 'attic'],
    wallGround: ['stone-wall', 'old-stone'],
    wallUpper: ['plaster-wall'],
    inner: 'plaster-wall',
    roof: ['old-stone', 'wood-planks'],
    timber: true,
  },
  tavern: {
    id: 'tavern',
    name: 'Taverna / estalagem',
    w: [12, 15],
    d: [12, 14],
    floors: [2, 2],
    groundH: 3,
    rooms: [5, 9],
    entry: 'common',
    ground: ['kitchen', 'pantry', 'dining'],
    upper: ['bedroom', 'bedroom', 'bedroom', 'bedroom', 'study', 'bedroom'],
    wallGround: ['stone-wall'],
    wallUpper: ['plaster-wall'],
    inner: 'plaster-wall',
    roof: ['wood-planks', 'old-stone'],
    timber: true,
  },
  shop: {
    id: 'shop',
    name: 'Loja / ferraria',
    w: [8, 10],
    d: [12, 13],
    floors: [2, 2],
    groundH: 3,
    rooms: [3, 5],
    entry: 'shop',
    ground: ['workshop', 'pantry'],
    upper: ['bedroom', 'kitchen', 'study'],
    wallGround: ['stone-wall', 'old-stone'],
    wallUpper: ['plaster-wall'],
    inner: 'plaster-wall',
    roof: ['wood-planks'],
    timber: true,
  },
  chapel: {
    id: 'chapel',
    name: 'Capela',
    w: [8, 10],
    d: [12, 16],
    floors: [1, 1],
    groundH: 4,
    rooms: [1, 2],
    entry: 'nave',
    ground: ['sacristy'],
    upper: [],
    wallGround: ['old-stone', 'stone-wall'],
    wallUpper: ['old-stone'],
    inner: 'old-stone',
    roof: ['old-stone', 'cave-rock'],
    timber: false,
  },
  barn: {
    id: 'barn',
    name: 'Celeiro',
    w: [9, 11],
    d: [11, 14],
    floors: [1, 1],
    groundH: 4,
    rooms: [1, 2],
    entry: 'stable',
    ground: ['pantry'],
    upper: [],
    wallGround: ['wood-planks'],
    wallUpper: ['wood-planks'],
    inner: 'wood-planks',
    roof: ['wood-planks'],
    timber: false,
    wideDoor: true,
  },
}

export const ARCHETYPE_IDS = Object.keys(ARCHETYPES) as ArchetypeId[]
