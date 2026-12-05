import type * as THREE from 'three'
import type { PropLight } from '../props'

/**
 * Fornece o material de uma textura do registro (o mundo decide sombras etc.).
 * `variant` 'glass' = translúcido pelo alfa da textura (vitrais);
 * 'cutout' = recortado pelo alfa, dos dois lados (folhagem).
 */
export type MaterialSource = (textureId: string, variant?: 'solid' | 'glass' | 'cutout') => THREE.Material

type Vec3 = readonly [number, number, number]

/** Chama/sprite animado preso ao móvel (vira billboard; não faz sombra). */
export interface FurnitureFlame {
  sprite: string
  /** [largura, altura] em metros */
  size: readonly [number, number]
  /** Centro do sprite, coordenadas locais */
  position: Vec3
}

/** Luz emitida pelo móvel (vai para o mesmo pool das tochas). */
export interface FurnitureLight {
  light: PropLight
  /** Posição local da luz. Não pode ficar dentro de uma peça (a peça a taparia). */
  position: Vec3
}

/**
 * Instância 3D de um móvel. Coordenadas locais: centro da base em (0,0,0), frente para +Z.
 * Meshes com `userData.noShadow = true` não fazem sombra (detalhes miúdos, tapetes).
 */
export interface FurnitureModel {
  root: THREE.Object3D
  /**
   * Só para móveis que abrem. `amount` 0 = fechado, 1 = aberto;
   * `dir` ±1 = para qual lado abre (+1 → afasta-se de quem está em +Z).
   */
  setOpen?(amount: number, dir: number): void
  flames?: FurnitureFlame[]
  lights?: FurnitureLight[]
}

/** Quando o móvel bloqueia passagem (colisão) e luz (sombra de voxel). */
export type FurnitureBlocking = 'always' | 'when-closed' | 'never'

export type FurnitureCategory = 'house' | 'storage' | 'light' | 'structure' | 'craft' | 'village'

export const FURNITURE_CATEGORY_LABELS: Record<FurnitureCategory, string> = {
  house: 'Casa',
  storage: 'Armazenamento',
  light: 'Luz e fogo',
  structure: 'Estruturas',
  craft: 'Ofícios',
  village: 'Vila',
}

/** Quebra com golpes (espada, flecha, bola de fogo) e pode soltar objetos. */
export interface Breakable {
  /** Pontos de vida (espada ~22 por golpe). */
  hp: number
  /** Timbre e cor das lascas. */
  material: 'wood' | 'clay'
  /** Chance (0..1) de soltar um objeto ao quebrar. */
  dropChance?: number
  /** Pega fogo com bola de fogo (queima e se desfaz). */
  flammable?: boolean
}

export interface FurnitureDef {
  id: string
  name: string
  category: FurnitureCategory
  /** Células ocupadas [largura X, altura Y, profundidade Z] na rotação 0. */
  size: Vec3
  /** Bloqueia o jogador (colisão por célula). */
  blocks: FurnitureBlocking
  /**
   * Marca as células como sólidas no campo de voxels quando bloqueia. Padrão
   * false: as peças já fazem sombra com o formato exato. Use true só para o que
   * fecha passagem de luz por inteiro (porta).
   */
  voxelShadow?: boolean
  /** Fica no chão sem ocupar a célula: outros móveis podem ir em cima (tapete). */
  floorCover?: boolean
  /**
   * Dá para sentar/deitar com E. `eye`: posição do olho, em coordenadas locais
   * (olhando para +Z). `pitch`: inclinação inicial da cabeça (deitado ≈ olhar
   * para o teto). `pose` muda só o texto da dica.
   */
  seat?: { eye: Vec3; pitch?: number; pose?: 'sit' | 'lie' }
  /** Outro igual pode ser empilhado em cima (caixotes). */
  stackable?: boolean
  /** Pode ser aberto/fechado com E. */
  openable?: boolean
  /** Rótulos de abrir/fechar (padrão "abrir"/"fechar"). */
  openVerbs?: readonly [string, string]
  /** Segundos para abrir/fechar. */
  openTime?: number
  /**
   * Chamas e luz só quando "aberto" (fogueira: abrir = acender, fechar = apagar).
   */
  litWhenOpen?: boolean
  /** Nasce aberto ao ser colocado (fogueira já acesa). */
  startsOpen?: boolean
  /** Dá para subir andando para a frente encostado (escada de mão). */
  climbable?: boolean
  /** Descansar a até este raio (m), aceso, recupera vida mais rápido. */
  warmth?: number
  /** Quebrável com golpes. */
  breakable?: Breakable
  /** Texturas usadas (só para documentação no /dev). */
  textures: string[]
  /**
   * `seed` em [0,1): estável por posição. Use com `textureVariant` para cada
   * tapete, estante ou vitral sair diferente.
   */
  build(material: MaterialSource, seed: number): FurnitureModel
}
