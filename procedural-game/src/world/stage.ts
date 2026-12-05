import type { Threat } from './difficulty'

/**
 * Dados puros que o combate e a colisão leem do nível: sem React nem three.js.
 * Metros; o chão vai de 0 a `size` em x e z.
 */

/** O que o bloco é: o render escolhe a cor por aqui. */
/** `step` = degrau: só visual e para projéteis; o jogador anda na rampa invisível por cima (sem colisor no Rapier). */
export type BlockKind = 'wall' | 'floor' | 'ceiling' | 'cover' | 'platform' | 'step'

/** Caixa alinhada aos eixos: centro e tamanho (m). */
export type Block = {
  position: [number, number, number]
  size: [number, number, number]
  kind?: BlockKind
}

/**
 * Onde um inimigo nasce. `y` = altura do pé (0 = chão; em cima de plataforma, o topo dela).
 * `room` = índice da sala no nível: o inimigo dorme até o jogador entrar nela.
 * Sem `room` (testes, arenas soltas), já nasce acordado.
 */
export type EnemySpawn = { x: number; z: number; y?: number; room?: number; kind?: EnemyKind }

/** Conjurador comum ou o chefe do último andar. Sem `kind`, é conjurador. */
export type EnemyKind = 'caster' | 'boss'

/**
 * O mínimo que o combate precisa: blocos para colidir e inimigos para nascer. `Level` satisfaz este tipo.
 * Sem `threat` (arenas soltas, testes), vale a base do andar 1.
 * `floorY` é o fundo do mundo (m): abaixo dele o projétil morre. Sem ele, o chão é o plano y = 0.
 */
export type Stage = {
  size: number
  blocks: Block[]
  enemies: EnemySpawn[]
  threat?: Threat
  floorY?: number
}

/** Distância horizontal de um ponto até a caixa de um bloco (0 se dentro). */
export function distanceToBlock(block: Block, x: number, z: number): number {
  const [bx, , bz] = block.position
  const dx = Math.max(Math.abs(x - bx) - block.size[0] / 2, 0)
  const dz = Math.max(Math.abs(z - bz) - block.size[2] / 2, 0)
  return Math.hypot(dx, dz)
}
