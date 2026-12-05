/** Ferramentas 2D (plano XZ) para laços fechados. */
export interface P2 {
  x: number
  z: number
}

const wrap = (i: number, n: number) => ((i % n) + n) % n

/** Menor distância em amostras entre dois índices de um laço. */
export const loopGap = (i: number, j: number, n: number) => {
  const d = Math.abs(i - j) % n
  return Math.min(d, n - d)
}

function distToSegment(p: P2, a: P2, b: P2): number {
  const abx = b.x - a.x
  const abz = b.z - a.z
  const len = abx * abx + abz * abz
  const t = len === 0 ? 0 : Math.max(0, Math.min(1, ((p.x - a.x) * abx + (p.z - a.z) * abz) / len))
  return Math.hypot(p.x - (a.x + abx * t), p.z - (a.z + abz * t))
}

/** Ramer–Douglas–Peucker em polilinha aberta. */
function rdp(points: P2[], tol: number): P2[] {
  if (points.length <= 2) return points.slice()
  const first = points[0]
  const last = points[points.length - 1]
  let maxD = 0
  let index = 0
  for (let i = 1; i < points.length - 1; i++) {
    const d = distToSegment(points[i], first, last)
    if (d > maxD) {
      maxD = d
      index = i
    }
  }
  if (maxD <= tol) return [first, last]
  return rdp(points.slice(0, index + 1), tol).slice(0, -1).concat(rdp(points.slice(index), tol))
}

/** Simplifica o laço para no máximo `maxPoints` pontos de controle. */
export function simplifyLoop(points: P2[], maxPoints: number): P2[] {
  if (points.length <= maxPoints) return points.map((p) => ({ ...p }))
  const c = centroid(points)
  let anchor = 0
  let maxR = -1
  points.forEach((p, i) => {
    const r = (p.x - c.x) ** 2 + (p.z - c.z) ** 2
    if (r > maxR) {
      maxR = r
      anchor = i
    }
  })
  const rotated = points.slice(anchor).concat(points.slice(0, anchor))
  rotated.push(rotated[0])
  let low = 0
  let high = Math.max(1, 2 * Math.sqrt(maxR))
  let result = rdp(rotated, high)
  for (let i = 0; i < 30; i++) {
    const mid = (low + high) / 2
    const candidate = rdp(rotated, mid)
    if (candidate.length - 1 <= maxPoints) {
      result = candidate
      high = mid
    } else low = mid
  }
  return result.slice(0, -1)
}

export function centroid(points: P2[]): P2 {
  let x = 0
  let z = 0
  for (const p of points) {
    x += p.x
    z += p.z
  }
  return { x: x / points.length, z: z / points.length }
}

export function loopLength(points: P2[]): number {
  let total = 0
  for (let i = 0; i < points.length; i++) {
    const b = points[(i + 1) % points.length]
    total += Math.hypot(b.x - points[i].x, b.z - points[i].z)
  }
  return total
}

/** Reamostra o laço com `samples` pontos equidistantes. */
export function resampleLoop(points: P2[], samples: number): P2[] {
  const n = points.length
  const acc = [0]
  for (let i = 1; i <= n; i++) {
    const a = points[i - 1]
    const b = points[i % n]
    acc.push(acc[i - 1] + Math.hypot(b.x - a.x, b.z - a.z))
  }
  const total = acc[n]
  const out: P2[] = []
  let seg = 0
  for (let i = 0; i < samples; i++) {
    const target = (i / samples) * total
    while (seg < n - 1 && acc[seg + 1] < target) seg++
    const len = acc[seg + 1] - acc[seg]
    const t = len > 0 ? (target - acc[seg]) / len : 0
    const a = points[seg]
    const b = points[(seg + 1) % n]
    out.push({ x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t })
  }
  return out
}

/** Interseção dos segmentos AB e CD; devolve o ponto ou null. */
export function intersect(a: P2, b: P2, c: P2, d: P2): P2 | null {
  const rx = b.x - a.x
  const rz = b.z - a.z
  const sx = d.x - c.x
  const sz = d.z - c.z
  const den = rx * sz - rz * sx
  if (Math.abs(den) < 1e-9) return null
  const qx = c.x - a.x
  const qz = c.z - a.z
  const t = (qx * sz - qz * sx) / den
  const u = (qx * rz - qz * rx) / den
  if (t < 0 || t > 1 || u < 0 || u > 1) return null
  return { x: a.x + rx * t, z: a.z + rz * t }
}

export interface RawCrossing {
  i: number
  j: number
  point: P2
}

/** Todos os cruzamentos entre segmentos não vizinhos (um por par de fitas). */
export function findCrossings(points: P2[]): RawCrossing[] {
  const n = points.length
  const found: RawCrossing[] = []
  for (let i = 0; i < n; i++) {
    const a = points[i]
    const b = points[(i + 1) % n]
    for (let j = i + 3; j < n; j++) {
      if (loopGap(i, j, n) <= 2) continue
      const hit = intersect(a, b, points[j], points[(j + 1) % n])
      if (!hit) continue
      if (found.some((f) => Math.hypot(f.point.x - hit.x, f.point.z - hit.z) < 3)) continue
      found.push({ i, j, point: hit })
    }
  }
  return found
}

/**
 * Corta laços pequenos demais para virar ponte (a rampa de subida e descida
 * não cabe): o trecho curto entre os dois lados do cruzamento é removido.
 */
export function removeSmallLoops(points: P2[], minArc: number, spacing: number): P2[] {
  let current = points
  for (let guard = 0; guard < 20; guard++) {
    const n = current.length
    const small = findCrossings(current).find((c) => loopGap(c.i, c.j, n) * spacing < minArc)
    if (!small) return current
    const inner = small.j - small.i
    // Mantém o lado mais longo do laço.
    current =
      inner <= n - inner
        ? [...current.slice(0, small.i + 1), small.point, ...current.slice(small.j + 1)]
        : [small.point, ...current.slice(small.i + 1, small.j + 1)]
  }
  return current
}

/** Arredonda curvas com raio menor que `minRadius`. */
export function relaxTightTurns(points: P2[], minRadius: number, iterations = 120): void {
  const n = points.length
  for (let it = 0; it < iterations; it++) {
    let changed = false
    for (let i = 0; i < n; i++) {
      const p = points[wrap(i - 1, n)]
      const c = points[i]
      const q = points[wrap(i + 1, n)]
      const r = turnRadius(p, c, q)
      if (r >= minRadius) continue
      const w = Math.min(0.5, (1 - r / minRadius) * 0.5)
      c.x += ((p.x + q.x) / 2 - c.x) * w
      c.z += ((p.z + q.z) / 2 - c.z) * w
      changed = true
    }
    if (!changed) return
  }
}

/** Raio de curvatura estimado no vértice c. */
export function turnRadius(p: P2, c: P2, q: P2): number {
  const ax = c.x - p.x
  const az = c.z - p.z
  const bx = q.x - c.x
  const bz = q.z - c.z
  const la = Math.hypot(ax, az)
  const lb = Math.hypot(bx, bz)
  if (la === 0 || lb === 0) return Infinity
  const cos = Math.max(-1, Math.min(1, (ax * bx + az * bz) / (la * lb)))
  const turn = Math.acos(cos)
  return turn < 1e-5 ? Infinity : (la + lb) / 2 / turn
}

/**
 * Afasta trechos que correm lado a lado (sem se cruzar) e ficariam com o
 * asfalto sobreposto. Pares perto de um cruzamento são ignorados: viram ponte.
 */
export function separateStrands(points: P2[], minSep: number, minArcGap: number, iterations = 30): void {
  const n = points.length
  for (let it = 0; it < iterations; it++) {
    const crossings = findCrossings(points)
    const exempt = (a: number, b: number) =>
      crossings.some(
        (c) =>
          (loopGap(a, c.i, n) < minArcGap / 2 && loopGap(b, c.j, n) < minArcGap / 2) ||
          (loopGap(a, c.j, n) < minArcGap / 2 && loopGap(b, c.i, n) < minArcGap / 2),
      )
    let moved = false
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        if (loopGap(i, j, n) < minArcGap) continue
        const a = points[i]
        const b = points[j]
        const dx = b.x - a.x
        const dz = b.z - a.z
        const d = Math.hypot(dx, dz)
        if (d >= minSep || d < 1e-6 || exempt(i, j)) continue
        const push = ((minSep - d) / d) * 0.25
        a.x -= dx * push
        a.z -= dz * push
        b.x += dx * push
        b.z += dz * push
        moved = true
      }
    }
    if (!moved) return
  }
}
