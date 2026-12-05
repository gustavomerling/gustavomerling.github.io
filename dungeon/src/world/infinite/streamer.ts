import * as THREE from 'three'
import type { VoxelShadowField } from '../../engine/VoxelShadows'
import type { Water } from '../../engine/Water'
import type { BlockWorld, Cell, CornerHeights } from '../BlockWorld'
import type { FurnitureLayer } from '../FurnitureLayer'
import type { ItemLayer } from '../ItemLayer'
import type { TreeLayer } from '../TreeLayer'
import { bilinear, BRIDGE_Y, CHUNK, cellLevel, InfiniteGenerator, WATER_LEVEL, type ChunkPlan } from './generator'
import type { Lot } from './roads'

export interface InfiniteDeps {
  world: BlockWorld
  trees: TreeLayer
  items: ItemLayer
  furniture: FurnitureLayer
  shadows?: VoxelShadowField
  water?: Water
  /** Luzes/móveis mudaram (ex.: lightPool.invalidate). Uma vez por chunk, nunca por bloco. */
  changed?: () => void
}

/**
 * Hook dos prédios: chamado uma vez por (lote, chunk que o lote toca), depois
 * do terreno do chunk. Deve colocar SÓ o que cai dentro das colunas do chunk
 * (x em [plan.x0, plan.x0+16), z idem) e com sets silenciosos, para o
 * descarregamento por chunk funcionar.
 * TODO(prédios): ligar src/world/buildings (generateBuilding + placeBuilding
 * recortado por chunk). Sem placer, o lote fica só aplainado (a praça ganha o poço).
 */
export type LotPlacer = (lot: Lot, plan: ChunkPlan, deps: InfiniteDeps) => void

interface ChunkState {
  cx: number
  cz: number
  job: Generator<void, void, void> | null
  plan: ChunkPlan | null
  trees: string[]
  items: number[]
  furniture: [Cell, number][]
}

/** Lado (m) do plano d'água que segue o jogador. */
const WATER_SIZE = 128
const ckey = (cx: number, cz: number) => `${cx},${cz}`

/**
 * Streaming do mundo infinito: gera chunks (16×16 colunas) num raio em volta
 * do jogador, os mais perto primeiro, dentro de um orçamento de tempo por
 * frame; descarrega os longes (blocos, árvores, objetos, móveis do chunk).
 * Também recentra o volume das sombras de voxel e o plano d'água.
 * Edições do jogador NÃO sobrevivem ao descarregar (ainda).
 */
export class InfiniteWorld {
  readonly gen: InfiniteGenerator
  /** Raio (chunks) de carregamento; descarrega além de radius + 2. */
  radius = 5
  budgetMs = 4
  placer?: LotPlacer
  private deps: InfiniteDeps
  private chunks = new Map<string, ChunkState>()

  constructor(deps: InfiniteDeps, seed: number) {
    this.deps = deps
    this.gen = new InfiniteGenerator(seed)
  }

  get loaded() {
    return this.chunks.size
  }

  /** Ponto de nascimento (pés) — praça da aldeia mais perto da origem. Gera os chunks em volta na hora. */
  spawn(): { x: number; y: number; z: number; yaw: number } {
    const s = this.gen.spawn()
    this.generateNow(s.x, s.z, 1)
    return { ...s, y: this.groundAt(s.x, s.z) + 0.02 }
  }

  /** Altura do chão: dos cantos do chunk carregado, ou aproximada. */
  groundAt(x: number, z: number): number {
    const cx = Math.floor(x / CHUNK)
    const cz = Math.floor(z / CHUNK)
    const p = this.chunks.get(ckey(cx, cz))?.plan
    if (!p) return this.gen.approxHeight(x, z)
    const i = Math.floor(x) - p.x0
    const k = Math.floor(z) - p.z0
    const C = CHUNK + 1
    const c = p.corners
    return bilinear(c[i + k * C], c[i + 1 + k * C], c[i + 1 + (k + 1) * C], c[i + (k + 1) * C], x - Math.floor(x), z - Math.floor(z))
  }

  /** Profundidade da água para o plano (carregado: blocos planejados; longe: relevo base). */
  depthAt = (x: number, z: number): number => {
    const p = this.chunks.get(ckey(Math.floor(x / CHUNK), Math.floor(z / CHUNK)))?.plan
    return WATER_LEVEL - (p ? this.groundAt(x, z) : this.gen.baseHeight(x, z))
  }

  /** Gera de uma vez (síncrono) os chunks num raio em volta de (x, z). */
  generateNow(x: number, z: number, r: number) {
    const pcx = Math.floor(x / CHUNK)
    const pcz = Math.floor(z / CHUNK)
    for (let cx = pcx - r; cx <= pcx + r; cx++)
      for (let cz = pcz - r; cz <= pcz + r; cz++) {
        const st = this.ensure(cx, cz)
        while (st.job && !st.job.next().done);
        st.job = null
      }
    this.deps.changed?.()
  }

  /** Chame uma vez por frame. */
  update(pos: THREE.Vector3) {
    const start = performance.now()
    const pcx = Math.floor(pos.x / CHUNK)
    const pcz = Math.floor(pos.z / CHUNK)
    const { world, shadows, water, furniture } = this.deps

    // Sombras e água seguem o jogador (passos de 16 m, com folga)
    if (shadows?.follow(pos.x, pos.y, pos.z, world)) furniture.reapplyOccupancy()
    if (water) {
      const a = water.area
      const cxw = (a.x0 + a.x1) / 2
      const czw = (a.z0 + a.z1) / 2
      if (a.x1 - a.x0 !== WATER_SIZE || Math.abs(pos.x - cxw) > 16 || Math.abs(pos.z - czw) > 16) {
        const x0 = Math.round(pos.x / 16) * 16 - WATER_SIZE / 2
        const z0 = Math.round(pos.z / 16) * 16 - WATER_SIZE / 2
        water.setArea({ x0, x1: x0 + WATER_SIZE, z0, z1: z0 + WATER_SIZE }, this.depthAt)
      }
    }

    // Descarrega os longes (histerese de 2 chunks)
    const far = this.radius + 2
    for (const st of [...this.chunks.values()])
      if (Math.max(Math.abs(st.cx - pcx), Math.abs(st.cz - pcz)) > far) this.unload(st)

    // Fila: chunks do raio ainda não prontos, do mais perto ao mais longe
    const todo: [number, number, number][] = []
    const r = this.radius
    for (let cx = pcx - r; cx <= pcx + r; cx++)
      for (let cz = pcz - r; cz <= pcz + r; cz++) {
        const d = Math.hypot(cx - pcx, cz - pcz)
        if (d > r + 0.5) continue
        const st = this.chunks.get(ckey(cx, cz))
        if (!st || st.job) todo.push([d, cx, cz])
      }
    todo.sort((a, b) => a[0] - b[0])
    let touched = false
    for (const [, cx, cz] of todo) {
      const st = this.ensure(cx, cz)
      while (st.job) {
        touched = true
        if (st.job.next().done) st.job = null
        if (performance.now() - start > this.budgetMs) break
      }
      if (performance.now() - start > this.budgetMs) break
    }
    if (touched) this.deps.changed?.()
  }

  /** Descarrega tudo (sair do modo). As camadas/mundo são limpas pelo mapa seguinte. */
  dispose() {
    this.chunks.clear()
  }

  private ensure(cx: number, cz: number): ChunkState {
    const k = ckey(cx, cz)
    let st = this.chunks.get(k)
    if (!st) {
      st = { cx, cz, job: null, plan: null, trees: [], items: [], furniture: [] }
      st.job = this.build(st)
      this.chunks.set(k, st)
    }
    return st
  }

  private unload(st: ChunkState) {
    const { world, trees, items, furniture } = this.deps
    world.clearColumn(st.cx, st.cz)
    for (const t of st.trees) trees.remove(t, true)
    for (const i of st.items) items.remove(i)
    for (const [o, rot] of st.furniture) furniture.set(o, rot, null, true)
    st.job = null
    this.chunks.delete(ckey(st.cx, st.cz))
  }

  /** Aplica o plano em etapas (cada yield devolve o controle ao orçamento). */
  private *build(st: ChunkState): Generator<void, void, void> {
    const { world, trees, items, furniture, water } = this.deps
    const plan = this.gen.plan(st.cx, st.cz)
    st.plan = plan
    yield
    const N = CHUNK
    const C = N + 1
    const c = plan.corners
    // Nível e topo de cada coluna
    const top = new Int32Array(N * N)
    const level = new Int32Array(N * N)
    for (let k = 0; k < N; k++)
      for (let i = 0; i < N; i++) {
        const a = c[i + k * C], b = c[i + 1 + k * C], cc = c[i + 1 + (k + 1) * C], d = c[i + (k + 1) * C]
        const L = cellLevel(a, b, cc, d)
        const flat = Math.abs(a - L) < 1e-9 && Math.abs(b - L) < 1e-9 && Math.abs(cc - L) < 1e-9 && Math.abs(d - L) < 1e-9
        level[i + k * N] = L
        top[i + k * N] = flat ? L - 1 : L
      }
    // Colunas rasas: só até 2 abaixo do vizinho mais baixo (as laterais visíveis fecham)
    for (let k = 0; k < N; k++) {
      for (let i = 0; i < N; i++) {
        const ci = i + k * N
        const t = top[ci]
        let low = t
        const border = i === 0 || k === 0 || i === N - 1 || k === N - 1
        if (border) low = t - 2
        for (const [di, dk] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const ni = i + di
          const nk = k + dk
          if (ni >= 0 && nk >= 0 && ni < N && nk < N) low = Math.min(low, top[ni + nk * N])
        }
        const x = plan.x0 + i
        const z = plan.z0 + k
        for (let y = low - 2; y <= t; y++) world.set(x, y, z, y === t ? plan.surface[ci] : plan.under[ci], true)
        const L = level[ci]
        if (t === L) {
          const sh = [c[i + k * C] - L, c[i + 1 + k * C] - L, c[i + 1 + (k + 1) * C] - L, c[i + (k + 1) * C] - L] as unknown as CornerHeights
          world.setShape(x, L, z, sh, true)
        }
      }
      if (k % 4 === 3) yield
    }
    // Pontes: tabuleiro de tábuas rente ao nível 0
    for (const ci of plan.bridges) {
      const x = plan.x0 + (ci % N)
      const z = plan.z0 + Math.floor(ci / N)
      world.set(x, BRIDGE_Y, z, 'wood-planks', true)
      for (let y = BRIDGE_Y + 1; y <= BRIDGE_Y + 3; y++) world.set(x, y, z, null, true)
    }
    for (const [x, y, z, tex] of plan.rocks) world.set(x, y, z, tex, true)
    yield
    for (const [x, y, z, seed] of plan.trees) {
      if (!trees.canPlant([x, y, z], seed)) continue
      st.trees.push(trees.plant([x, y, z], seed, true))
      yield
    }
    for (const [x, y, z, yaw, id] of plan.plants) {
      const key = items.add(new THREE.Vector3(x, y, z), yaw, id, true)
      if (key !== null) st.items.push(key)
    }
    for (const [x, y, z, rot, id] of plan.furniture) {
      furniture.set([x, y, z], rot, id, true)
      st.furniture.push([[x, y, z], rot])
    }
    yield
    if (this.placer) for (const lot of plan.lots) this.placer(lot, plan, this.deps)
    if (water) water.bakeDepthRegion(plan.x0, plan.z0, plan.x0 + N, plan.z0 + N, this.depthAt)
  }
}
