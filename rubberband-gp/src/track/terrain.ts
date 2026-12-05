import { BufferAttribute, BufferGeometry, Color } from 'three'
import { mulberry32 } from '../simulation/rubberBand'
import { CURB_WIDTH } from './buildTrack'
import type { Track } from './types'

const CELL = 30
const GRID_STEP = 4
const MARGIN = 170

interface Sample {
  x: number
  z: number
  y: number
}

/**
 * Terreno em volta da pista: plano perto do traçado, colinas suaves longe
 * dele e trincheiras onde a pista desce para passar sob uma ponte.
 */
export class Terrain {
  readonly minX: number
  readonly maxX: number
  readonly minZ: number
  readonly maxZ: number
  private cells = new Map<string, Sample[]>()
  private phases: number[]
  private flat: number

  constructor(private track: Track) {
    const xs = track.points.map((p) => p.x)
    const zs = track.points.map((p) => p.z)
    this.minX = Math.min(...xs) - MARGIN
    this.maxX = Math.max(...xs) + MARGIN
    this.minZ = Math.min(...zs) - MARGIN
    this.maxZ = Math.max(...zs) + MARGIN
    for (const p of track.points) {
      const key = this.key(Math.floor(p.x / CELL), Math.floor(p.z / CELL))
      const list = this.cells.get(key) ?? []
      list.push({ x: p.x, z: p.z, y: p.y })
      this.cells.set(key, list)
    }
    const rng = mulberry32(track.seed ^ 0x7e44a1)
    this.phases = Array.from({ length: 8 }, () => rng() * Math.PI * 2)
    this.flat = track.halfWidth + CURB_WIDTH + 3.5
  }

  private key(cx: number, cz: number): string {
    return `${cx},${cz}`
  }

  /** Distância à pista e o menor y das amostras da trincheira por perto. */
  private probe(x: number, z: number): { dist: number; trench: number } {
    const cx = Math.floor(x / CELL)
    const cz = Math.floor(z / CELL)
    let dist = CELL * 2
    let trench = 0
    for (let dx = -2; dx <= 2; dx++) {
      for (let dz = -2; dz <= 2; dz++) {
        const list = this.cells.get(this.key(cx + dx, cz + dz))
        if (!list) continue
        for (const s of list) {
          const d = Math.hypot(s.x - x, s.z - z)
          if (d < dist) dist = d
          if (s.y < 0) trench = Math.min(trench, this.cut(d, s.y))
        }
      }
    }
    return { dist, trench }
  }

  /** Perfil da trincheira: fundo plano na largura da pista e talude suave. */
  private cut(d: number, y: number): number {
    if (d <= this.flat) return y - 0.08
    const t = Math.min(1, (d - this.flat) / 12)
    return (y - 0.08) * (1 - t * t * (3 - 2 * t))
  }

  private hills(x: number, z: number): number {
    const p = this.phases
    return (
      Math.sin(x * 0.012 + p[0]) * Math.cos(z * 0.011 + p[1]) * 3 +
      Math.sin(x * 0.031 + z * 0.02 + p[2]) * 1.2 +
      Math.cos(z * 0.027 - x * 0.015 + p[3]) * 1.0 +
      2.2
    )
  }

  heightAt(x: number, z: number): number {
    const { dist, trench } = this.probe(x, z)
    // Satura antes de 60 m: além disso a busca por células não é exata.
    const ramp = Math.min(1, Math.max(0, (dist - this.flat - 14) / 30))
    const hill = this.hills(x, z) * ramp * ramp
    return trench < 0 ? Math.min(trench, hill) : hill - 0.02
  }

  /** Distância aproximada até o centro da pista (até 60 m). */
  distanceToTrack(x: number, z: number): number {
    return this.probe(x, z).dist
  }

  buildGeometry(): BufferGeometry {
    const nx = Math.ceil((this.maxX - this.minX) / GRID_STEP)
    const nz = Math.ceil((this.maxZ - this.minZ) / GRID_STEP)
    const rng = mulberry32(this.track.seed ^ 0x91)
    const heights: number[] = []
    for (let j = 0; j <= nz; j++) {
      for (let i = 0; i <= nx; i++) {
        heights.push(this.heightAt(this.minX + i * GRID_STEP, this.minZ + j * GRID_STEP))
      }
    }
    const positions: number[] = []
    const colors: number[] = []
    const grass = [new Color('#6f9a4d'), new Color('#78a453'), new Color('#679247')]
    const dirt = new Color('#8f6e45')
    const high = new Color('#88ac5e')
    const pushTri = (pts: number[][]) => {
      const avgY = (pts[0][1] + pts[1][1] + pts[2][1]) / 3
      const base = avgY < -0.6 ? dirt : avgY > 3 ? high : grass[Math.floor(rng() * grass.length)]
      for (const v of pts) {
        positions.push(v[0], v[1], v[2])
        colors.push(base.r, base.g, base.b)
      }
    }
    const vert = (i: number, j: number) => [
      this.minX + i * GRID_STEP,
      heights[j * (nx + 1) + i],
      this.minZ + j * GRID_STEP,
    ]
    for (let j = 0; j < nz; j++) {
      for (let i = 0; i < nx; i++) {
        const a = vert(i, j)
        const b = vert(i + 1, j)
        const c = vert(i, j + 1)
        const d = vert(i + 1, j + 1)
        pushTri([a, c, b])
        pushTri([b, c, d])
      }
    }
    const g = new BufferGeometry()
    g.setAttribute('position', new BufferAttribute(new Float32Array(positions), 3))
    g.setAttribute('color', new BufferAttribute(new Float32Array(colors), 3))
    g.computeVertexNormals()
    return g
  }
}
