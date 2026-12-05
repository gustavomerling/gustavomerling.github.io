import { useEffect, useRef } from 'react'
import { combat, encounters, exploration } from '../game/runtime'
import type { Level } from '../world/level'
import { drawMinimapBase, drawMinimapFrame, MINIMAP_SIZE, type MinimapFrame } from './minimapDraw'

/** Canvas com a resolução da tela (nítido em monitor de alta densidade), desenhado em pixels CSS. */
function prepare(canvas: HTMLCanvasElement): CanvasRenderingContext2D | null {
  const dpr = window.devicePixelRatio || 1
  canvas.width = MINIMAP_SIZE * dpr
  canvas.height = MINIMAP_SIZE * dpr
  const ctx = canvas.getContext('2d')
  ctx?.setTransform(dpr, 0, 0, dpr, 0, 0)
  return ctx
}

/** Inimigos vivos na sala trancada, ou -1 sem sala trancada. */
function lockedLeft(): number {
  const r = encounters.rooms[encounters.active]
  return r ? r.left : -1
}

/**
 * Minimapa no canto: só salas e corredores já pisados (névoa de guerra), início e saída marcados quando vistos, a sala trancada em vermelho
 * e o jogador como seta. Lê `game/runtime` num loop de `requestAnimationFrame`, fora do React.
 */
export function Minimap({ level }: { level: Level }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const status = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = canvas.current
    const ctx = el && prepare(el)
    const base = document.createElement('canvas')
    const baseCtx = prepare(base)
    if (!ctx || !baseCtx) return
    const frame: MinimapFrame = { level, encounters, x: 0, z: 0, dirX: 0, dirZ: -1 }
    let shown = -2
    let baseVersion = -1
    let id = 0
    const tick = () => {
      id = requestAnimationFrame(tick)
      // Andar novo: o HUD recebe o nível antes de o combate (no canvas) reiniciar encontros e névoa. Espera.
      if (encounters.level !== level || exploration.level !== level) return
      frame.x = combat.player.x
      frame.z = combat.player.z
      frame.dirX = combat.input.dir.x
      frame.dirZ = combat.input.dir.z
      if (exploration.version !== baseVersion) {
        baseVersion = exploration.version
        drawMinimapBase(baseCtx, level, exploration)
      }
      drawMinimapFrame(ctx, base, frame)
      // Texto só muda quando a contagem muda: nada de string nova por frame.
      const left = lockedLeft()
      if (left !== shown && status.current) {
        shown = left
        status.current.textContent = left < 0 ? '' : `Portas trancadas · inimigos: ${left}`
      }
    }
    tick()
    return () => cancelAnimationFrame(id)
  }, [level])

  return (
    <div className="minimap">
      <canvas ref={canvas} style={{ width: MINIMAP_SIZE, height: MINIMAP_SIZE }} aria-label="Minimapa" />
      <div className="minimap-legend">
        <span className="dot spawn" /> início <span className="dot exit" /> saída
      </div>
      <div ref={status} className="minimap-status" role="status" />
    </div>
  )
}
