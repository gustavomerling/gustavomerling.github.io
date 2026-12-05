import { useMemo, type ReactNode } from 'react'
import type { Track } from '../track/types'

interface Run {
  d: string
  dirt: boolean
  bridge: boolean
}

/** Divide a pista em trechos contínuos de mesmo piso e camada. */
function buildRuns(track: Track): Run[] {
  const n = track.points.length
  const runs: Run[] = []
  let current: Run | null = null
  for (let i = 0; i <= n; i++) {
    const k = i % n
    const p = track.points[k]
    const dirt = track.surfaces[k] === 'dirt'
    const bridge = p.y > 0.6
    const cmd = `${p.x.toFixed(1)} ${p.z.toFixed(1)}`
    if (!current || current.dirt !== dirt || current.bridge !== bridge) {
      if (current) current.d += ` L${cmd}`
      current = { d: `M${cmd}`, dirt, bridge }
      runs.push(current)
    } else current.d += ` L${cmd}`
  }
  return runs
}

export function trackViewBox(track: Track, pad = 30): string {
  const xs = track.points.map((p) => p.x)
  const zs = track.points.map((p) => p.z)
  const minX = Math.min(...xs) - pad
  const minZ = Math.min(...zs) - pad
  return `${minX} ${minZ} ${Math.max(...xs) - minX + pad} ${Math.max(...zs) - minZ + pad}`
}

interface Props {
  track: Track
  className?: string
  /** Largura do traço em metros. */
  width?: number
  children?: ReactNode
  /** Elástico original (unidades da miniatura) desenhado por cima, para comparar. */
  band?: { x: number; z: number }[]
}

function bandPath(track: Track, band: { x: number; z: number }[]): string {
  let cx = 0
  let cz = 0
  for (const p of band) {
    cx += p.x / band.length
    cz += p.z / band.length
  }
  return band
    .map((p, i) => `${i ? 'L' : 'M'}${((p.x - cx) * track.scale).toFixed(1)} ${((p.z - cz) * track.scale).toFixed(1)}`)
    .join(' ') + ' Z'
}

/** Desenho 2D da pista visto de cima (norte para cima), pontes por cima. */
export function TrackMap({ track, className, width = 12, children, band }: Props) {
  const runs = useMemo(() => buildRuns(track), [track])
  const start = track.points[0]
  const right = track.rights[0]
  const hw = width * 0.75
  const color = (r: Run) => (r.dirt ? '#b98450' : '#e8e4da')
  return (
    <svg className={className} viewBox={trackViewBox(track)} preserveAspectRatio="xMidYMid meet">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {runs.filter((r) => !r.bridge).map((r, i) => (
          <path key={`l${i}`} d={r.d} stroke={color(r)} strokeWidth={width} />
        ))}
        {runs.filter((r) => r.bridge).map((r, i) => (
          <g key={`b${i}`}>
            <path d={r.d} stroke="#11151c" strokeWidth={width * 1.9} strokeLinecap="butt" />
            <path d={r.d} stroke={color(r)} strokeWidth={width} strokeLinecap="butt" />
          </g>
        ))}
      </g>
      <line
        x1={start.x - right.x * hw}
        y1={start.z - right.z * hw}
        x2={start.x + right.x * hw}
        y2={start.z + right.z * hw}
        stroke="#e2553d"
        strokeWidth={width * 0.45}
      />
      {band && <path d={bandPath(track, band)} fill="none" stroke="#e2553d" strokeWidth={width * 0.22} opacity={0.9} />}
      {children}
    </svg>
  )
}
