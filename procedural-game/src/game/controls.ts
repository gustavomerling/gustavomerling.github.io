/** Mapa de teclas único do jogo. Componentes leem por nome, nunca por tecla. */
export const Controls = {
  forward: 'forward',
  back: 'back',
  left: 'left',
  right: 'right',
  jump: 'jump',
  sprint: 'sprint',
  crouch: 'crouch',
} as const

export type Control = keyof typeof Controls

export const keyMap: { name: Control; keys: string[] }[] = [
  { name: 'forward', keys: ['KeyW', 'ArrowUp'] },
  { name: 'back', keys: ['KeyS', 'ArrowDown'] },
  { name: 'left', keys: ['KeyA', 'ArrowLeft'] },
  { name: 'right', keys: ['KeyD', 'ArrowRight'] },
  { name: 'jump', keys: ['Space'] },
  { name: 'sprint', keys: ['ShiftLeft', 'ShiftRight'] },
  { name: 'crouch', keys: ['ControlLeft', 'KeyC'] },
]

/** Teclas que o Keyboard Lock captura em tela cheia: assim Ctrl+W agacha e anda em vez de fechar a aba. */
export const lockedKeys: string[] = keyMap.flatMap((k) => k.keys)
