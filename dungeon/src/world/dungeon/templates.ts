/**
 * Biblioteca de PEÇAS de sala: cada molde gera as células de chão, as bocas
 * (onde os corredores encaixam) e os detalhes (pilares, nichos, piscinas).
 * Os moldes podem ser girados (passos de 90°) e espelhados; as bocas giram junto.
 */

import { int, pick, type Rng } from './rng'

export type Side = 'n' | 'e' | 's' | 'w'

/** Lados de uma peça como bits (máscara de aberturas de um corredor). */
export const NORTH = 1
export const EAST = 2
export const SOUTH = 4
export const WEST = 8

export const SIDES: readonly { side: Side; dx: number; dz: number; bit: number }[] = [
  { side: 'n', dx: 0, dz: -1, bit: NORTH },
  { side: 'e', dx: 1, dz: 0, bit: EAST },
  { side: 's', dx: 0, dz: 1, bit: SOUTH },
  { side: 'w', dx: -1, dz: 0, bit: WEST },
]

export const sideDir = (side: Side) => SIDES.find((s) => s.side === side)!

/** Boca de encaixe: célula de chão da peça na borda e lado voltado para fora. */
export interface Port {
  x: number
  z: number
  side: Side
}

export type XZ = [number, number]

export type RoomShape = 'rect' | 'pillared' | 'cross' | 'round' | 'octagon' | 'lshape' | 'crypt' | 'flooded'

/** Molde de sala em coordenadas locais (0..w-1, 0..d-1). */
export interface RoomTemplate {
  shape: RoomShape
  w: number
  d: number
  /** Células de chão. Buracos dentro do retângulo (pilares, cantos) viram parede. */
  cells: XZ[]
  ports: Port[]
  /** Pilares soltos no meio do salão (são células SEM chão: viram coluna de parede). */
  pillars: XZ[]
  /** Células de chão rebaixadas (bacia para água, depois). */
  pools: XZ[]
  /** Nichos nas paredes (cripta). */
  alcoves: XZ[]
  /** Pé-direito livre em blocos. */
  ceiling: number
  /** Giro (0..3, horário) e espelho aplicados. */
  rot: number
  mirror: boolean
}

const has = (set: Set<string>, x: number, z: number) => set.has(`${x},${z}`)

/**
 * Bocas automáticas: em cada lado, as células mais "na frente" daquele lado
 * cujo vizinho de fora não é chão; fica a mais perto do meio (e, em lados
 * compridos, mais duas nos quartos).
 */
function autoPorts(cells: XZ[], w: number, d: number, opts: { exclude?: Set<string>; sides?: Side[]; extra?: boolean } = {}): Port[] {
  const set = new Set(cells.map(([x, z]) => `${x},${z}`))
  const out: Port[] = []
  for (const s of SIDES) {
    if (opts.sides && !opts.sides.includes(s.side)) continue
    const front = cells.filter(([x, z]) => !has(set, x + s.dx, z + s.dz) && !opts.exclude?.has(`${x},${z}`))
    if (!front.length) continue
    // "Frente" do lado: menor z no norte, maior x no leste...
    const depth = ([x, z]: XZ) => (s.side === 'n' ? z : s.side === 's' ? -z : s.side === 'w' ? x : -x)
    const best = Math.min(...front.map(depth))
    const row = front.filter((c) => depth(c) === best)
    const along = ([x, z]: XZ) => (s.dx === 0 ? x : z)
    const span = s.dx === 0 ? w : d
    const targets = [(span - 1) / 2]
    if (opts.extra && row.length >= 7) targets.push((span - 1) / 4, ((span - 1) * 3) / 4)
    const used = new Set<string>()
    for (const t of targets) {
      const c = [...row].sort((a, b) => Math.abs(along(a) - t) - Math.abs(along(b) - t))[0]
      const k = `${c[0]},${c[1]}`
      if (used.has(k)) continue
      used.add(k)
      out.push({ x: c[0], z: c[1], side: s.side })
    }
  }
  return out
}

const base = (shape: RoomShape, w: number, d: number, cells: XZ[], ceiling: number): RoomTemplate => ({
  shape,
  w,
  d,
  cells,
  ports: [],
  pillars: [],
  pools: [],
  alcoves: [],
  ceiling,
  rot: 0,
  mirror: false,
})

function grid(w: number, d: number, keep: (x: number, z: number) => boolean): XZ[] {
  const out: XZ[] = []
  for (let z = 0; z < d; z++) for (let x = 0; x < w; x++) if (keep(x, z)) out.push([x, z])
  return out
}

/** Sala retangular simples (salas grandes ganham bocas extras nos lados compridos). */
export function rectTemplate(w: number, d: number, extra = true): RoomTemplate {
  const t = base('rect', w, d, grid(w, d, () => true), Math.max(w, d) >= 9 ? 5 : 4)
  t.ports = autoPorts(t.cells, w, d, { extra })
  return t
}

/** Salão de pilares: grade de colunas deixando os corredores centrais livres. */
export function pillaredTemplate(w: number, d: number): RoomTemplate {
  const cx = (w - 1) >> 1
  const cz = (d - 1) >> 1
  // Colunas em deslocamentos ÍMPARES do centro: as naves do meio ficam livres
  const xs = grid(w, 1, (x) => x >= 2 && x <= w - 3 && Math.abs(x - cx) % 2 === 1).map(([x]) => x)
  const zs = grid(1, d, (_, z) => z >= 2 && z <= d - 3 && Math.abs(z - cz) % 2 === 1).map(([, z]) => z)
  const pillars = new Set<string>()
  for (const x of xs) for (const z of zs) pillars.add(`${x},${z}`)
  const t = base('pillared', w, d, grid(w, d, (x, z) => !pillars.has(`${x},${z}`)), 6)
  t.pillars = [...pillars].map((k) => k.split(',').map(Number) as XZ)
  t.ports = autoPorts(t.cells, w, d, { extra: true })
  return t
}

/** Sala em cruz (sinal de +): quatro braços saindo de um centro. */
export function crossTemplate(w: number, d: number): RoomTemplate {
  const cx = (w - 1) / 2
  const cz = (d - 1) / 2
  const ha = Math.min(w, d) >= 11 ? 2 : 1
  const t = base('cross', w, d, grid(w, d, (x, z) => Math.abs(x - cx) <= ha || Math.abs(z - cz) <= ha), 5)
  t.ports = autoPorts(t.cells, w, d)
  return t
}

/** Câmara redonda (círculo na grade). */
export function roundTemplate(n: number): RoomTemplate {
  const c = n / 2
  const r2 = c * c * 0.92
  const t = base('round', n, n, grid(n, n, (x, z) => (x + 0.5 - c) ** 2 + (z + 0.5 - c) ** 2 <= r2), n >= 9 ? 6 : 5)
  t.ports = autoPorts(t.cells, n, n)
  return t
}

/** Câmara octogonal (cantos chanfrados); as grandes têm quatro colunas. */
export function octagonTemplate(n: number): RoomTemplate {
  const k = Math.max(2, Math.floor(n / 3.5))
  const m = n - 1
  const inside = (x: number, z: number) => x + z >= k && m - x + z >= k && x + m - z >= k && m - x + m - z >= k
  const pillars = new Set<string>()
  if (n >= 9) {
    const a = (m >> 1) - 2
    const b = (m >> 1) + 2
    for (const x of [a, b]) for (const z of [a, b]) pillars.add(`${x},${z}`)
  }
  const t = base('octagon', n, n, grid(n, n, (x, z) => inside(x, z) && !pillars.has(`${x},${z}`)), n >= 9 ? 6 : 5)
  t.pillars = [...pillars].map((k) => k.split(',').map(Number) as XZ)
  t.ports = autoPorts(t.cells, n, n)
  return t
}

/** Sala em L: um retângulo sem o quadrante nordeste. */
export function lTemplate(w: number, d: number): RoomTemplate {
  const cw = w >> 1
  const cd = d >> 1
  const t = base('lshape', w, d, grid(w, d, (x, z) => !(x >= w - cw && z < cd)), 4)
  t.ports = autoPorts(t.cells, w, d)
  return t
}

/**
 * Cripta: nave comprida (eixo x) com nichos alternados nas paredes longas.
 * Bocas só nas pontas (os nichos não viram passagem).
 */
export function cryptTemplate(w: number, d: number): RoomTemplate {
  const alcoves = new Set<string>()
  for (let x = 1; x < w - 1; x += 2) {
    alcoves.add(`${x},0`)
    alcoves.add(`${x},${d - 1}`)
  }
  const t = base('crypt', w, d, grid(w, d, (x, z) => (z > 0 && z < d - 1) || alcoves.has(`${x},${z}`)), 4)
  t.alcoves = [...alcoves].map((k) => k.split(',').map(Number) as XZ)
  t.ports = autoPorts(t.cells, w, d, { sides: ['e', 'w'] })
  return t
}

/** Sala alagada: anel de chão seco em volta de uma bacia rebaixada. */
export function floodedTemplate(w: number, d: number): RoomTemplate {
  const t = base('flooded', w, d, grid(w, d, () => true), 5)
  t.pools = grid(w, d, (x, z) => x >= 2 && x <= w - 3 && z >= 2 && z <= d - 3)
  const pools = new Set(t.pools.map(([x, z]) => `${x},${z}`))
  t.ports = autoPorts(t.cells, w, d, { exclude: pools })
  return t
}

const ROT: Record<Side, Side> = { n: 'e', e: 's', s: 'w', w: 'n' }
const MIRROR: Record<Side, Side> = { n: 'n', e: 'w', s: 's', w: 'e' }

/** Aplica espelho (em x) e depois `rot` giros horários de 90°. */
export function transformTemplate(t: RoomTemplate, rot: number, mirror: boolean): RoomTemplate {
  let w = t.w
  let d = t.d
  let f = (x: number, z: number): XZ => [mirror ? t.w - 1 - x : x, z]
  let fs = (s: Side): Side => (mirror ? MIRROR[s] : s)
  for (let i = 0; i < (((rot % 4) + 4) % 4); i++) {
    const prev = f
    const prevS = fs
    const dd = d
    f = (x, z) => {
      const [px, pz] = prev(x, z)
      return [dd - 1 - pz, px]
    }
    fs = (s) => ROT[prevS(s)]
    ;[w, d] = [d, w]
  }
  const map = (list: XZ[]) => list.map(([x, z]) => f(x, z))
  return {
    ...t,
    w,
    d,
    cells: map(t.cells),
    pillars: map(t.pillars),
    pools: map(t.pools),
    alcoves: map(t.alcoves),
    ports: t.ports.map((p) => {
      const [x, z] = f(p.x, p.z)
      return { x, z, side: fs(p.side) }
    }),
    rot: ((rot % 4) + 4) % 4,
    mirror,
  }
}

/** Pesos do sorteio de moldes. */
const SHAPES: readonly RoomShape[] = ['rect', 'rect', 'pillared', 'pillared', 'cross', 'round', 'octagon', 'lshape', 'lshape', 'crypt', 'flooded']

/** Sorteia um molde (forma, tamanho, giro e espelho). */
export function randomTemplate(r: Rng, only?: RoomShape): RoomTemplate {
  const shape = only ?? pick(r, SHAPES)
  const odd = (list: readonly number[]) => pick(r, list)
  let t: RoomTemplate
  switch (shape) {
    case 'pillared':
      t = pillaredTemplate(odd([9, 9, 11, 11, 13]), odd([7, 9, 9, 11]))
      break
    case 'cross':
      t = crossTemplate(odd([9, 9, 11]), odd([9, 11]))
      break
    case 'round':
      t = roundTemplate(odd([7, 9, 9, 11]))
      break
    case 'octagon':
      t = octagonTemplate(odd([7, 9, 11]))
      break
    case 'lshape':
      t = lTemplate(odd([7, 9, 11]), odd([7, 9, 11]))
      break
    case 'crypt':
      t = cryptTemplate(odd([9, 11, 13]), odd([5, 7]))
      break
    case 'flooded':
      t = floodedTemplate(odd([7, 9, 11]), odd([7, 9]))
      break
    default:
      t = rectTemplate(odd([5, 7, 7, 9]), odd([5, 7, 9]))
  }
  return transformTemplate(t, int(r, 0, 3), r() < 0.5)
}
