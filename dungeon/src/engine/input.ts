/**
 * Entrada de teclado/mouse.
 *
 * Modos de captura:
 * - 'locked': pointer lock (mouse escondido, olhar com movimento relativo — estilo FPS).
 * - 'free':   fallback quando o navegador recusa o pointer lock. Cursor visível,
 *             a mira segue o cursor e a câmera gira nas bordas (como o Daggerfall).
 * - 'none':   jogo não está recebendo controles.
 *
 * Modelo "por frame": o loop lê o estado e chama endFrame() no fim.
 */
export type Input = ReturnType<typeof createInput>
export type CaptureMode = 'none' | 'locked' | 'free'

export function createInput(target: HTMLElement) {
  const down = new Set<string>()
  const pressed = new Set<string>()
  const clicks = new Set<number>()
  /** Botões do mouse segurados agora / soltos neste frame (carregar arco, levantar escudo). */
  const buttons = new Set<number>()
  const releases = new Set<number>()
  let dx = 0
  let dy = 0
  let wheel = 0
  let mode: CaptureMode = 'none'
  /** Posição do cursor em coordenadas normalizadas (-1..1, y para cima). */
  const pointer = { x: 0, y: 0, inside: false }
  const listeners = new Set<(mode: CaptureMode) => void>()

  const setMode = (m: CaptureMode) => {
    if (m === mode) return
    mode = m
    down.clear()
    buttons.clear()
    target.style.cursor = m === 'free' ? 'crosshair' : ''
    listeners.forEach((l) => l(mode))
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.repeat) return
    if (mode === 'free' && e.code === 'Escape') setMode('none')
    pressed.add(e.code)
    down.add(e.code)
    if (mode !== 'none') e.preventDefault()
  }
  const onKeyUp = (e: KeyboardEvent) => down.delete(e.code)
  const onBlur = () => {
    down.clear()
    for (const b of buttons) releases.add(b)
    buttons.clear()
  }
  const updatePointer = (e: MouseEvent) => {
    const r = target.getBoundingClientRect()
    pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1
    pointer.y = -(((e.clientY - r.top) / r.height) * 2 - 1)
    pointer.inside = Math.abs(pointer.x) <= 1 && Math.abs(pointer.y) <= 1
  }
  const onMouseMove = (e: MouseEvent) => {
    if (mode === 'locked') {
      dx += e.movementX
      dy += e.movementY
    }
    updatePointer(e)
  }
  const onMouseLeave = () => {
    pointer.inside = false
  }
  const onMouseDown = (e: MouseEvent) => {
    if (mode !== 'locked') updatePointer(e)
    const inGame = mode === 'locked' || (mode === 'free' && target.contains(e.target as Node))
    if (inGame) {
      clicks.add(e.button)
      buttons.add(e.button)
    }
  }
  const onMouseUp = (e: MouseEvent) => {
    if (buttons.delete(e.button)) releases.add(e.button)
  }
  const onWheel = (e: WheelEvent) => {
    if (mode !== 'none') wheel += Math.sign(e.deltaY)
  }
  const onContextMenu = (e: Event) => e.preventDefault()
  const onLockChange = () => {
    if (document.pointerLockElement === target) setMode('locked')
    else if (mode === 'locked') setMode('none')
  }
  const onLockError = () => setMode('free')

  window.addEventListener('keydown', onKeyDown)
  window.addEventListener('keyup', onKeyUp)
  window.addEventListener('blur', onBlur)
  document.addEventListener('mousemove', onMouseMove)
  document.addEventListener('mousedown', onMouseDown)
  document.addEventListener('mouseup', onMouseUp)
  document.addEventListener('pointerlockchange', onLockChange)
  document.addEventListener('pointerlockerror', onLockError)
  target.addEventListener('mouseleave', onMouseLeave)
  target.addEventListener('wheel', onWheel, { passive: true })
  target.addEventListener('contextmenu', onContextMenu)

  return {
    get mode() {
      return mode
    },
    get captured() {
      return mode !== 'none'
    },
    pointer,
    /** Segurando a tecla — ou tocou e soltou dentro deste mesmo frame. */
    isDown: (code: string) => down.has(code) || pressed.has(code),
    wasPressed: (code: string) => pressed.has(code),
    clicked: (button: number) => clicks.has(button),
    /** Botão do mouse segurado (inclui o clique deste frame). */
    mouseDown: (button: number) => buttons.has(button) || clicks.has(button),
    /** Botão do mouse solto neste frame. */
    released: (button: number) => releases.has(button),
    get mouseDelta() {
      return { dx, dy }
    },
    get wheel() {
      return wheel
    },
    /** Tenta pointer lock; se o navegador recusar, cai no modo 'free'. */
    requestLock() {
      if (!target.requestPointerLock) return setMode('free')
      try {
        const r = target.requestPointerLock() as unknown as Promise<void> | undefined
        r?.catch?.(() => setMode('free'))
      } catch {
        setMode('free')
      }
    },
    exitLock() {
      if (document.pointerLockElement === target) document.exitPointerLock()
      setMode('none')
    },
    onLockChange(fn: (mode: CaptureMode) => void) {
      listeners.add(fn)
      return () => listeners.delete(fn)
    },
    /** Limpa eventos de "uma vez" (teclas pressionadas, cliques, mouse). */
    endFrame() {
      pressed.clear()
      clicks.clear()
      releases.clear()
      dx = dy = wheel = 0
    },
    dispose() {
      this.exitLock()
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('blur', onBlur)
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mousedown', onMouseDown)
      document.removeEventListener('mouseup', onMouseUp)
      document.removeEventListener('pointerlockchange', onLockChange)
      document.removeEventListener('pointerlockerror', onLockError)
      target.removeEventListener('mouseleave', onMouseLeave)
      target.removeEventListener('wheel', onWheel)
      target.removeEventListener('contextmenu', onContextMenu)
    },
  }
}
