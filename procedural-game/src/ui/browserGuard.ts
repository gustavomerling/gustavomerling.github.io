import { useEffect } from 'react'
import { lockedKeys } from '../game/controls'

/**
 * Ctrl+W, Ctrl+T e Ctrl+N são do navegador: `preventDefault` não segura. A única saída é a
 * Keyboard Lock API (Chrome e Edge), que só vale em tela cheia. Nos outros navegadores sobra
 * o aviso de "sair da página?" do `beforeunload`.
 */
type KeyboardLock = { lock: (codes?: string[]) => Promise<void> }

function keyboardLock(): KeyboardLock | undefined {
  return (navigator as Navigator & { keyboard?: KeyboardLock }).keyboard
}

/** Chamar no clique de jogar (precisa do gesto do usuário). Falhar aqui não impede o jogo. */
export function enterGameFullscreen() {
  if (document.fullscreenElement || !document.fullscreenEnabled) return
  document.documentElement
    .requestFullscreen({ navigationUI: 'hide' })
    .then(() => keyboardLock()?.lock(lockedKeys))
    .catch(() => {})
}

/**
 * Volta ao jogo no mesmo gesto (clique ou tecla): tela cheia e mouse travado no canvas.
 * O navegador pode recusar (pede um intervalo depois do Esc): aí o menu de pausa aparece e o jogador clica.
 */
export function resumeGame() {
  enterGameFullscreen()
  const canvas = document.querySelector<HTMLCanvasElement>('main canvas')
  void Promise.resolve(canvas?.requestPointerLock()).catch(() => {})
}

function blockCtrlShortcuts(event: KeyboardEvent) {
  if (event.ctrlKey || event.metaKey) event.preventDefault()
}

function confirmLeave(event: BeforeUnloadEvent) {
  event.preventDefault()
}

/**
 * Enquanto joga: segura os atalhos com Ctrl que dá (Ctrl+S, Ctrl+D, Ctrl+F...) e pede
 * confirmação antes de fechar ou recarregar a aba.
 */
export function useBrowserShortcutGuard(playing: boolean) {
  useEffect(() => {
    if (!playing) return
    window.addEventListener('keydown', blockCtrlShortcuts)
    window.addEventListener('beforeunload', confirmLeave)
    return () => {
      window.removeEventListener('keydown', blockCtrlShortcuts)
      window.removeEventListener('beforeunload', confirmLeave)
    }
  }, [playing])
}
