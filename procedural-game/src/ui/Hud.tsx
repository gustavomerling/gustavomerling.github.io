import { lazy, Suspense } from 'react'
import { useGame } from '../game/store'
import { enterGameFullscreen, useBrowserShortcutGuard } from './browserGuard'
import { RunEndScreen } from './RunEndScreen'
import { ShopScreen } from './ShopScreen'
import { useShopKey } from './shopKeys'
import type { Level } from '../world/level'
import { PlayerHud } from './PlayerHud'

/** Só no dev: o build de produção nem inclui o painel. */
const Tuner = import.meta.env.DEV ? lazy(() => import('./Tuner')) : null

/** UI em DOM por cima do canvas. Só lê o store; o que roda por frame (minimapa) fica fora do React. */
export function Hud({ level }: { level: Level }) {
  const seed = useGame((s) => s.seed)
  const playing = useGame((s) => s.playing)
  const newSeed = useGame((s) => s.newSeed)
  const death = useGame((s) => s.death)
  const victory = useGame((s) => s.victory)
  const shopOpen = useGame((s) => s.shopOpen)
  useBrowserShortcutGuard(playing)
  useShopKey()
  if (death) return <RunEndScreen summary={death} death={death} />
  if (victory) return <RunEndScreen summary={victory} />
  if (shopOpen) return <ShopScreen />
  if (playing) return <PlayerHud level={level} />
  return (
    <>
      <div className="overlay">
        <h1>Procedural FPS</h1>
        <button id="start" type="button" onClick={enterGameFullscreen}>Clique para jogar</button>
        <button type="button" className="secondary" onClick={newSeed}>Novo seed</button>
        <p className="hint">WASD anda · Shift corre · Ctrl ou C agacha · Espaço pula (segure para ir mais alto) · Clique conjura (segure para repetir) · Botão direito levanta o escudo (segure) · E usa o altar da loja · Esc pausa</p>
        <p className="hint">seed {seed}</p>
        <a className="back-link" href="#/">← Início</a>
      </div>
      {Tuner && (
        <Suspense fallback={null}>
          <Tuner />
        </Suspense>
      )}
    </>
  )
}
