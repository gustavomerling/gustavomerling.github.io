import type { Vector3 } from 'three'

export type Surface = 'asphalt' | 'dirt'
export type SurfaceMode = 'asphalt' | 'dirt' | 'mixed'

export interface TrackCrossing {
  /** Amostra da fita de cima (vira ponte). */
  upper: number
  /** Amostra da fita de baixo. */
  lower: number
  x: number
  z: number
}

/** Pista em escala de corrida (metros). Índice 0 = linha de largada. */
export interface Track {
  /** Centro da pista; y = altura (pontes). */
  points: Vector3[]
  /** Tangente 3D normalizada. */
  tangents: Vector3[]
  /** Vetor horizontal para a direita do sentido de corrida. */
  rights: Vector3[]
  /** Distância acumulada até cada amostra. */
  dist: number[]
  /** Raio de curvatura em XZ (para a IA frear). */
  radius: number[]
  surfaces: Surface[]
  crossings: TrackCrossing[]
  length: number
  halfWidth: number
  surfaceMode: SurfaceMode
  seed: number
  /** Escala usada (metros por unidade do elástico), centrada no centróide do elástico. */
  scale: number
}
