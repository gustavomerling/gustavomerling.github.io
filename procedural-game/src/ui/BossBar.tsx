import { useEffect, useRef } from 'react'
import type { EnemyState } from '../game/enemy'
import { combat } from '../game/runtime'
import type { Level } from '../world/level'

/** O chefe do nível no combate, ou null. Confere o nível: na troca de andar o combate reinicia depois do HUD. */
function findBoss(level: Level): EnemyState | null {
  if (combat.stage !== level) return null
  for (const e of combat.enemies) if (e.kind === 'boss') return e
  return null
}

/**
 * Barra de vida do chefe no topo da tela, só com a sala dele acordada e ele vivo.
 * A vida muda a cada golpe, então não passa pelo React: um `requestAnimationFrame` escreve no DOM direto.
 */
export function BossBar({ level }: { level: Level }) {
  const root = useRef<HTMLDivElement>(null)
  const fill = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!level.final) return
    let id = 0
    const tick = () => {
      const boss = findBoss(level)
      const show = boss !== null && boss.awake && boss.alive
      if (root.current) root.current.hidden = !show
      if (show && fill.current) {
        fill.current.style.width = `${(boss.hp / boss.maxHp) * 100}%`
        fill.current.classList.toggle('enraged', boss.enraged)
      }
      id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [level])
  if (!level.final) return null
  return (
    <div ref={root} className="boss-bar" hidden>
      <span>Arquimago</span>
      <div className="boss-track">
        <div ref={fill} className="boss-fill" />
      </div>
    </div>
  )
}
