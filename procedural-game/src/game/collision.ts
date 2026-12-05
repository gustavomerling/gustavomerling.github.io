import type { Vec3 } from '../engine/vec'
import type { Block, Stage } from '../world/stage'

/**
 * Colisão de esferas (projéteis) com o nível, em TS puro: lê os blocos de `world/level`
 * em vez de perguntar ao Rapier. Testável e igual em qualquer FPS.
 * O nível vai de 0 a `size` em x e z; as paredes já são blocos.
 */

/** A esfera encosta na caixa do bloco? */
export function sphereHitsBlock(b: Block, p: Vec3, r: number): boolean {
  const [bx, by, bz] = b.position
  const dx = Math.max(Math.abs(p.x - bx) - b.size[0] / 2, 0)
  const dy = Math.max(Math.abs(p.y - by) - b.size[1] / 2, 0)
  const dz = Math.max(Math.abs(p.z - bz) - b.size[2] / 2, 0)
  return dx * dx + dy * dy + dz * dz < r * r
}

/**
 * A esfera encosta num bloco (chão, parede, teto...) ou passou do fundo do mundo (`floorY`)?
 * Sem `floorY` (arenas soltas), o chão é o plano y = 0.
 */
export function sphereHitsStage(stage: Stage, p: Vec3, r: number): boolean {
  if (p.y - r <= (stage.floorY ?? 0)) return true
  for (const b of stage.blocks) {
    if (sphereHitsBlock(b, p, r)) return true
  }
  return false
}

/** Passo de amostragem da linha de visão (m): menor que o menor bloco (1 m). */
const SIGHT_STEP = 0.4
const sample: Vec3 = { x: 0, y: 0, z: 0 }

/** Nada do nível entre `from` e `to`? Amostra a reta; barato o bastante para rodar só antes de atirar. */
export function hasLineOfSight(stage: Stage, from: Vec3, to: Vec3): boolean {
  const dist = Math.hypot(to.x - from.x, to.y - from.y, to.z - from.z)
  const steps = Math.max(1, Math.ceil(dist / SIGHT_STEP))
  for (let i = 1; i < steps; i++) {
    const t = i / steps
    sample.x = from.x + (to.x - from.x) * t
    sample.y = from.y + (to.y - from.y) * t
    sample.z = from.z + (to.z - from.z) * t
    if (sphereHitsStage(stage, sample, 0.05)) return false
  }
  return true
}
