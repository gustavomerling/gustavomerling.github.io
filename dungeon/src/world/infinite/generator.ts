/**
 * Gerador puro do mundo infinito: dado (seed, chunk) devolve o PLANO do chunk
 * (alturas dos cantos, texturas, pontes, pedras, árvores, plantas, lotes),
 * sem tocar em three nem nas camadas. O streamer aplica o plano no mundo.
 *
 * Relevo:
 *   clima (elevação + umidade, com domain warp) → biomas misturados
 *   (campina, bosque, colinas, serra rochosa, lago/brejo) → rios cavados
 *   → estradas e lotes aplainados → quantizado em ¼ de bloco nos CANTOS da
 *   grade global → rebaixado até cada célula caber num nível de bloco
 *   (mesma regra do buildTerrain, mas em iterações de Jacobi com número fixo
 *   e uma margem: o resultado num canto só depende dos vizinhos até PAD,
 *   então chunks vizinhos concordam na borda sem saber um do outro).
 */

import { fbm, hash01, lerp, ridged, smoothstep, subSeed } from './noise'
import { RoadNetwork, type Lot, type RoadHit, type RoadSegment } from './roads'

/** Lado do chunk (colunas), igual ao chunk de malha do BlockWorld. */
export const CHUNK = 16
/** Iterações de rebaixamento e margem (cantos) avaliada em volta do chunk. */
export const LOWER_ITERS = 8
export const PAD = LOWER_ITERS + 1
/** Degrau das alturas dos cantos (fração de bloco). */
export const STEP = 0.25
/** Nível da água (mundo): o mesmo do mapa padrão. */
export const WATER_LEVEL = -0.15
/** Topo do tabuleiro das pontes (bloco em y = -1). */
export const BRIDGE_Y = -1
/** Limites do relevo (cabe no volume de sombras de voxel: y de -16 a 48). */
const H_MIN = -5
const H_MAX = 34

export type Biome = 'lake' | 'marsh' | 'meadow' | 'forest' | 'hills' | 'highlands'

export interface Climate {
  /** Pontos com warp (coordenadas usadas pelos ruídos de detalhe). */
  wx: number
  wz: number
  /** Elevação continental e umidade, ~[-1, 1]. */
  e: number
  m: number
  tLake: number
  tHill: number
  tHigh: number
  /** 0..1: quanto é bosque. */
  forest: number
  /** 0..1: quanto é brejo. */
  marsh: number
}

/** [x, y, z, seed 0..1] — árvore nascendo do bloco de chão (x, y, z). */
export type PlannedTree = [number, number, number, number]
/** [x, y, z, yaw, id] — objeto (planta) já na altura do chão. */
export type PlannedPlant = [number, number, number, number, string]
/** [x, y, z, rot, id] — móvel (origem = canto mínimo). */
export type PlannedFurniture = [number, number, number, number, string]

export interface ChunkPlan {
  cx: number
  cz: number
  /** Célula mínima (x0, z0) do chunk. */
  x0: number
  z0: number
  /** Alturas finais dos cantos, (CHUNK+1)², índice i + k·(CHUNK+1). */
  corners: Float32Array
  /** Textura do topo e dos blocos de baixo de cada coluna, índice i + k·CHUNK. */
  surface: string[]
  under: string[]
  /** Colunas com tabuleiro de ponte (índice da coluna). */
  bridges: number[]
  /** Pedras: blocos cheios [x, y, z, textura]. */
  rocks: [number, number, number, string][]
  trees: PlannedTree[]
  plants: PlannedPlant[]
  furniture: PlannedFurniture[]
  /** Lotes que tocam o chunk (o prédio é recortado por chunk ao aplicar). */
  lots: Lot[]
}

/** Nível de bloco de uma célula (cantos a,b,c,d): o chão fica entre L e L+1. */
export function cellLevel(a: number, b: number, c: number, d: number) {
  return Math.floor(Math.min(a, b, c, d) + 1e-9)
}

/** Altura (mundo) do topo no ponto (u,v) ∈ [0,1]² de uma célula — bilinear como o BlockWorld. */
export function bilinear(a: number, b: number, c: number, d: number, u: number, v: number) {
  // a=(x0,z0) b=(x1,z0) c=(x1,z1) d=(x0,z1)
  return (a * (1 - u) + b * u) * (1 - v) + (d * (1 - u) + c * u) * v
}

const PLANTS_MEADOW = ['tall-grass', 'tall-grass', 'tall-grass', 'flowering-bush', 'bush']
const PLANTS_FOREST = ['bush', 'tall-grass', 'bush', 'flowering-bush']

export class InfiniteGenerator {
  readonly seed: number
  readonly roads: RoadNetwork
  private s: Record<string, number>

  constructor(seed: number) {
    this.seed = seed >>> 0
    const k = (n: number) => subSeed(this.seed, n)
    this.s = {
      warpX: k(1), warpZ: k(2), elev: k(3), moist: k(4), plains: k(5), hills: k(6),
      ridge: k(7), rough: k(8), lake: k(9), river: k(10), marsh: k(12), patch: k(13),
      tree: k(14), plant: k(15), rock: k(16),
    }
    this.roads = new RoadNetwork(this.seed, (x, z) => this.baseHeight(x, z))
  }

  climate(x: number, z: number): Climate {
    const s = this.s
    const wx = x + 34 * fbm(x / 230, z / 230, s.warpX, 2)
    const wz = z + 34 * fbm(x / 230, z / 230, s.warpZ, 2)
    const e = fbm(wx / 520, wz / 520, s.elev, 3) * 1.7
    const m = fbm(wx / 340 + 31.7, wz / 340 - 12.2, s.moist, 3) * 1.7
    const tLake = 1 - smoothstep(-0.55, -0.32, e)
    const tHill = smoothstep(0.02, 0.32, e)
    const tHigh = smoothstep(0.36, 0.66, e)
    const forest = smoothstep(0.0, 0.25, m) * (1 - tHigh) * (1 - tLake)
    const marsh = smoothstep(-0.32, -0.12, e) * (1 - smoothstep(-0.12, 0.02, e)) * smoothstep(0.15, 0.4, m)
    return { wx, wz, e, m, tLake, tHill, tHigh, forest, marsh }
  }

  /** Bioma predominante num ponto (rótulo para a HUD / densidades). */
  biomeAt(x: number, z: number): Biome {
    const c = this.climate(x, z)
    if (c.tLake > 0.5) return 'lake'
    if (c.tHigh > 0.5) return 'highlands'
    if (c.marsh > 0.5) return 'marsh'
    if (c.forest > 0.5) return 'forest'
    if (c.tHill > 0.5) return 'hills'
    return 'meadow'
  }

  /** Relevo natural (sem estradas nem lotes), contínuo. */
  baseHeight(x: number, z: number, c = this.climate(x, z)): number {
    const s = this.s
    const { wx, wz } = c
    const plains = 0.95 + 0.75 * fbm(wx / 70, wz / 70, s.plains, 3) - 1.05 * c.marsh
    const hills = 2.4 + 6 * (0.5 + 0.5 * fbm(wx / 95, wz / 95, s.hills, 3))
    const high = 8 + 17 * ridged(wx / 170, wz / 170, s.ridge, 3) + 2.2 * fbm(wx / 34, wz / 34, s.rough, 2)
    const lake = -1.9 + 0.55 * fbm(wx / 40, wz / 40, s.lake, 2)
    let h = lerp(lerp(lerp(plains, hills, c.tHill), high, c.tHigh), lake, c.tLake)
    // Rios: onde o ruído cruza o zero, uma calha abaixo da água (só nas terras baixas)
    const r = Math.abs(fbm(wx / 380, wz / 380, s.river, 2)) * 1.7
    const carve = (1 - smoothstep(0.022, 0.055, r)) * (1 - smoothstep(0.12, 0.38, c.e))
    if (carve > 0) h = lerp(h, Math.min(h, -1.15 + 12 * r), carve)
    return Math.max(H_MIN, Math.min(H_MAX, h))
  }

  /**
   * Altura final contínua num ponto: relevo + estradas e lotes aplainados.
   * `segs`/`lots`: os que podem influenciar a região (pré-filtrados).
   */
  height(x: number, z: number, segs: readonly RoadSegment[], lots: readonly Lot[]): number {
    const c = this.climate(x, z)
    let h = this.baseHeight(x, z, c)
    const r = RoadNetwork.nearest(segs, x, z)
    if (r) {
      // Aplaina até a altura da estrada; sobre a água não aterra (vira ponte)
      const w = (1 - smoothstep(r.half + 0.6, r.half + 5.5, r.d)) * smoothstep(-0.4, 0.25, h)
      if (w > 0) h = lerp(h, Math.max(r.h, h < 0.25 ? h : r.h), w)
    }
    for (const l of lots) {
      const dx = Math.max(l.x0 - 1 - x, 0, x - (l.x1 + 1))
      const dz = Math.max(l.z0 - 1 - z, 0, z - (l.z1 + 1))
      const d = Math.hypot(dx, dz)
      if (d >= 5) continue
      h = lerp(h, l.y, 1 - smoothstep(0, 5, d))
    }
    return Math.max(H_MIN, Math.min(H_MAX, h))
  }

  /** Segmentos e lotes que podem afetar o retângulo de células dado (com a margem de aplainar). */
  influences(x0: number, z0: number, x1: number, z1: number) {
    const m = PAD + 7
    return {
      segs: this.roads.segmentsIn(x0 - m, z0 - m, x1 + m, z1 + m),
      lots: this.roads.lotsIn(x0 - m, z0 - m, x1 + m, z1 + m),
    }
  }

  /**
   * Alturas finais dos cantos de [x0, x0+n]×[z0, z0+n] (n+1 por lado):
   * quantiza e rebaixa (Jacobi, LOWER_ITERS passos) numa janela com margem PAD.
   */
  corners(x0: number, z0: number, n: number, segs: readonly RoadSegment[], lots: readonly Lot[]): Float32Array {
    const W = n + 1 + 2 * PAD
    let H = new Float64Array(W * W)
    for (let k = 0; k < W; k++)
      for (let i = 0; i < W; i++) H[i + k * W] = Math.round(this.height(x0 - PAD + i, z0 - PAD + k, segs, lots) / STEP) * STEP
    let next = new Float64Array(W * W)
    const cap = new Float64Array((W - 1) * (W - 1))
    for (let it = 0; it < LOWER_ITERS; it++) {
      let changed = false
      for (let k = 0; k < W - 1; k++)
        for (let i = 0; i < W - 1; i++) {
          const p = i + k * W
          cap[i + k * (W - 1)] = cellLevel(H[p], H[p + 1], H[p + 1 + W], H[p + W]) + 1
        }
      for (let k = 0; k < W; k++)
        for (let i = 0; i < W; i++) {
          let v = H[i + k * W]
          // Células que tocam o canto (até 4)
          for (let dk = -1; dk <= 0; dk++)
            for (let di = -1; di <= 0; di++) {
              const ci = i + di
              const ck = k + dk
              if (ci < 0 || ck < 0 || ci >= W - 1 || ck >= W - 1) continue
              const cv = cap[ci + ck * (W - 1)]
              if (v > cv + 1e-9) v = cv
            }
          if (v !== H[i + k * W]) changed = true
          next[i + k * W] = v
        }
      ;[H, next] = [next, H]
      if (!changed) break
    }
    const out = new Float32Array((n + 1) * (n + 1))
    for (let k = 0; k <= n; k++) for (let i = 0; i <= n; i++) out[i + k * (n + 1)] = H[i + PAD + (k + PAD) * W]
    return out
  }

  /** Plano completo de um chunk (determinístico). */
  plan(cx: number, cz: number): ChunkPlan {
    const N = CHUNK
    const x0 = cx * N
    const z0 = cz * N
    const { segs, lots: nearLots } = this.influences(x0, z0, x0 + N, z0 + N)
    const corners = this.corners(x0, z0, N, segs, nearLots)
    const C = N + 1
    const lots = nearLots.filter((l) => l.x1 > x0 && l.x0 < x0 + N && l.z1 > z0 && l.z0 < z0 + N)
    const s = this.s

    const surface: string[] = new Array(N * N)
    const under: string[] = new Array(N * N)
    const bridges: number[] = []
    const rocks: ChunkPlan['rocks'] = []
    const trees: PlannedTree[] = []
    const plants: PlannedPlant[] = []
    const furniture: PlannedFurniture[] = []
    /** Colunas onde não nasce nada (estrada, lote, ponte, pedra). */
    const busy = new Uint8Array(N * N)
    const roadAt: (RoadHit | null)[] = new Array(N * N)
    const climates: Climate[] = new Array(N * N)
    const inLot = (x: number, z: number, m: number) => lots.some((l) => x >= l.x0 - m && x < l.x1 + m && z >= l.z0 - m && z < l.z1 + m)

    for (let k = 0; k < N; k++)
      for (let i = 0; i < N; i++) {
        const x = x0 + i
        const z = z0 + k
        const ci = i + k * N
        const a = corners[i + k * C]
        const b = corners[i + 1 + k * C]
        const c = corners[i + 1 + (k + 1) * C]
        const d = corners[i + (k + 1) * C]
        const top = (a + b + c + d) / 4
        const slope = Math.max(a, b, c, d) - Math.min(a, b, c, d)
        const cl = this.climate(x + 0.5, z + 0.5)
        climates[ci] = cl
        const road = RoadNetwork.nearest(segs, x + 0.5, z + 0.5)
        roadAt[ci] = road
        const patch = fbm(x / 9, z / 9, s.patch, 2)
        const jitter = hash01(x, z, s.patch)
        let tex = 'meadow'
        let below = 'dirt'
        if (cl.tHigh > 0.5) below = 'stone-wall'

        if (top < WATER_LEVEL - 0.45) tex = top < -1.2 ? 'dirt' : 'sand'
        else if (top < 0.3) tex = cl.marsh > 0.5 && top > WATER_LEVEL + 0.1 ? (patch > 0 ? 'meadow' : 'dirt') : 'sand'
        else if (cl.tHigh > 0.5) {
          if (slope >= 0.5) tex = jitter < 0.25 ? 'old-stone' : 'stone-wall'
          else if (top > 19) tex = patch > 0.1 ? 'old-stone' : 'moss-stone'
          else tex = patch > 0.25 ? 'moss-stone' : patch < -0.3 ? 'dirt' : 'meadow'
        } else if (slope >= 0.75) tex = cl.tHill > 0.5 && jitter < 0.3 ? 'stone-wall' : 'dirt'
        else if (cl.forest > 0.5) tex = patch > 0.35 ? 'dirt' : 'meadow'
        else tex = patch > 0.5 ? 'dirt' : 'meadow'

        // Estrada / trilha (com borda irregular)
        if (road && road.d < road.half + (jitter - 0.5) * 0.6) {
          tex = road.kind === 'road' ? 'cobblestone' : 'dirt'
          busy[ci] = 1
          if (top < 0) {
            bridges.push(ci)
            tex = 'wood-planks'
          }
        } else if (road && road.d < road.half + 2.2) busy[ci] = 1

        for (const l of lots) {
          if (x < l.x0 - 1 || x >= l.x1 + 1 || z < l.z0 - 1 || z >= l.z1 + 1) continue
          busy[ci] = 1
          if (l.kind === 'plaza' && x >= l.x0 && x < l.x1 && z >= l.z0 && z < l.z1) tex = 'cobblestone'
          else if (tex === 'meadow' && jitter < 0.35) tex = 'dirt'
        }
        surface[ci] = tex
        under[ci] = below
      }

    // Pedras soltas: colunas da serra (e algumas nas colinas) ganham um bloco cheio
    for (let k = 0; k < N; k++)
      for (let i = 0; i < N; i++) {
        const ci = i + k * N
        if (busy[ci] || surface[ci] === 'sand' || surface[ci] === 'wood-planks') continue
        const cl = climates[ci]
        const p = cl.tHigh > 0.5 ? 0.012 : cl.tHill > 0.5 ? 0.004 : cl.forest > 0.5 ? 0.002 : 0
        const x = x0 + i
        const z = z0 + k
        if (hash01(x, z, s.rock) >= p) continue
        const a = corners[i + k * C]
        const b = corners[i + 1 + k * C]
        const c = corners[i + 1 + (k + 1) * C]
        const d = corners[i + (k + 1) * C]
        if (Math.min(a, b, c, d) < 0.4) continue
        const L = cellLevel(a, b, c, d)
        const y = L
        const tex = hash01(x, z, s.rock + 1) < 0.5 ? 'moss-stone' : 'old-stone'
        rocks.push([x, y, z, tex])
        if (cl.tHigh > 0.5 && hash01(x, z, s.rock + 2) < 0.35) rocks.push([x, y + 1, z, 'old-stone'])
        busy[ci] = 1
      }

    // Árvores: grade com sorteio de posição (3 m), densidade pelo bioma
    const TG = 3
    for (let gz = Math.floor(z0 / TG); gz * TG < z0 + N; gz++)
      for (let gx = Math.floor(x0 / TG); gx * TG < x0 + N; gx++) {
        const x = gx * TG + Math.floor(hash01(gx, gz, s.tree) * TG)
        const z = gz * TG + Math.floor(hash01(gx, gz, s.tree + 1) * TG)
        if (x < x0 || x >= x0 + N || z < z0 || z >= z0 + N) continue
        const i = x - x0
        const k = z - z0
        const ci = i + k * N
        if (busy[ci]) continue
        const cl = climates[ci]
        const density =
          0.04 + 0.6 * cl.forest + 0.1 * cl.tHill * (1 - cl.tHigh) + 0.07 * cl.tHigh + 0.12 * cl.marsh
        if (hash01(gx, gz, s.tree + 2) >= density) continue
        const a = corners[i + k * C]
        const b = corners[i + 1 + k * C]
        const c = corners[i + 1 + (k + 1) * C]
        const d = corners[i + (k + 1) * C]
        const top = bilinear(a, b, c, d, 0.5, 0.5)
        const slope = Math.max(a, b, c, d) - Math.min(a, b, c, d)
        if (top < 0.35 || slope > 0.75 || surface[ci] === 'stone-wall' || surface[ci] === 'old-stone') continue
        if (inLot(x, z, 2)) continue
        const L = cellLevel(a, b, c, d)
        const flat = [a, b, c, d].every((h) => Math.abs(h - L) < 1e-9)
        trees.push([x, flat ? L - 1 : L, z, hash01(gx, gz, s.tree + 3)])
        busy[ci] = 2
      }

    // Plantas (capim e arbustos), poucas por chunk; juncos na beira d'água
    for (let k = 0; k < N; k++)
      for (let i = 0; i < N; i++) {
        const ci = i + k * N
        if (busy[ci]) continue
        const x = x0 + i
        const z = z0 + k
        const cl = climates[ci]
        const a = corners[i + k * C]
        const b = corners[i + 1 + k * C]
        const c = corners[i + 1 + (k + 1) * C]
        const d = corners[i + (k + 1) * C]
        const u = 0.2 + hash01(x, z, s.plant + 1) * 0.6
        const v = 0.2 + hash01(x, z, s.plant + 2) * 0.6
        const y = bilinear(a, b, c, d, u, v)
        const shore = y > WATER_LEVEL - 0.35 && y < 0.3
        if (y < WATER_LEVEL - 0.35 || surface[ci].includes('stone')) continue
        const density = shore ? 0.12 : 0.012 + 0.03 * cl.forest + 0.02 * cl.marsh
        if (hash01(x, z, s.plant) >= density) continue
        const list = cl.forest > 0.5 ? PLANTS_FOREST : PLANTS_MEADOW
        const id = shore ? (hash01(x, z, s.plant + 3) < 0.7 ? 'tall-grass' : 'bush') : list[Math.floor(hash01(x, z, s.plant + 3) * list.length)]
        plants.push([x + u, y, z + v, hash01(x, z, s.plant + 4) * Math.PI * 2, id])
      }

    // Praças: um poço no meio
    for (const l of lots) {
      if (l.kind !== 'plaza') continue
      const wx = l.x0 + 4
      const wz = l.z0 + 4
      if (wx >= x0 && wx < x0 + N && wz >= z0 && wz < z0 + N) furniture.push([wx, l.y, wz, 0, 'well'])
    }

    return { cx, cz, x0, z0, corners, surface, under, bridges, rocks, trees, plants, furniture, lots }
  }

  /**
   * Altura aproximada do chão (sem o rebaixamento por célula): para lugares
   * ainda não gerados (profundidade da água ao longe, nascimento).
   */
  approxHeight(x: number, z: number): number {
    const { segs, lots } = this.influences(x - 1, z - 1, x + 1, z + 1)
    return this.height(x, z, segs, lots)
  }

  /** Ponto de nascimento: na praça da aldeia mais perto da origem, ao lado do poço. */
  spawn(): { x: number; z: number; yaw: number } {
    const n = this.roads.spawnNode()
    return { x: Math.round(n.x) + 0.5, z: Math.round(n.z) + 3.5, yaw: 0 }
  }
}

