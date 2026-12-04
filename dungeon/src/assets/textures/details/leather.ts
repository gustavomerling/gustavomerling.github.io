import { createFbm, eachPx, hash, px, scaleRGB, type RGB } from '../lib'
import type { Rng } from '../rng'
import type { TextureDef } from '../types'

/** Couros possíveis; cada variante sorteia quatro diferentes, um por quadrante. */
const LEATHERS: RGB[] = [
  [112, 40, 32], // vinho
  [106, 72, 42], // marrom
  [50, 74, 46], // verde
  [44, 52, 86], // azul
  [70, 34, 62], // púrpura
  [140, 104, 62], // camurça
  [34, 30, 30], // preto
  [128, 64, 34], // ferrugem
  [80, 52, 34], // castanho escuro
  [176, 150, 112], // pergaminho tingido (velino)
]
const GOLD: RGB = [196, 156, 70]
const IRON: RGB = [96, 96, 104]
const pick = <T,>(rng: Rng, list: T[]) => list[Math.floor(rng() * list.length)]

/** Um quadrante: cor, tipo de filete, motivo central e cantoneiras. */
interface Cover {
  color: RGB
  /** filete: dourado, cego (gravado a seco) ou duplo dourado */
  frame: 'gilt' | 'blind' | 'double'
  center: 'none' | 'lozenge' | 'circle' | 'cross'
  /** cantoneiras de metal (null = sem) */
  bosses: RGB | null
}

function makeCover(rng: Rng, color: RGB): Cover {
  return {
    color,
    frame: pick(rng, ['gilt', 'gilt', 'blind', 'double'] as const),
    center: pick(rng, ['none', 'lozenge', 'circle', 'cross'] as const),
    bosses: rng() < 0.35 ? (rng() < 0.6 ? GOLD : IRON) : null,
  }
}

/**
 * Capas de couro: atlas 2×2, cada quadrante de 16 px é uma capa. Cada
 * variante sorteia 4 couros de uma lista maior e, por capa, o filete
 * (dourado, cego, duplo), um motivo central (losango, círculo, cruz) e às
 * vezes cantoneiras de latão ou ferro. Use `uvRegion` para escolher a capa.
 */
export const leather: TextureDef = {
  id: 'leather',
  name: 'Couro',
  category: 'detail',
  size: 32,
  seed: 3803,
  relief: 2,
  variants: 8,
  paint(img, rng, height) {
    const grain = createFbm(rng, 8, 2)
    const pool = [...LEATHERS]
    const covers: Cover[] = []
    for (let i = 0; i < 4; i++) covers.push(makeCover(rng, scaleRGB(pool.splice(Math.floor(rng() * pool.length), 1)[0], 0.9 + rng() * 0.2)))
    eachPx(
      img,
      (x, y, u, v) => {
        const qx = x % 16
        const qy = y % 16
        // Quadrante: canvas tem y para baixo; a UV do three tem v para cima
        const cover = covers[(x < 16 ? 0 : 1) + (y < 16 ? 2 : 0)]
        const edge = Math.min(qx, qy, 15 - qx, 15 - qy)
        const dx = Math.abs(qx - 7.5)
        const dy = Math.abs(qy - 7.5)
        const g = grain(u, v)
        const speck = hash(x * 41 + y * 97) > 0.9 ? 0.85 : 1
        const base = scaleRGB(cover.color, (0.8 + g * 0.4) * speck * (edge < 2 ? 0.8 : 1))
        // Cantoneiras: quadradinho de metal em relevo nos cantos
        if (cover.bosses && dx > 4.5 && dy > 4.5 && edge >= 1) return px(scaleRGB(cover.bosses, edge === 1 ? 0.8 : 1.1), 0.8)
        // Filete
        const onFrame = cover.frame === 'double' ? edge === 1 || edge === 3 : edge === 2
        if (onFrame) return cover.frame === 'blind' ? px(scaleRGB(base, 0.65), 0.25) : px(GOLD, 0.35)
        // Motivo central (dourado; no filete cego também é cego)
        const r = Math.max(dx, dy)
        const motif =
          (cover.center === 'lozenge' && Math.abs(dx + dy - 4) < 0.6) ||
          (cover.center === 'circle' && Math.abs(Math.hypot(dx, dy) - 3) < 0.55) ||
          (cover.center === 'cross' && r < 4 && Math.min(dx, dy) < 0.6)
        if (motif) return cover.frame === 'blind' ? px(scaleRGB(base, 0.65), 0.25) : px(scaleRGB(GOLD, 0.9), 0.4)
        return px(base, 0.45 + g * 0.2)
      },
      height,
    )
  },
}
