import { useEffect, useRef } from 'react'

const W = 880
const H = 560
const A = 340
const Y_STRETCH = 1.55
/** Meia-largura (em t) do trecho que vira ponte no cruzamento de cima. */
const BRIDGE_SPAN = 0.42

/** Lemniscata de Bernoulli esticada na vertical: um "oito" deitado liso. */
function at(t: number) {
  const s = Math.sin(t)
  const c = Math.cos(t)
  const k = 1 / (1 + s * s)
  return { x: W / 2 + A * c * k, y: H / 2 + A * s * c * k * Y_STRETCH }
}

function pathFrom(t0: number, t1: number, steps: number, close = false) {
  let d = ''
  for (let i = 0; i <= steps; i++) {
    const p = at(t0 + ((t1 - t0) * i) / steps)
    d += `${i ? 'L' : 'M'}${p.x.toFixed(1)},${p.y.toFixed(1)}`
  }
  return close ? d + 'Z' : d
}

const FULL = pathFrom(0, Math.PI * 2, 240, true)
// O cruzamento fica em t = PI/2 e 3PI/2; a passagem em PI/2 é a ponte.
const BRIDGE = pathFrom(Math.PI / 2 - BRIDGE_SPAN, Math.PI / 2 + BRIDGE_SPAN, 40)

const CARS = [
  { color: '#e2553d', speed: 0.34, offset: 0 },
  { color: '#f2c94c', speed: 0.31, offset: 0.5 },
  { color: '#4fa3e0', speed: 0.29, offset: 1.1 },
  { color: '#62c370', speed: 0.27, offset: 1.7 },
]

function onBridge(t: number) {
  const m = ((t % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)
  return Math.abs(m - Math.PI / 2) < BRIDGE_SPAN
}

function Road({ d, bridge }: { d: string; bridge?: boolean }) {
  return (
    <g className={bridge ? 'menu-art__bridge' : undefined}>
      {bridge && <path d={d} className="menu-art__shadow" />}
      <path d={d} className="menu-art__curb" />
      <path d={d} className="menu-art__curb-alt" />
      <path d={d} className="menu-art__road" />
      <path d={d} className="menu-art__line" />
    </g>
  )
}

/** Fundo animado do menu: pista em oito com ponte e carrinhos. */
export function MenuArt() {
  const under = useRef<(SVGGElement | null)[]>([])
  const over = useRef<(SVGGElement | null)[]>([])

  useEffect(() => {
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const time = (now - start) / 1000
      CARS.forEach((car, i) => {
        const t = car.offset + time * car.speed
        const p = at(t)
        const q = at(t + 0.01)
        const angle = (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI
        const transform = `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${angle.toFixed(1)})`
        const top = onBridge(t)
        for (const [list, visible] of [
          [under.current, !top],
          [over.current, top],
        ] as const) {
          const el = list[i]
          if (!el) continue
          el.setAttribute('transform', transform)
          el.style.visibility = visible ? 'visible' : 'hidden'
        }
      })
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  const car = (color: string, i: number, refs: typeof under) => (
    <g key={i} ref={(el) => void (refs.current[i] = el)} style={{ visibility: 'hidden' }}>
      <rect x={-11} y={-6.5} width={22} height={13} rx={4} fill={color} />
      <rect x={-1} y={-5} width={7} height={10} rx={2} fill="#11151c" opacity={0.55} />
    </g>
  )

  return (
    <svg className="menu-art" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" aria-hidden>
      <defs>
        <radialGradient id="menu-art-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#e2553d" stopOpacity={0.16} />
          <stop offset="100%" stopColor="#e2553d" stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={W / 2} cy={H / 2} rx={W * 0.55} ry={H * 0.5} fill="url(#menu-art-glow)" />
      <Road d={FULL} />
      {CARS.map((c, i) => car(c.color, i, under))}
      <Road d={BRIDGE} bridge />
      {CARS.map((c, i) => car(c.color, i, over))}
    </svg>
  )
}
