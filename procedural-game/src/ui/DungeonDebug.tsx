import { useEffect, useMemo, useRef, useState } from 'react'
import { hashSeed } from '../engine/rng'
import { replaceUrlParam, urlParam } from '../game/url'
import { MAP_CELLS } from '../world/dungeon'
import { generateLevel, type Level } from '../world/level'
import { COVER_COLOR, drawDungeon, ROOM_COLORS } from './dungeonDraw'

/** Espaço lateral reservado ao painel de informações (px). */
const PANEL_WIDTH = 260
const MARGIN = 24

function seedFromUrl(): string {
  return urlParam('seed') ?? '1'
}

/** Mantém `?seed=` na URL para recarregar ou compartilhar o mesmo layout. */
function writeSeedToUrl(seed: string): void {
  replaceUrlParam('seed', seed)
}

function stepSeed(seed: string, delta: number): string {
  const n = Number.parseInt(seed, 10)
  return String((Number.isNaN(n) ? 0 : n) + delta)
}

function fitCell(): number {
  const room = Math.min(window.innerWidth - PANEL_WIDTH, window.innerHeight) - MARGIN * 2
  return Math.max(4, Math.floor(room / MAP_CELLS))
}

function useKeys(setSeed: (fn: (s: string) => string) => void, toggle: (key: 'grid' | 'labels') => void): void {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return
      if (e.key === 'ArrowRight') setSeed((s) => stepSeed(s, 1))
      else if (e.key === 'ArrowLeft') setSeed((s) => stepSeed(s, -1))
      else if (e.key === 'r' || e.key === 'R') setSeed(() => String(Math.floor(Math.random() * 1e6)))
      else if (e.key === 'g' || e.key === 'G') toggle('grid')
      else if (e.key === 'l' || e.key === 'L') toggle('labels')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setSeed, toggle])
}

function useCellSize(): number {
  const [cell, setCell] = useState(fitCell)
  useEffect(() => {
    const onResize = () => setCell(fitCell())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return cell
}

function tryGenerate(seed: string): Level | Error {
  try {
    return generateLevel(hashSeed(seed))
  } catch (err) {
    return err instanceof Error ? err : new Error(String(err))
  }
}

function Stats({ level }: { level: Level }) {
  const { dungeon } = level
  const lengths = dungeon.corridors.map((c) => c.cells.length)
  const loops = dungeon.edges.length - (dungeon.rooms.length - 1)
  return (
    <dl className="debug-stats">
      <dt>Salas</dt><dd>{dungeon.rooms.length}</dd>
      <dt>Corredores</dt><dd>{dungeon.corridors.length}</dd>
      <dt>Loops</dt><dd>{loops}</dd>
      <dt>Maior corredor</dt><dd>{Math.max(...lengths)} células</dd>
      <dt>Células de corredor</dt><dd>{lengths.reduce((a, b) => a + b, 0)}</dd>
      <dt>Coberturas</dt><dd>{level.cover.flat().length}</dd>
      <dt>Blocos 3D</dt><dd>{level.blocks.length}</dd>
    </dl>
  )
}

function Legend() {
  return (
    <ul className="debug-legend">
      <li><i style={{ background: ROOM_COLORS.spawn }} />Spawn (S)</li>
      <li><i style={{ background: ROOM_COLORS.combat }} />Combate (nº da sala)</li>
      <li><i style={{ background: ROOM_COLORS.exit }} />Saída (E)</li>
      <li><i style={{ background: '#8a8f99' }} />Corredor</li>
      <li><i style={{ background: '#ff6b5a' }} />Porta</li>
      <li><i style={{ background: COVER_COLOR }} />Cobertura (3,6 m)</li>
    </ul>
  )
}

/** Visualizador 2D do gerador de masmorra: rota `#/masmorra` (opcional `?seed=`). */
export function DungeonDebug() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [seed, setSeed] = useState(seedFromUrl)
  const [view, setView] = useState({ grid: true, labels: true })
  const cell = useCellSize()
  const result = useMemo(() => tryGenerate(seed), [seed])
  const toggle = useMemo(() => (key: 'grid' | 'labels') => setView((v) => ({ ...v, [key]: !v[key] })), [])
  useKeys(setSeed, toggle)

  useEffect(() => writeSeedToUrl(seed), [seed])
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || result instanceof Error) return
    const dpr = window.devicePixelRatio || 1
    canvas.width = MAP_CELLS * cell * dpr
    canvas.height = MAP_CELLS * cell * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    drawDungeon(ctx, result, { cell, showGrid: view.grid, showLabels: view.labels })
  }, [result, cell, view])

  const size = MAP_CELLS * cell
  return (
    <main className="debug-dungeon">
      <canvas ref={canvasRef} style={{ width: size, height: size }} />
      <aside>
        <a className="back-link" href="#/">← Início</a>
        <h1>Masmorra · debug</h1>
        <label>
          Seed <input value={seed} onChange={(e) => setSeed(e.target.value)} spellCheck={false} />
        </label>
        {result instanceof Error ? <p className="debug-error">{result.message}</p> : <Stats level={result} />}
        <Legend />
        <p className="hint">← → seed anterior/próxima · R aleatória · G grade · L rótulos</p>
        <p className="hint">Mesmo texto de seed que o jogo usa em <code>?seed=</code>. 1 célula = 2 m.</p>
      </aside>
    </main>
  )
}
