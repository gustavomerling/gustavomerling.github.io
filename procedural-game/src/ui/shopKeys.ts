import { useEffect } from 'react'
import { useGame } from '../game/store'
import { resumeGame } from './browserGuard'

/** Perto do altar: abre a loja e solta o mouse (o jogo pausa pelo `shopOpen`). */
function openShop() {
  const game = useGame.getState()
  if (!game.nearShop || !document.pointerLockElement) return
  game.setShopOpen(true)
  document.exitPointerLock()
}

/** Fecha e volta ao jogo no mesmo gesto. `relock = false` (Esc): o navegador não trava o mouse nessa tecla. */
export function closeShop(relock: boolean) {
  useGame.getState().setShopOpen(false)
  if (relock) resumeGame()
}

/** E abre a loja perto do altar; com ela aberta, E fecha e volta ao jogo, Esc fecha para o menu de pausa. */
export function useShopKey() {
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.repeat) return
      const open = useGame.getState().shopOpen
      if (e.code === 'KeyE') {
        if (open) closeShop(true)
        else openShop()
      } else if (e.code === 'Escape' && open) closeShop(false)
    }
    window.addEventListener('keydown', down)
    return () => window.removeEventListener('keydown', down)
  }, [])
}
