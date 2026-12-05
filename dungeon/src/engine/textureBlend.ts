import { createNoise, hash } from '../assets/textures/lib'
import { createRng } from '../assets/textures/rng'

/** Borda do quad na orientação da textura (u/v), não do mundo. */
export type BlendSide = 'left' | 'right' | 'bottom' | 'top'
/** Canto do quad (b/t = baixo/cima, l/r = esquerda/direita), também em u/v. */
export type BlendCorner = 'bl' | 'br' | 'tl' | 'tr'
export type BlendEdge = BlendSide | BlendCorner

export const BLEND_SIDES = ['left', 'right', 'bottom', 'top'] as const
export const BLEND_CORNERS = ['bl', 'br', 'tl', 'tr'] as const
export const BLEND_EDGES: readonly BlendEdge[] = [...BLEND_SIDES, ...BLEND_CORNERS]

/**
 * Franja de grama pendurada na borda de cima de uma lateral ("saia" de
 * barranco). `left`/`right` = v da borda de cima da grama em u=0 e u=1
 * (1 = topo do quad; lateral cortada de rampa < 1; bloco de baixo > 1).
 */
export interface BlendSkirt {
  id: string
  left: number
  right: number
}

/** Vizinhos de mescla de um quad: id da textura por borda/canto (+ franja opcional). */
export type BlendEdges = Partial<Record<BlendEdge, string | null>> & { skirt?: BlendSkirt | null }

export interface BlendMaps {
  color: HTMLCanvasElement
  normal: HTMLCanvasElement | null
}

/** Texels prontos para compor, todos size×size em ordem de canvas (linha 0 = topo). */
export interface BlendSource {
  size: number
  color: Uint8ClampedArray
  normal: Uint8ClampedArray | null
  /** Altura normalizada 0..1 (média ~0.5): decide quem "fura" quem na emenda. */
  height: Float32Array
}

export interface BlendRule {
  /** Quanto a dominante avança no bloco da outra (fração do lado). */
  reach: number
  /** Quanto a mais fraca avança no bloco da dominante. */
  back: number
  /** Peso do ruído no desenho da emenda. */
  noise: number
  /** Peso da diferença de altura (pedra alta fura a grama; grama enche as frestas). */
  height: number
}

/** Prioridade: quem é maior invade mais (grama/musgo cobre pedra, grama cobre terra...). */
const PRIORITY: Record<string, number> = {
  meadow: 6,
  'moss-stone': 5,
  dirt: 4,
  sand: 3,
  cobblestone: 2,
  'old-stone': 1,
  'stone-wall': 1,
  'cave-rock': 0,
}

/** Ajustes por par (chave = ids base em ordem alfabética, "a|b"). */
const PAIR_RULES: Record<string, Partial<BlendRule>> = {
  'dirt|meadow': { reach: 0.55, back: 0.18 },
  'meadow|sand': { reach: 0.42, back: 0.14 },
  'dirt|sand': { reach: 0.4, back: 0.3, noise: 0.75 },
  'cobblestone|meadow': { reach: 0.5, back: 0.3, height: 1.5 },
  'cobblestone|dirt': { reach: 0.42, back: 0.28, height: 1.3 },
  'cobblestone|sand': { height: 1.3 },
  'meadow|moss-stone': { reach: 0.4, back: 0.3 },
  'moss-stone|old-stone': { reach: 0.6, back: 0.15, height: 1.2 },
  'moss-stone|stone-wall': { reach: 0.6, back: 0.15, height: 1.2 },
}

/** Contraste da transição: >1 = manchas de pixel duro em vez de degradê. */
const SHARP = 2.2
/** Fundo máximo da franja de grama (fração do bloco). */
export const SKIRT_REACH = 0.42

const pairKey = (a: string, b: string) => (a < b ? `${a}|${b}` : `${b}|${a}`)

/** Regra do par (ids base). Empate de prioridade: a primeira em ordem alfabética domina. */
export function blendRule(a: string, b: string): { dominant: string; rule: BlendRule } {
  const pa = PRIORITY[a] ?? 1
  const pb = PRIORITY[b] ?? 1
  const dominant = pa !== pb ? (pa > pb ? a : b) : a < b ? a : b
  const diff = Math.min(3, Math.abs(pa - pb))
  const o = PAIR_RULES[pairKey(a, b)] ?? {}
  const rule: BlendRule = {
    reach: Math.min(0.85, o.reach ?? 0.32 + diff * 0.06),
    back: Math.min(0.85, o.back ?? 0.32 - diff * 0.05),
    noise: o.noise ?? 0.6,
    height: o.height ?? 0.9,
  }
  return { dominant, rule }
}

/** Hash estável de string → inteiro (o desenho não muda entre sessões). */
function seedOf(s: string) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619)
  return h >>> 0
}

// Ruído por par e franja por textura: calculados uma vez e reaproveitados
const pairNoises = new Map<string, Float32Array>()
const skirtDepths = new Map<string, Float32Array>()

/** Ruído periódico do par (repete a cada bloco: casa nas emendas dos dois lados). */
function pairNoise(key: string, size: number) {
  const k = `${key}@${size}`
  let out = pairNoises.get(k)
  if (!out) {
    const rng = createRng(seedOf(key))
    const n1 = createNoise(rng, 3)
    const n2 = createNoise(rng, 6)
    const n3 = createNoise(rng, 12)
    out = new Float32Array(size * size)
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++) {
        const u = (x + 0.5) / size
        const v = (y + 0.5) / size
        out[y * size + x] = n1(u, v) * 0.55 + n2(u, v) * 0.3 + n3(u, v) * 0.15
      }
    pairNoises.set(k, out)
  }
  return out
}

/** Fundo da franja por coluna (fração do bloco): ondulada + uns fios mais compridos. */
function skirtDepth(id: string, size: number) {
  const k = `${id}@${size}`
  let out = skirtDepths.get(k)
  if (!out) {
    const rng = createRng(seedOf(`skirt|${id}`))
    const wave = createNoise(rng, 4, 1)
    const fine = createNoise(rng, 16, 1)
    out = new Float32Array(size)
    for (let x = 0; x < size; x++) {
      const u = (x + 0.5) / size
      const r = hash(x * 7 + 3)
      const drip = r > 0.78 ? (r - 0.78) * 0.9 : 0
      out[x] = Math.min(SKIRT_REACH, 0.08 + wave(u, 0) * 0.14 + fine(u, 0) * 0.06 + drip)
    }
    skirtDepths.set(k, out)
  }
  return out
}

let scratch: HTMLCanvasElement | null = null

/** Pixels de `src` esticado para size×size, sem suavizar. Um canvas só, reaproveitado. */
function readScaled(src: HTMLCanvasElement, size: number): Uint8ClampedArray {
  scratch ??= document.createElement('canvas')
  // Redimensionar limpa o canvas e o estado do contexto
  scratch.width = scratch.height = size
  const ctx = scratch.getContext('2d', { willReadFrequently: true })!
  ctx.imageSmoothingEnabled = false
  ctx.drawImage(src, 0, 0, size, size)
  return ctx.getImageData(0, 0, size, size).data
}

/**
 * Prepara uma textura para compor: cor/normal em size×size e altura
 * normalizada (média 0.5, ±2σ → 0..1). Sem mapa de altura, usa a luminância.
 */
export function makeBlendSource(maps: BlendMaps, height: Float32Array | null, size: number): BlendSource {
  const color = readScaled(maps.color, size)
  const normal = maps.normal ? readScaled(maps.normal, size) : null
  const h = new Float32Array(size * size)
  const hs = height ? Math.round(Math.sqrt(height.length)) : 0
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const i = y * size + x
      if (height && hs > 0) h[i] = height[Math.floor((y * hs) / size) * hs + Math.floor((x * hs) / size)]
      else h[i] = (color[i * 4] * 0.3 + color[i * 4 + 1] * 0.59 + color[i * 4 + 2] * 0.11) / 255
    }
  let mean = 0
  for (let i = 0; i < h.length; i++) mean += h[i]
  mean /= h.length
  let vari = 0
  for (let i = 0; i < h.length; i++) vari += (h[i] - mean) ** 2
  const k = 1 / (4 * Math.sqrt(vari / h.length) + 1e-4)
  for (let i = 0; i < h.length; i++) h[i] = Math.min(1, Math.max(0, 0.5 + (h[i] - mean) * k))
  return { size, color, normal, height: h }
}

/** Distância (fração do lado) do texel (u,v) até a borda/canto. */
function edgeDistance(e: BlendEdge, u: number, v: number) {
  switch (e) {
    case 'left':
      return u
    case 'right':
      return 1 - u
    case 'bottom':
      return v
    case 'top':
      return 1 - v
    case 'bl':
      return Math.hypot(u, v)
    case 'br':
      return Math.hypot(1 - u, v)
    case 'tl':
      return Math.hypot(u, 1 - v)
    case 'tr':
      return Math.hypot(1 - u, 1 - v)
  }
}

export interface BlendLayer {
  /** Id base da textura vizinha (sem variante). */
  id: string
  /** Bordas/cantos onde ela encosta. */
  edges: readonly BlendEdge[]
  src: BlendSource
}

export interface BlendResult {
  color: HTMLCanvasElement
  normal: HTMLCanvasElement | null
}

function toCanvas(data: Uint8ClampedArray, size: number): HTMLCanvasElement {
  const c = document.createElement('canvas')
  c.width = c.height = size
  c.getContext('2d')!.putImageData(new ImageData(new Uint8ClampedArray(data), size, size), 0, 0)
  return c
}

/**
 * Mistura texturas nas bordas. Para cada vizinho, a distância até a região
 * dele (menor entre suas bordas e cantos: canto = quarto de disco) vira uma
 * posição assinada na emenda; a transição vai de -back a +reach (assimétrica
 * pela prioridade) e é deformada pelo ruído do par e pela diferença de
 * altura das duas texturas (pedra alta resiste, grama enche as frestas).
 *
 * Por que casa nos dois lados: tudo é função contínua da posição assinada e
 * de campos PERIÓDICOS por bloco (ruído do par, alturas e cores amostradas
 * no mesmo u,v — as texturas repetem), avaliados igualmente pelos dois blocos.
 * Na emenda (posição 0) os dois lados calculam o mesmo peso.
 *
 * `baseId`/ids das camadas: ids base (sem variante), para a regra do par.
 */
export function composeBlend(
  baseId: string,
  base: BlendSource,
  layers: readonly BlendLayer[],
  skirt: (BlendSkirt & { src: BlendSource }) | null,
  wantNormal: boolean,
): BlendResult {
  const size = base.size
  const color = new Uint8ClampedArray(base.color)
  const normal = wantNormal ? (base.normal ? new Uint8ClampedArray(base.normal) : flatNormal(size)) : null

  for (const l of layers) {
    const { dominant, rule } = blendRule(baseId, l.id)
    const baseDom = dominant === baseId
    const noise = pairNoise(pairKey(baseId, l.id), size)
    const c = (rule.reach - rule.back) / 2
    const h = (rule.reach + rule.back) / 2
    // Além disso o vizinho não chega (o envelope zera nas pontas)
    const maxD = baseDom ? rule.back : rule.reach
    const sc = l.src.color
    const sn = l.src.normal
    for (let y = 0; y < size; y++) {
      // Canvas tem y para baixo; v = 0 é a borda de baixo da face no mundo
      const v = 1 - (y + 0.5) / size
      for (let x = 0; x < size; x++) {
        const u = (x + 0.5) / size
        let d = 2
        for (const e of l.edges) d = Math.min(d, edgeDistance(e, u, v))
        if (d >= maxD) continue
        // Posição assinada: positiva dentro do bloco da mais fraca
        const s = baseDom ? -d : d
        const r = (s - c) / h
        const i = y * size + x
        const dh = baseDom ? l.src.height[i] - base.height[i] : base.height[i] - l.src.height[i]
        const p = rule.noise * (2 * noise[i] - 1) + rule.height * dh
        // Perturbação some nas pontas (r = ±1): a faixa termina exatamente lá
        const t0 = 0.5 + 0.5 * SHARP * (r + (1 - r * r) * p)
        const t = t0 < 0 ? 0 : t0 > 1 ? 1 : t0
        const weak = t * t * (3 - 2 * t)
        const w = baseDom ? weak : 1 - weak
        if (w < 0.004) continue
        const j = i * 4
        for (let k = 0; k < 3; k++) {
          color[j + k] += (sc[j + k] - color[j + k]) * w
          if (normal) normal[j + k] += ((sn ? sn[j + k] : FLAT[k]) - normal[j + k]) * w
        }
      }
    }
  }

  if (skirt) {
    // Franja: grama dura pendurada da borda de cima, com sombrinha embaixo
    const depth = skirtDepth(skirt.id, size)
    const sc = skirt.src.color
    const sn = skirt.src.normal
    const px = 1 / size
    for (let x = 0; x < size; x++) {
      const u = (x + 0.5) / size
      const top = skirt.left + (skirt.right - skirt.left) * u
      const deep = depth[x]
      for (let y = 0; y < size; y++) {
        const d = top - (1 - (y + 0.5) / size)
        if (d > deep + 2 * px) continue
        const j = (y * size + x) * 4
        if (d <= deep) {
          // Último texel da ponta um pouco mais escuro (dá volume ao fio)
          const shade = d > deep - px ? 0.78 : 1
          for (let k = 0; k < 3; k++) {
            color[j + k] = sc[j + k] * shade
            if (normal) normal[j + k] = sn ? sn[j + k] : FLAT[k]
          }
        } else for (let k = 0; k < 3; k++) color[j + k] *= 0.68
      }
    }
  }

  return { color: toCanvas(color, size), normal: normal ? toCanvas(normal, size) : null }
}

const FLAT = [128, 128, 255]

function flatNormal(size: number) {
  const out = new Uint8ClampedArray(size * size * 4)
  for (let i = 0; i < out.length; i += 4) {
    out[i] = FLAT[0]
    out[i + 1] = FLAT[1]
    out[i + 2] = FLAT[2]
    out[i + 3] = 255
  }
  return out
}
