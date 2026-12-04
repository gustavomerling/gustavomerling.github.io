import { createCells, createFbm, createNoise, getPx, hash, mixRGB, posterize, scaleRGB, setPx, type RGB } from '../textures/lib'
import { createRng } from '../textures/rng'
import type { MonsterSpec } from './types'

/**
 * Texturas de monstro pintadas direto num canvas (a seed é ilimitada, não dá
 * para registrar cada uma como TextureDef). Pixels duros, paleta posterizada,
 * tileáveis para a pele repetir pelas caixas do corpo sem costura.
 *
 * Cada textura tem a cor e, quando o monstro brilha (rachaduras de lava,
 * olhos), um "glow" do mesmo tamanho para o emissiveMap: preto = apagado.
 */

export interface Painted {
  color: HTMLCanvasElement
  glow: HTMLCanvasElement | null
}

/** Lado da textura de pele (px). */
export const SKIN_TEX = 32

function canvas(w: number, h: number) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return c
}

function toCanvas(img: ImageData) {
  const c = canvas(img.width, img.height)
  c.getContext('2d')!.putImageData(img, 0, 0)
  return c
}

/** ImageData preto e opaco (base do glow). */
function blank(w: number, h: number) {
  const img = new ImageData(w, h)
  for (let i = 3; i < img.data.length; i += 4) img.data[i] = 255
  return img
}

/** Pele/couro/escamas/pelo/quitina + manchas ou listras. Tileável. */
export function paintSkin(spec: MonsterSpec): Painted & { image: ImageData } {
  const N = SKIN_TEX
  const rng = createRng(spec.seed ^ 0x51c1)
  const { base, accent, light } = spec.palette
  const fbm = createFbm(rng, 4, 3)
  const fine = createNoise(rng, 16)
  const streak = createNoise(rng, 16, 4)
  const cells = createCells(rng, 5)
  const blobs = createNoise(rng, 5)
  const stripeK = 3 + Math.floor(rng() * 2)
  const img = new ImageData(N, N)
  const glowImg = blank(N, N)
  let glows = false

  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      const u = x / N
      const v = y / N
      const n = fbm(u, v)
      let c: RGB
      switch (spec.skin) {
        case 'flesh': {
          c = scaleRGB(base, 0.88 + n * 0.24)
          if (fine(u, v) > 0.78) c = scaleRGB(c, 0.85) // veias/rugas
          break
        }
        case 'leather': {
          const { f1, f2 } = cells(u, v)
          c = scaleRGB(base, 0.8 + n * 0.3)
          if (f2 - f1 < 0.12) c = scaleRGB(c, 0.7)
          break
        }
        case 'scales': {
          // Fileiras de 4 px, alternadas meia escama; claro em cima, contorno embaixo
          const row = Math.floor(y / 4)
          const sx = Math.floor((x + (row % 2) * 2) / 4)
          const ly = y % 4
          const lx = (x + (row % 2) * 2) % 4
          const vary = 0.9 + hash(row * 31 + (sx % (N / 4))) * 0.2
          c = scaleRGB(base, (0.72 + (1 - ly / 4) * 0.4) * vary)
          if (ly === 3 || lx === 0) c = scaleRGB(base, 0.55)
          break
        }
        case 'fur': {
          const s = streak(u, v)
          c = scaleRGB(base, 0.68 + s * 0.5)
          if (fine(u, v) > 0.82) c = mixRGB(c, light, 0.35) // pontas claras
          break
        }
        case 'chitin': {
          const ly = y % 8
          c = scaleRGB(base, 0.86 + n * 0.16)
          if (ly === 0) c = mixRGB(c, light, 0.45)
          else if (ly === 7) c = scaleRGB(c, 0.55)
          else if (ly === 1 && x % 8 < 3) c = mixRGB(c, [255, 255, 255], 0.25) // brilho
          break
        }
      }
      // Padrão por cima
      if (spec.pattern === 'spots' && blobs(u, v) > 0.63) c = mixRGB(c, accent, 0.75)
      if (spec.pattern === 'stripes' && Math.sin((v * stripeK + n * 0.5) * Math.PI * 2) > 0.45) c = mixRGB(c, accent, 0.7)

      // Elemento: fogo racha e brilha, gelo tem cristais, veneno tem bolhas que brilham
      if (spec.element === 'fire') {
        const { f1, f2 } = cells(u, v)
        if (f2 - f1 < 0.07) {
          c = [255, 150, 50]
          setPx(glowImg, x, y, [255, 120, 30])
          glows = true
        }
      } else if (spec.element === 'ice' && fine(u, v) > 0.86) c = mixRGB(c, [236, 248, 255], 0.7)
      else if (spec.element === 'poison' && spec.pattern === 'spots' && blobs(u, v) > 0.72) {
        setPx(glowImg, x, y, scaleRGB(spec.palette.eye, 0.35))
        glows = true
      }
      setPx(img, x, y, c)
    }
  posterize(img, 20)
  return { color: toCanvas(img), glow: glows ? toCanvas(glowImg) : null, image: img }
}

/** Posição (0..1 na área dos olhos) e tamanho relativo de cada olho. */
const EYE_LAYOUTS: [number, number, number][][] = [
  [],
  [[0.5, 0.5, 1.7]],
  [
    [0.28, 0.5, 1],
    [0.72, 0.5, 1],
  ],
  [
    [0.25, 0.65, 1],
    [0.75, 0.65, 1],
    [0.5, 0.2, 0.9],
  ],
  [
    [0.32, 0.7, 1],
    [0.68, 0.7, 1],
    [0.15, 0.2, 0.75],
    [0.85, 0.2, 0.75],
  ],
  [
    [0.5, 0.55, 1.4],
    [0.14, 0.8, 0.7],
    [0.86, 0.8, 0.7],
    [0.25, 0.12, 0.7],
    [0.75, 0.12, 0.7],
  ],
  [
    [0.38, 0.72, 1],
    [0.62, 0.72, 1],
    [0.14, 0.45, 0.7],
    [0.86, 0.45, 0.7],
    [0.3, 0.12, 0.6],
    [0.7, 0.12, 0.6],
  ],
  [
    [0.5, 0.55, 1.4],
    [0.12, 0.8, 0.6],
    [0.88, 0.8, 0.6],
    [0.12, 0.3, 0.6],
    [0.88, 0.3, 0.6],
    [0.33, 0.06, 0.6],
    [0.67, 0.06, 0.6],
  ],
  [
    [0.4, 0.72, 1.1],
    [0.6, 0.72, 1.1],
    [0.18, 0.62, 0.7],
    [0.82, 0.62, 0.7],
    [0.3, 0.28, 0.6],
    [0.7, 0.28, 0.6],
    [0.12, 0.1, 0.5],
    [0.88, 0.1, 0.5],
  ],
]

/**
 * Rosto (face da frente da cabeça), `w`×`h` px: fundo de pele, olhos
 * conforme a contagem e a boca (dentes, presas de aranha). `blink` = olhos
 * fechados (pálpebras), sem brilho.
 */
export function paintFace(spec: MonsterSpec, skin: ImageData, w: number, h: number, blink: boolean): Painted {
  const rng = createRng(spec.seed ^ 0xface)
  const { bone, eye, sclera } = spec.palette
  const img = new ImageData(w, h)
  const glowImg = blank(w, h)
  const ox = Math.floor(rng() * SKIN_TEX)
  const oy = Math.floor(rng() * SKIN_TEX)
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      // Borda um pouco mais escura: dá volume ao "focinho"
      const edge = x === 0 || y === 0 || x === w - 1 || y === h - 1 ? 0.85 : 1
      setPx(img, x, y, scaleRGB(getPx(skin, x + ox, y + oy), edge))
    }

  const floater = spec.plan === 'floater'
  const mouthRow = floater ? h - 2 : Math.round(h * 0.76)
  // Área dos olhos
  const ex0 = 1
  const ex1 = w - 1
  const ey0 = floater ? 1 : Math.max(1, Math.round(h * 0.12))
  const ey1 = floater ? (spec.eyes === 1 ? h - 1 : h - 3) : Math.round(h * 0.6)
  const unit = Math.max(1, Math.min(ex1 - ex0, ey1 - ey0) * (floater && spec.eyes === 1 ? 0.42 : 0.2))
  const spider = sclera[0] < 40
  const lid = scaleRGB(spec.palette.base, 0.62)

  for (const [u, v, s] of EYE_LAYOUTS[Math.min(8, Math.max(1, spec.eyes))]) {
    const k = Math.max(1, Math.round(unit * s))
    const cx = Math.round(ex0 + u * (ex1 - ex0) - k / 2)
    const cy = Math.round(ey0 + v * (ey1 - ey0) - k / 2)
    for (let j = 0; j < k; j++)
      for (let i = 0; i < k; i++) {
        const x = cx + i
        const y = cy + j
        if (x < 0 || y < 0 || x >= w || y >= h) continue
        if (blink) {
          // Pálpebra fechada: pele escura com a fenda no meio
          setPx(img, x, y, j === Math.floor(k / 2) ? [24, 16, 14] : lid)
          continue
        }
        const ring = Math.min(i, j, k - 1 - i, k - 1 - j)
        let c: RGB
        let g: RGB | null = null
        if (k === 1) {
          c = eye
          g = eye
        } else if (spider) {
          // Olho de aranha: bola preta brilhante, reflexo no canto e um fundo colorido
          c = i === 0 && j === 0 ? [230, 230, 230] : ring >= 1 || k === 2 ? scaleRGB(eye, 0.35) : sclera
          if (ring >= 1 || (k === 2 && i + j === 2)) g = scaleRGB(eye, 0.5)
        } else if (ring === 0 && k >= 3) c = sclera
        else {
          c = eye
          g = eye
          // Pupila: fenda vertical (réptil) ou ponto
          const mid = (k - 1) / 2
          if (k >= 4 && Math.abs(i - mid) < 0.6 && Math.abs(j - mid) < k / 2 - 1) {
            c = [12, 8, 8]
            g = null
          }
          if (k === 2 && j === 0) c = sclera
        }
        setPx(img, x, y, c)
        if (g) setPx(glowImg, x, y, g)
      }
  }

  // Boca: escura, com dentes em cima; aranha tem quelíceras; fogo brilha por dentro
  const hasMouth = !(floater && spec.eyes === 1)
  if (hasMouth && mouthRow > 0 && mouthRow < h) {
    const mw = Math.max(2, Math.round(w * (spec.plan === 'serpent' ? 0.6 : 0.5)))
    const mx = Math.round((w - mw) / 2)
    const rows = h >= 10 && spec.plan !== 'serpent' ? 2 : 1
    const inside: RGB = spec.element === 'fire' ? [255, 120, 30] : [34, 12, 14]
    for (let r = 0; r < rows; r++)
      for (let x = mx; x < mx + mw; x++) {
        const y = mouthRow + r
        if (y >= h) continue
        const tooth = r === 0 && rows > 1 && (x - mx) % 2 === 0 && spec.plan !== 'arachnid'
        setPx(img, x, y, tooth ? bone : inside)
        if (!tooth && spec.element === 'fire') setPx(glowImg, x, y, [200, 80, 20])
      }
    // Presas: dois dentes descendo nas pontas (aranha e serpente)
    if (spec.plan === 'arachnid' || spec.plan === 'serpent')
      for (const x of [mx, mx + mw - 1])
        for (let y = mouthRow + rows; y < Math.min(h, mouthRow + rows + 2); y++) setPx(img, x, y, bone)
  }
  posterize(img, 20)
  return { color: toCanvas(img), glow: blink ? null : toCanvas(glowImg) }
}

/** Membrana de asa (morcego/dragão) ou asa de inseto (quitina), com nervuras. */
export function paintWing(spec: MonsterSpec): HTMLCanvasElement {
  const W = 32
  const H = 16
  const rng = createRng(spec.seed ^ 0x3a17)
  const insect = spec.skin === 'chitin'
  const membrane: RGB = insect ? [190, 200, 190] : scaleRGB(mixRGB(spec.palette.base, spec.palette.accent, 0.3), 0.72)
  const rib: RGB = insect ? [60, 56, 48] : scaleRGB(spec.palette.bone, 0.8)
  const noise = createFbm(rng, 4, 2)
  const img = new ImageData(W, H)
  // Nervuras irradiando do ombro (canto superior esquerdo = junta)
  const ribs = insect ? 5 : 4
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      let c = scaleRGB(membrane, 0.86 + noise(x / W, y / H) * 0.24)
      const a = Math.atan2(y + 0.5, x + 0.5)
      const t = (a / (Math.PI / 2)) * ribs
      if (Math.abs(t - Math.round(t)) < 0.09 * (1 + x / W)) c = rib
      if (y === 0) c = rib // borda de ataque, osso
      if (insect && (x + y * 3) % 11 === 0) c = scaleRGB(c, 0.8)
      setPx(img, x, y, c)
    }
  posterize(img, 20)
  return toCanvas(img)
}

/** Osso/chifre: listras de crescimento. */
export function paintBone(spec: MonsterSpec): HTMLCanvasElement {
  const N = 8
  const img = new ImageData(N, N)
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) setPx(img, x, y, scaleRGB(spec.palette.bone, y % 3 === 0 ? 0.82 : 1 - x * 0.02))
  return toCanvas(img)
}

/** Crista de espinhos: dentes de serra com alfa (material recortado). Dentes para cima (+V). */
export function paintCrest(spec: MonsterSpec): HTMLCanvasElement {
  const W = 32
  const H = 12
  const teeth = 5
  const img = new ImageData(W, H)
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const f = ((x + 0.5) / W) * teeth
      const tip = 1 - Math.abs((f - Math.floor(f)) * 2 - 1) // 0 nas bordas do dente, 1 na ponta
      const fromBase = (H - 1 - y) / H
      const i = (y * W + x) * 4
      if (fromBase > tip) continue // transparente
      const c = scaleRGB(spec.palette.bone, 0.7 + fromBase * 0.4)
      img.data[i] = c[0]
      img.data[i + 1] = c[1]
      img.data[i + 2] = c[2]
      img.data[i + 3] = 255
    }
  return toCanvas(img)
}
