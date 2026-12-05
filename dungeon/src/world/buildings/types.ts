/**
 * Tipos da planta de uma construção. A planta é DADO puro (nada de three.js
 * nem do mundo): blocos, formas de topo, móveis, objetos e props em
 * coordenadas LOCAIS. placeBuilding gira/translada e escreve no mundo.
 *
 * Coordenadas locais: a caixa da planta começa em (0, 0) no XZ (beiral e
 * varanda incluídos); y = 0 é o topo do piso do térreo (o "chão" da rua na
 * porta). A frente (rua, porta de entrada) fica sempre do lado +Z.
 */

import type { Cell, CornerHeights } from '../BlockWorld'

export type ArchetypeId = 'cottage' | 'townhouse' | 'tavern' | 'shop' | 'chapel' | 'barn'

export type RoomTypeId =
  | 'bedroom'
  | 'kitchen'
  | 'dining'
  | 'common'
  | 'pantry'
  | 'study'
  | 'shop'
  | 'workshop'
  | 'nave'
  | 'sacristy'
  | 'guard'
  | 'cellar'
  | 'attic'
  | 'stable'
  | 'hall'
  | 'living'

/** Tipo do andar: porão (enterrado), térreo, superior, sótão (sob o telhado). */
export type StoryKind = 'cellar' | 'ground' | 'upper' | 'attic'

export interface PlanBlock {
  x: number
  y: number
  z: number
  tex: string
  /** Topo inclinado (telhado, degraus de meio bloco, balcão). */
  shape?: CornerHeights
}

export interface PlanFurniture {
  id: string
  /** Célula de origem (canto mínimo da área ocupada). */
  x: number
  y: number
  z: number
  /** 0 = frente para +Z, 1 = +X, 2 = -Z, 3 = -X. */
  rot: number
  open?: boolean
}

export interface PlanItem {
  id: string
  /** Centro da base (metros, livre). */
  x: number
  y: number
  z: number
  yaw: number
}

export interface PlanProp {
  id: string
  /** Bloco de apoio. */
  cell: Cell
  /** Normal da face onde o prop está preso. */
  normal: Cell
}

export interface PlanStory {
  index: number
  kind: StoryKind
  /** Topo da laje do piso (o ar começa aqui). */
  floorY: number
  /** Altura livre das paredes (ar). A laje de cima / o telhado começa em floorY + wallH. */
  wallH: number
}

export interface PlanRoom {
  id: number
  type: RoomTypeId
  story: number
  /** Retângulo interno (inclusive). */
  x0: number
  z0: number
  x1: number
  z1: number
  floorY: number
  /** Células de chão utilizáveis (sem escada nem vão de escada). */
  cells: [number, number][]
}

export interface PlanDoor {
  x: number
  y: number
  z: number
  /** Salas dos dois lados (-1 = rua). */
  a: number
  b: number
  /** Eixo da parede: 'x' = parede corre em X (porta olha ±Z). */
  axis: 'x' | 'z'
  /** Vão aberto (arco) em vez de porta de madeira. */
  open: boolean
  exterior: boolean
}

export interface PlanStair {
  /** Andar de baixo → andar de cima (from + 1). */
  from: number
  /** Células do módulo (degraus maciços) no andar de baixo. */
  cells: [number, number][]
  /** Célula de chão (andar de baixo) de onde se sobe. */
  entry: [number, number]
  /** Célula de chão (andar de cima) onde se chega. */
  exit: [number, number]
}

export interface PlanWindow {
  x: number
  y: number
  z: number
  rot: number
  id: string
  room: number
}

export interface BuildingPlan {
  seed: number
  archetype: ArchetypeId
  /** Tamanho da caixa da planta (XZ), beiral e varanda incluídos. */
  size: { w: number; d: number }
  /** Retângulo das paredes externas (inclusive). */
  shell: { x0: number; z0: number; x1: number; z1: number }
  /** Faixa de y usada (do fundo do porão/fundação ao topo do telhado/chaminé). */
  minY: number
  maxY: number
  stories: PlanStory[]
  rooms: PlanRoom[]
  doors: PlanDoor[]
  windows: PlanWindow[]
  stairs: PlanStair[]
  blocks: PlanBlock[]
  /** Células que precisam ficar vazias (miolo das salas, vãos de porta/janela). */
  air: Cell[]
  /**
   * Colunas de fundação: do `top` para baixo até achar chão (terreno
   * irregular). [x, z, top, textura].
   */
  foundation: [number, number, number, string][]
  furniture: PlanFurniture[]
  items: PlanItem[]
  props: PlanProp[]
  /** Porta de entrada: célula da porta, célula de fora (onde se pisa) e a direção da rua. */
  entrance: { door: Cell; outside: Cell; facing: Cell }
}

export interface GenerateOptions {
  seed: number
  archetype?: ArchetypeId
  /** Número total de cômodos (aproximado: o lote e o arquétipo limitam). */
  rooms?: number
  /** Andares acima do chão (sem contar porão; sótão conta). */
  floors?: number
  /** Tamanho máximo do lote em XZ (beiral e varanda incluídos). */
  lot?: { w: number; d: number }
}
