import { useSyncExternalStore } from 'react'
import type { GameSystems } from './GameSystems'

/** Barra fina com rótulo (vida, vigor, fôlego). */
function Bar({ value, max, color, label }: { value: number; max: number; color: string; label: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10, letterSpacing: 1 }}>
      <span style={{ width: 34, opacity: 0.8 }}>{label}</span>
      <div style={{ width: 150, height: 9, background: 'rgba(0,0,0,0.65)', border: '1px solid #6a5238' }}>
        <div style={{ width: `${Math.max(0, Math.min(1, value / max)) * 100}%`, height: '100%', background: color }} />
      </div>
    </div>
  )
}

/**
 * HUD dos sistemas de jogo: vida, vigor e fôlego (canto inferior esquerdo),
 * vermelho do golpe, tela preta da morte e indicador de mudo.
 */
export default function GameHud({ game, showBars }: { game: GameSystems; showBars: boolean }) {
  useSyncExternalStore(
    (fn) => game.subscribe(fn),
    () => game.version,
  )
  const h = game.hud
  return (
    <>
      {h.hurt > 0.01 && (
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', boxShadow: `inset 0 0 120px rgba(160,0,0,${h.hurt * 0.85})` }} />
      )}
      {h.fade > 0.01 && (
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: `rgba(0,0,0,${h.fade})`, display: 'grid', placeItems: 'center' }}>
          {h.dead && <div style={{ fontSize: 28, letterSpacing: 4, color: '#a02018', opacity: h.fade }}>VOCÊ MORREU</div>}
        </div>
      )}
      {showBars && (
        <div style={{ position: 'absolute', left: 12, bottom: 14, display: 'grid', gap: 3, pointerEvents: 'none', background: 'rgba(0,0,0,0.4)', padding: 6 }}>
          <Bar label="VIDA" value={h.health} max={h.maxHealth} color="#a8241c" />
          <Bar label="VIGOR" value={h.stamina} max={h.maxStamina} color="#3f8a2e" />
          {h.breath < 0.999 && <Bar label="AR" value={h.breath} max={1} color="#4a8ec8" />}
        </div>
      )}
      {h.muted && <div style={{ position: 'absolute', right: 12, bottom: 14, fontSize: 11, background: 'rgba(0,0,0,0.6)', padding: '3px 8px', pointerEvents: 'none' }}>SEM SOM (O)</div>}
    </>
  )
}
