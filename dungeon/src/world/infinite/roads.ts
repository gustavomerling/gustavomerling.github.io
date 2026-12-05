/**
 * Rede de estradas e aldeias do mundo infinito (pura, determinística).
 *
 * O plano é dividido numa grade grossa (GRID m). Cada célula da grade tem um
 * NÓ (posição sorteada dentro dela); alguns nós são ALDEIAS. Cada nó liga ao
 * vizinho do leste e ao do sul com certa chance: estrada de pedra (entre duas
 * aldeias) ou trilha de terra. O traçado é uma polilinha que se curva (arco +
 * ondulação), com a altura de cada vértice tirada do relevo suavizado — o
 * terreno é aplainado em volta dela (ver generator).
 *
 * Aldeias: praça no nó e LOTES (retângulos alinhados à grade) ao longo das
 * estradas que saem dele, virados para a rua. Cada lote recebe um prédio
 * (hook `LotPlacer` no streamer).
 */

import { createRng, hash01, hashInt, subSeed } from './noise'

/** Lado da célula da grade de nós (m). */
export const GRID = 144
/** Meia largura (m) da estrada de pedra e da trilha. */
export const ROAD_HALF = 1.6
export const PATH_HALF = 1.0

export type RoadKind = 'road' | 'path'

export interface RoadNode {
  gx: number
  gz: number
  x: number
  z: number
  /** Altura (mundo, inteira) da praça / do encontro das estradas. */
  h: number
  /** Em terra firme (nó em lago não tem estrada nem aldeia). */
  dry: boolean
  village: boolean
}

export interface RoadSegment {
  ax: number
  az: number
  bx: number
  bz: number
  /** Altura da estrada nas pontas. */
  ha: number
  hb: number
  half: number
  kind: RoadKind
  minX: number
  maxX: number
  minZ: number
  maxZ: number
}

export interface Lot {
  /** Identificador estável (aldeia + índice). */
  id: string
  kind: 'house' | 'plaza'
  /** Células cobertas: x em [x0, x1), z em [z0, z1). */
  x0: number
  x1: number
  z0: number
  z1: number
  /** y do primeiro bloco ACIMA do chão aplainado (o piso do prédio fica em y - 1). */
  y: number
  /** Frente virada para a rua: 0 = +Z, 1 = +X, 2 = -Z, 3 = -X (mesma convenção dos móveis). */
  rot: number
  /** Seed do prédio (uint32). */
  seed: number
}

/** Resultado da consulta "estrada mais perto". */
export interface RoadHit {
  d: number
  h: number
  half: number
  kind: RoadKind
}

type HeightFn = (x: number, z: number) => number

const nodeKey = (gx: number, gz: number) => `${gx},${gz}`

/** Distância de (px,pz) ao segmento e o parâmetro t (0..1) da projeção. */
function segDist(s: RoadSegment, px: number, pz: number): [number, number] {
  const dx = s.bx - s.ax
  const dz = s.bz - s.az
  const l2 = dx * dx + dz * dz
  let t = l2 > 0 ? ((px - s.ax) * dx + (pz - s.az) * dz) / l2 : 0
  t = t < 0 ? 0 : t > 1 ? 1 : t
  return [Math.hypot(px - (s.ax + dx * t), pz - (s.az + dz * t)), t]
}

export class RoadNetwork {
  readonly seed: number
  private base: HeightFn
  private nodes = new Map<string, RoadNode>()
  /** Polilinha de cada aresta ("gx,gz,e|s") ou null (sem estrada). */
  private edges = new Map<string, { pts: [number, number, number][]; half: number; kind: RoadKind } | null>()
  private villages = new Map<string, Lot[]>()

  constructor(seed: number, baseHeight: HeightFn) {
    this.seed = seed
    this.base = baseHeight
  }

  /** Esquece os caches (memória limitada ao explorar muito longe). */
  private trim() {
    if (this.nodes.size > 4096) this.nodes.clear()
    if (this.edges.size > 4096) this.edges.clear()
    if (this.villages.size > 1024) this.villages.clear()
  }

  node(gx: number, gz: number): RoadNode {
    const k = nodeKey(gx, gz)
    let n = this.nodes.get(k)
    if (n) return n
    this.trim()
    const s = subSeed(this.seed, 11)
    const x = gx * GRID + 28 + hash01(gx, gz, s) * (GRID - 56)
    const z = gz * GRID + 28 + hash01(gx, gz, s + 1) * (GRID - 56)
    // Altura média em volta (a praça fica num degrau inteiro)
    let sum = 0
    for (const [dx, dz] of [[0, 0], [6, 0], [-6, 0], [0, 6], [0, -6]]) sum += this.base(x + dx, z + dz)
    const avg = sum / 5
    const dry = avg > 0.35 && avg < 20
    n = { gx, gz, x, z, h: Math.max(1, Math.round(avg)), dry, village: dry && avg < 12 && hash01(gx, gz, s + 2) < 0.45 }
    this.nodes.set(k, n)
    return n
  }

  /**
   * Polilinha da aresta que sai do nó (gx,gz) para o leste (dir 0) ou para o
   * sul (dir 1). Pontos [x, z, altura da estrada].
   */
  edge(gx: number, gz: number, dir: 0 | 1) {
    const k = `${gx},${gz},${dir}`
    if (this.edges.has(k)) return this.edges.get(k)!
    const a = this.node(gx, gz)
    const b = dir === 0 ? this.node(gx + 1, gz) : this.node(gx, gz + 1)
    const s = subSeed(this.seed, 23 + dir)
    if (!a.dry || !b.dry || hash01(gx, gz, s) > 0.8) {
      this.edges.set(k, null)
      return null
    }
    const kind: RoadKind = a.village && b.village ? 'road' : 'path'
    const half = kind === 'road' ? ROAD_HALF : PATH_HALF
    const dx = b.x - a.x
    const dz = b.z - a.z
    const len = Math.hypot(dx, dz)
    const nx = -dz / len
    const nz = dx / len
    const bow = (hash01(gx, gz, s + 1) - 0.5) * 0.35 * len
    const wig = (hash01(gx, gz, s + 2) - 0.5) * 0.1 * len
    const phase = hash01(gx, gz, s + 3) * Math.PI * 2
    const n = Math.max(6, Math.round(len / 9))
    const pts: [number, number, number][] = []
    for (let i = 0; i <= n; i++) {
      const t = i / n
      const env = Math.sin(Math.PI * t)
      const off = bow * env + wig * Math.sin(3 * Math.PI * t + phase) * env
      const x = a.x + dx * t + nx * off
      const z = a.z + dz * t + nz * off
      let h: number
      if (i === 0) h = a.h
      else if (i === n) h = b.h
      else {
        // Relevo suavizado (5 amostras); estrada nunca abaixo de 0,25 (sobre a água vira ponte)
        let sum = 0
        for (const [ox, oz] of [[0, 0], [4, 0], [-4, 0], [0, 4], [0, -4]]) sum += this.base(x + ox, z + oz)
        h = Math.max(0.25, sum / 5)
      }
      pts.push([x, z, h])
    }
    // Suaviza as alturas ao longo do traçado (sem calombos)
    for (let pass = 0; pass < 2; pass++)
      for (let i = 1; i < n; i++) pts[i][2] = Math.max(0.25, (pts[i - 1][2] + pts[i][2] * 2 + pts[i + 1][2]) / 4)
    const e = { pts, half, kind }
    this.edges.set(k, e)
    return e
  }

  /** Segmentos das estradas cujo retângulo envolvente toca [x0,x1]×[z0,z1]. */
  segmentsIn(x0: number, z0: number, x1: number, z1: number): RoadSegment[] {
    const out: RoadSegment[] = []
    // Uma aresta fica entre dois nós vizinhos (mais o arco): olha as células em volta
    const gx0 = Math.floor(x0 / GRID) - 1
    const gx1 = Math.floor(x1 / GRID) + 1
    const gz0 = Math.floor(z0 / GRID) - 1
    const gz1 = Math.floor(z1 / GRID) + 1
    for (let gx = gx0; gx <= gx1; gx++)
      for (let gz = gz0; gz <= gz1; gz++)
        for (const dir of [0, 1] as const) {
          const e = this.edge(gx, gz, dir)
          if (!e) continue
          for (let i = 0; i + 1 < e.pts.length; i++) {
            const [ax, az, ha] = e.pts[i]
            const [bx, bz, hb] = e.pts[i + 1]
            const minX = Math.min(ax, bx) - e.half
            const maxX = Math.max(ax, bx) + e.half
            const minZ = Math.min(az, bz) - e.half
            const maxZ = Math.max(az, bz) + e.half
            if (maxX < x0 || minX > x1 || maxZ < z0 || minZ > z1) continue
            out.push({ ax, az, bx, bz, ha, hb, half: e.half, kind: e.kind, minX, maxX, minZ, maxZ })
          }
        }
    return out
  }

  /** Estrada mais perto de (x,z) entre os segmentos dados (null se nenhum). */
  static nearest(segs: readonly RoadSegment[], x: number, z: number): RoadHit | null {
    let best: RoadHit | null = null
    for (const s of segs) {
      const [d, t] = segDist(s, x, z)
      // Compara pela borda (estrada larga "ganha" da trilha no cruzamento)
      if (!best || d - s.half < best.d - best.half) best = { d, h: s.ha + (s.hb - s.ha) * t, half: s.half, kind: s.kind }
    }
    return best
  }

  /** Lotes (praça + casas) de todas as aldeias cujo lote toca [x0,x1)×[z0,z1). */
  lotsIn(x0: number, z0: number, x1: number, z1: number): Lot[] {
    const out: Lot[] = []
    const gx0 = Math.floor((x0 - 70) / GRID)
    const gx1 = Math.floor((x1 + 70) / GRID)
    const gz0 = Math.floor((z0 - 70) / GRID)
    const gz1 = Math.floor((z1 + 70) / GRID)
    for (let gx = gx0; gx <= gx1; gx++)
      for (let gz = gz0; gz <= gz1; gz++)
        for (const l of this.village(gx, gz)) if (l.x1 > x0 && l.x0 < x1 && l.z1 > z0 && l.z0 < z1) out.push(l)
    return out
  }

  /** Lotes da aldeia do nó (vazio se o nó não for aldeia). */
  village(gx: number, gz: number): Lot[] {
    const k = nodeKey(gx, gz)
    const cached = this.villages.get(k)
    if (cached) return cached
    const n = this.node(gx, gz)
    const lots: Lot[] = []
    this.villages.set(k, lots)
    if (!n.village) return lots
    const rng = createRng(hashInt(gx, gz, subSeed(this.seed, 31)))
    const cx = Math.round(n.x)
    const cz = Math.round(n.z)
    lots.push({ id: `${k}:p`, kind: 'plaza', x0: cx - 4, x1: cx + 5, z0: cz - 4, z1: cz + 5, y: n.h, rot: 0, seed: hashInt(gx, gz, this.seed) })

    // Estradas que saem do nó, orientadas a partir dele
    const out: [number, number, number][][] = []
    const add = (e: ReturnType<RoadNetwork['edge']>, reverse: boolean) => {
      if (e) out.push(reverse ? [...e.pts].reverse() : e.pts)
    }
    add(this.edge(gx, gz, 0), false)
    add(this.edge(gx, gz, 1), false)
    add(this.edge(gx - 1, gz, 0), true)
    add(this.edge(gx, gz - 1, 1), true)
    const segs = this.segmentsIn(n.x - 80, n.z - 80, n.x + 80, n.z + 80)
    const free = (x0: number, z0: number, x1: number, z1: number) => {
      // Longe de toda estrada (com folga) e dos outros lotes
      for (let x = x0 - 1; x <= x1 + 1; x++)
        for (let z = z0 - 1; z <= z1 + 1; z++) {
          const r = RoadNetwork.nearest(segs, x, z)
          if (r && r.d < r.half + 0.8) return false
        }
      return lots.every((l) => x1 + 1 <= l.x0 || x0 >= l.x1 + 1 || z1 + 1 <= l.z0 || z0 >= l.z1 + 1)
    }

    let index = 0
    for (const pts of out) {
      // Comprimento acumulado ao longo da polilinha
      const acc = [0]
      for (let i = 1; i < pts.length; i++) acc.push(acc[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]))
      const total = acc[acc.length - 1]
      for (let s = 13; s < Math.min(52, total / 2 - 8); s += 12)
        for (const side of [-1, 1]) {
          if (rng() > 0.82) continue
          // Ponto e tangente no comprimento s
          let i = 1
          while (i < pts.length - 1 && acc[i] < s) i++
          const t = (s - acc[i - 1]) / Math.max(1e-6, acc[i] - acc[i - 1])
          const ax = pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t
          const az = pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t
          const ah = pts[i - 1][2] + (pts[i][2] - pts[i - 1][2]) * t
          const tl = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]) || 1
          const tx = (pts[i][0] - pts[i - 1][0]) / tl
          const tz = (pts[i][1] - pts[i - 1][1]) / tl
          // Normal apontando da rua para o lote
          const nx = -tz * side
          const nz = tx * side
          // Frente do prédio = de volta para a rua
          const rot = Math.abs(nx) > Math.abs(nz) ? (nx > 0 ? 3 : 1) : nz > 0 ? 2 : 0
          const front = 6 + Math.floor(rng() * 4)
          const depth = 6 + Math.floor(rng() * 3)
          const sx = rot % 2 ? depth : front
          const sz = rot % 2 ? front : depth
          const half = Math.max(sx, sz) / 2
          for (const gap of [2, 3.5, 5]) {
            const cxl = ax + nx * (ROAD_HALF + gap + half)
            const czl = az + nz * (ROAD_HALF + gap + half)
            const x0 = Math.round(cxl - sx / 2)
            const z0 = Math.round(czl - sz / 2)
            const b = this.base(x0 + sx / 2, z0 + sz / 2)
            if (b < 0.4 || Math.abs(b - ah) > 3.5) break
            if (!free(x0, z0, x0 + sx, z0 + sz)) continue
            lots.push({
              id: `${k}:${index++}`,
              kind: 'house',
              x0,
              x1: x0 + sx,
              z0,
              z1: z0 + sz,
              y: Math.max(1, Math.round(ah)),
              rot,
              seed: hashInt(x0, z0, this.seed ^ 0x51ed27),
            })
            break
          }
        }
    }
    return lots
  }

  /** Ponto de nascimento: a praça da aldeia (ou o nó) mais perto da origem. */
  spawnNode(): RoadNode {
    let best: RoadNode | null = null
    for (let r = 0; r < 6 && !best; r++)
      for (let gx = -r; gx <= r; gx++)
        for (let gz = -r; gz <= r; gz++) {
          if (Math.max(Math.abs(gx), Math.abs(gz)) !== r) continue
          const n = this.node(gx, gz)
          if (n.village && (!best || Math.hypot(n.x, n.z) < Math.hypot(best.x, best.z))) best = n
        }
    return best ?? this.node(0, 0)
  }
}
