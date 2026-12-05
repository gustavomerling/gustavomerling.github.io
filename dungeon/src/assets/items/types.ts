import type * as THREE from 'three'
import type { Breakable, FurnitureModel, MaterialSource } from '../furniture'

export type ItemCategory = 'table' | 'writing' | 'treasure' | 'plant' | 'ground' | 'light' | 'character'

export const ITEM_CATEGORY_LABELS: Record<ItemCategory, string> = {
  table: 'Mesa e cozinha',
  writing: 'Escrita',
  treasure: 'Tesouro',
  plant: 'Plantas em vaso',
  ground: 'Plantas de chão',
  light: 'Luz',
  character: 'Personagens',
}

/** Plano que verga quando alguém passa (ver engine/flex). Geometria subdividida na altura. */
export interface FlexPart {
  mesh: THREE.Mesh
  /** ~1; menor = mais mole. */
  stiffness: number
}

export interface ItemModel extends FurnitureModel {
  /** Partes que vergam (arbustos, capim). */
  flex?: FlexPart[]
  /**
   * Modelo com esqueleto (personagens): chamado todo quadro enquanto visível.
   * As caixas de sombra são refeitas depois, seguindo as peças.
   */
  animate?: (dt: number, time: number) => void
}

/**
 * Objeto pequeno que fica EM CIMA de superfícies (mesa, estante, chão,
 * outro objeto). Posição livre, fora da grade; não bloqueia o jogador.
 * Coordenadas locais: centro da base em (0,0,0), frente para +Z.
 */
export interface ItemDef {
  id: string
  name: string
  category: ItemCategory
  /** Meia-largura aproximada (m), para o contorno de mira. */
  radius: number
  /** Altura (m). */
  height: number
  /** Quebrável com golpes (pote de barro). */
  breakable?: Breakable
  /** Texturas usadas (só para documentação no /dev). */
  textures: string[]
  /**
   * `seed` em [0,1): estável por posição, para variações (cor do livro,
   * quantas moedas...). O mesmo objeto no mesmo lugar sai sempre igual.
   */
  build(material: MaterialSource, seed: number): ItemModel
}
