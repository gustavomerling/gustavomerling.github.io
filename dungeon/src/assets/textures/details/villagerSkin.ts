import { faceRect, PARTS, SIDES, SKIN_SIZE, type BodyPart, type Face } from '../../characters/skinLayout'
import { scaleRGB, setPx, type RGB } from '../lib'
import type { Rng } from '../rng'
import type { TextureDef } from '../types'

const SKINS: RGB[] = [
  [226, 184, 150],
  [204, 156, 116],
  [168, 118, 82],
  [122, 84, 58],
  [238, 204, 176],
]
const HAIRS: RGB[] = [
  [54, 38, 26],
  [98, 64, 36],
  [152, 104, 54],
  [32, 28, 26],
  [172, 156, 128],
  [126, 48, 24],
]
const TUNICS: RGB[] = [
  [116, 42, 36], // vermelho de garança
  [54, 74, 108], // azul de pastel
  [72, 94, 54], // verde
  [128, 100, 58], // ocre
  [90, 70, 98], // roxo apagado
  [154, 142, 118], // lã crua
]
const TROUSERS: RGB[] = [
  [78, 62, 46],
  [60, 60, 66],
  [94, 82, 62],
  [62, 50, 42],
]
const BOOTS: RGB[] = [
  [58, 40, 28],
  [42, 32, 26],
  [80, 56, 36],
]
const BELT: RGB = [70, 46, 30]
const BUCKLE: RGB = [196, 160, 74]
const EYE_WHITE: RGB = [228, 222, 210]
const MOUTH: RGB = [112, 56, 48]

type Paint = (x: number, y: number) => RGB

/**
 * Pele de aldeão para o boneco de blocos (ver characters/skinLayout).
 * Cada variante sorteia pele, cabelo (curto, comprido ou calvo), barba,
 * túnica, calça e botas: a mesma receita vira gente diferente.
 */
export const villagerSkin: TextureDef = {
  id: 'villager-skin',
  name: 'Pele de Aldeão',
  category: 'detail',
  size: SKIN_SIZE,
  seed: 6101,
  relief: 0,
  variants: 8,
  paint(img, rng) {
    const pick = <T>(list: T[]) => list[Math.floor(rng() * list.length)]
    const skin = pick(SKINS)
    const hair = pick(HAIRS)
    const tunic = pick(TUNICS)
    const trousers = pick(TROUSERS)
    const boots = pick(BOOTS)
    const style = pick(['short', 'short', 'long', 'bald'] as const)
    const beard = rng() < 0.4
    const noise = makeNoise(rng)

    // Tecido e pele com um pouco de grão; quanto mais baixo na peça, mais escuro
    const cloth = (c: RGB, amount = 0.08): Paint => (x, y) => scaleRGB(c, 1 + (noise(x, y) - 0.5) * amount * 2)
    const fill = (part: BodyPart, face: Face, paint: Paint) => {
      const r = faceRect(PARTS[part], face)
      for (let y = 0; y < r.h; y++) for (let x = 0; x < r.w; x++) setPx(img, r.x + x, r.y + y, paint(r.x + x, r.y + y))
    }
    /** Pinta as 4 faces laterais por (coluna da volta, linha, face, coluna dentro da face). */
    const wrap = (part: BodyPart, paint: (s: number, y: number, face: Face, fx: number, ax: number, ay: number) => RGB) => {
      const p = PARTS[part]
      let s = 0
      for (const face of SIDES) {
        const r = faceRect(p, face)
        for (let y = 0; y < r.h; y++)
          for (let x = 0; x < r.w; x++) setPx(img, r.x + x, r.y + y, paint(s + x, y, face, x, r.x + x, r.y + y))
        s += r.w
      }
    }
    const skinPx = cloth(skin, 0.04)
    const hairPx = cloth(hair, 0.14)
    const tunicPx = cloth(tunic)
    const shade = (c: RGB, k: number) => scaleRGB(c, k)

    // --- Cabeça ---
    fill('head', 'top', style === 'bald' ? skinPx : hairPx)
    fill('head', 'bottom', (x, y) => shade(skinPx(x, y), 0.8))
    wrap('head', (_s, y, face, fx, ax, ay) => {
      const base = skinPx(ax, ay)
      const h = hairPx(ax, ay)
      if (face === 'front') {
        // Franja
        if (style !== 'bald' && (y === 0 || (y === 1 && (fx === 0 || fx === 7)))) return h
        if (style === 'long' && (fx === 0 || fx === 7) && y < 4) return h
        // Sobrancelhas, olhos (branco por fora, pupila por dentro), nariz e boca
        if (y === 2 && (fx === 1 || fx === 2 || fx === 5 || fx === 6)) return shade(hair, 0.85)
        if (y === 3 && (fx === 1 || fx === 6)) return EYE_WHITE
        if (y === 3 && (fx === 2 || fx === 5)) return [40, 34, 30]
        if (y === 4 && (fx === 3 || fx === 4)) return shade(base, 0.86)
        if (y === 5 && (fx === 3 || fx === 4)) return beard ? shade(hair, 0.7) : MOUTH
        if (beard && y >= 5 && (y > 5 || fx < 2 || fx > 5)) return h
        if (beard && y === 4 && (fx === 0 || fx === 7)) return h
        return y >= 6 ? shade(base, 0.95) : base
      }
      // Na lateral, a orelha fica à mostra perto da frente (direita: colunas altas; esquerda: baixas)
      const nearFront = face === 'right' ? fx >= 5 : face === 'left' ? fx <= 2 : false
      if (style === 'bald') {
        // Coroa calva: só um anel de cabelo baixo nas laterais e atrás
        if (y === 3 && (face === 'right' ? fx === 5 : face === 'left' && fx === 2)) return shade(base, 0.85)
        const ring = face === 'back' ? y >= 2 && y <= 4 : y >= 2 && y <= 3 && !nearFront
        if (beard && face !== 'back' && y >= 4 && nearFront) return h
        return ring ? h : base
      }
      const depth = style === 'long' ? 8 : face === 'back' ? 5 : 3
      if (face !== 'back' && nearFront && y >= 2 && style !== 'long') {
        if (y === 3 && (face === 'right' ? fx === 5 : fx === 2)) return shade(base, 0.85) // orelha
        return base
      }
      if (beard && face !== 'back' && y >= 4 && nearFront) return h
      return y < depth ? h : base
    })

    // --- Tronco: túnica com gola em V, cinto com fivela, barra ---
    fill('body', 'top', tunicPx)
    fill('body', 'bottom', (x, y) => shade(tunicPx(x, y), 0.8))
    wrap('body', (_s, y, face, fx, ax, ay) => {
      if (y === 8 || y === 9) {
        if (face === 'front' && (fx === 3 || fx === 4)) return y === 8 && fx === 3 ? scaleRGB(BUCKLE, 1.1) : BUCKLE
        return cloth(BELT, 0.06)(ax, ay)
      }
      if (face === 'front' && ((y === 0 && fx >= 2 && fx <= 5) || (y === 1 && (fx === 3 || fx === 4)) || (y === 2 && fx === 3)))
        return y === 0 && (fx === 2 || fx === 5) ? shade(tunic, 0.75) : skinPx(ax, ay)
      // Costura no meio da frente e barra mais escura
      const c = tunicPx(ax, ay)
      if (face === 'front' && fx === 4 && y > 2 && y < 8) return shade(c, 0.9)
      return y >= 11 ? shade(c, 0.82) : c
    })

    // --- Braços: manga até o punho, mão de pele ---
    for (const arm of ['armR', 'armL'] as const) {
      fill(arm, 'top', tunicPx)
      fill(arm, 'bottom', skinPx)
      wrap(arm, (_s, y, _f, _fx, ax, ay) => {
        if (y >= 9) return y === 11 ? shade(skinPx(ax, ay), 0.92) : skinPx(ax, ay)
        const c = tunicPx(ax, ay)
        return y === 8 ? shade(c, 0.78) : c
      })
    }

    // --- Pernas: calça e botas com cano dobrado ---
    for (const leg of ['legR', 'legL'] as const) {
      fill(leg, 'top', cloth(trousers))
      fill(leg, 'bottom', () => shade(boots, 0.6))
      wrap(leg, (_s, y, face, fx, ax, ay) => {
        if (y >= 8) {
          const b = cloth(boots, 0.06)(ax, ay)
          if (y === 8) return scaleRGB(b, 1.25)
          // Bico da bota um pouco mais claro na frente
          if (face === 'front' && y === 11 && fx > 0 && fx < 3) return scaleRGB(b, 1.12)
          return y === 11 ? shade(b, 0.8) : b
        }
        const c = cloth(trousers)(ax, ay)
        // Vinco na frente
        return face === 'front' && fx === (leg === 'legR' ? 2 : 1) && y > 1 ? shade(c, 0.9) : c
      })
    }

    // --- Bico das botas: couro, mais claro em cima, sola escura embaixo ---
    for (const foot of ['footR', 'footL'] as const) {
      const leather = cloth(boots, 0.06)
      fill(foot, 'top', (x, y) => scaleRGB(leather(x, y), 1.12))
      fill(foot, 'bottom', () => shade(boots, 0.6))
      wrap(foot, (_s, y, _f, _fx, ax, ay) => (y === 1 ? shade(leather(ax, ay), 0.7) : leather(ax, ay)))
    }
  },
}

/** Ruído por pixel do atlas (fixo por seed). */
function makeNoise(rng: Rng) {
  const n = new Float32Array(SKIN_SIZE * SKIN_SIZE).map(() => rng())
  return (x: number, y: number) => n[y * SKIN_SIZE + x]
}
