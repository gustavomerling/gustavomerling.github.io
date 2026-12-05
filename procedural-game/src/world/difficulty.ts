/**
 * Dificuldade por profundidade (M4): o andar vira números que o gerador e o combate leem.
 * A run tem `RUN_FLOORS` andares; o último termina num chefe na sala de saída.
 * A curva é uma tabela, um andar por linha, para ajustar jogando. Depois do último andar ela para de subir.
 */

export type Threat = {
  /** Andar da run, a partir de 1. */
  floor: number
  /**
   * Inimigos a mais no orçamento de cada sala. Pode ser fracionário: 0,4 = cada sala tem 40% de chance
   * de ganhar um a mais. Assim a curva sobe aos poucos, e não em degraus de +1 por sala.
   */
  extraEnemies: number
  /** Multiplica a velocidade do projétil inimigo. */
  boltSpeed: number
  /** Multiplica o intervalo entre disparos (< 1 = atira mais vezes). */
  fireInterval: number
}

/** Andares da run. O último tem o chefe e o portal dele leva à vitória. */
export const RUN_FLOORS = 5

type CurveRow = Omit<Threat, 'floor'>

/**
 * Uma linha por andar. Pressão de projéteis (inimigos por sala × velocidade ÷ intervalo), em relação ao
 * andar 1 (medido em 30 seeds): 1 → 1,3 → 1,6 → 2,0 → 2,3. Inimigos por andar: 17 → 20 → 22 → 25 → 26.
 * O andar 5 sobe pouco nas salas porque o chefe é o pico.
 * Projétil no andar 5: 9 → 10,6 m/s, ainda esquivável no strafe; intervalo 1,8 → 1,44 s.
 */
const CURVE: readonly CurveRow[] = [
  { extraEnemies: 0, boltSpeed: 1, fireInterval: 1 },
  { extraEnemies: 0.4, boltSpeed: 1.05, fireInterval: 0.94 },
  { extraEnemies: 0.8, boltSpeed: 1.1, fireInterval: 0.88 },
  { extraEnemies: 1.2, boltSpeed: 1.15, fireInterval: 0.84 },
  { extraEnemies: 1.4, boltSpeed: 1.18, fireInterval: 0.8 },
]

/** A partir deste andar a dificuldade não sobe mais (o fim da tabela). */
export const DEPTH_CAP = CURVE.length

/** Base do andar 1: o que arenas soltas e testes usam quando o `Stage` não traz `threat`. */
export const BASE_THREAT: Readonly<Threat> = Object.freeze(floorThreat(1))

export function floorThreat(floor: number): Threat {
  const f = Math.max(1, Math.floor(floor))
  return { floor: f, ...CURVE[Math.min(f, DEPTH_CAP) - 1] }
}

/** O andar do chefe: o último da run. */
export function isBossFloor(floor: number): boolean {
  return Math.floor(floor) >= RUN_FLOORS
}
