/**
 * Props: objetos do mundo feitos de um sprite + regras de fixação + (opcional) luz.
 * Novos props entram aqui e aparecem no /dev e no menu do sandbox.
 */

import type * as THREE from 'three'
import type { MaterialSource } from '../furniture/types'
import { buildMirror, MIRROR_SIZE } from './mirror'
import { buildWallTorch } from './wallTorch'

/** Onde o prop pode ser preso: face lateral, face de baixo (teto) ou de cima (chão). */
export type PropMount = 'wall' | 'ceiling' | 'floor'

export interface PropLight {
  color: number
  intensity: number
  /** Alcance em metros (a luz some suavemente até zero). */
  distance: number
  /** 0 = estável, 1 = tremula muito. */
  flicker: number
  /** Altura da luz relativa ao centro do sprite. */
  offsetY: number
}

/**
 * Modelo 3D de um prop (em vez do billboard). Coordenadas locais: origem no
 * ponto de fixação (centro do prop), frente para +Z (= normal da face).
 */
export interface PropModel {
  /**
   * Raiz do modelo. Tem que ser um Mesh que cubra o prop: o raycast do sandbox
   * testa só os filhos diretos do grupo de props, sem descer na hierarquia.
   */
  root: THREE.Mesh
  /** Superfície refletora: plano local XY voltado para +Z, UV 0..1, tamanho em metros. */
  mirror?: { surface: THREE.Mesh; width: number; height: number }
  /** Chama animada (billboard em pé) num ponto local; a luz do prop sai dela. */
  flame?: { sprite: string; size: [number, number]; position: THREE.Vector3 }
}

export interface PropDef {
  id: string
  name: string
  /** Sprite do billboard; em props com `model`, só a miniatura do catálogo. */
  sprite: string
  mount: PropMount
  /** Tamanho no mundo [largura, altura] em metros. */
  size: [number, number]
  /** Distância da parede (só para mount 'wall'). */
  wallOffset?: number
  light?: PropLight
  /** Prop com modelo 3D (ex.: espelho) em vez de billboard. */
  model?: (material: MaterialSource) => PropModel
}

export const MOUNT_LABELS: Record<PropMount, string> = {
  wall: 'parede',
  ceiling: 'teto',
  floor: 'chão',
}

export const props: PropDef[] = [
  {
    id: 'wall-torch',
    name: 'Tocha de Parede',
    sprite: 'wall-torch',
    mount: 'wall',
    size: [0.3, 0.6],
    // Modelo 3D (cabo a 45°) rente à parede; o sprite fica só de miniatura
    wallOffset: 0,
    model: buildWallTorch,
    light: { color: 0xff8a3c, intensity: 14, distance: 9, flicker: 0.35, offsetY: 0.3 },
  },
  {
    id: 'hanging-lantern',
    name: 'Lampião Pendurado',
    sprite: 'hanging-lantern',
    mount: 'ceiling',
    size: [0.45, 0.9],
    light: { color: 0xffc070, intensity: 12, distance: 9, flicker: 0.1, offsetY: -0.12 },
  },
  {
    id: 'mirror',
    name: 'Espelho',
    sprite: 'mirror',
    mount: 'wall',
    size: MIRROR_SIZE,
    // O modelo já começa rente à parede (costas em z = 0)
    wallOffset: 0,
    model: buildMirror,
  },
]

export function findProp(id: string): PropDef | undefined {
  return props.find((p) => p.id === id)
}

/** A face com essa normal aceita esse tipo de fixação? */
export function mountAccepts(mount: PropMount, normal: readonly [number, number, number]): boolean {
  if (mount === 'wall') return normal[1] === 0
  if (mount === 'ceiling') return normal[1] === -1
  return normal[1] === 1
}
