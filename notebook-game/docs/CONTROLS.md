# Controles e jogador

| Tecla | Ação |
|---|---|
| Clique | trava o mouse e começa (Esc pausa) |
| W A S D / setas | andar (1,7 m/s) |
| Shift | correr (3,4 m/s) |
| Mouse | olhar |
| E | abrir/fechar porta, chamar elevador, apertar botão da cabine, pegar/colocar a caixa |

- Jogador: cápsula de 1,7 m (`PLAYER` em `game/constants.ts`), olhos a 1,6 m, `KinematicCharacterController` do Rapier com degrau automático e colagem no chão. Gravidade manual.
- Balanço leve da câmera ao andar e tremor no elevador (`player/Player.tsx`).
- Teclas lidas por `event.code`: funciona em qualquer layout de teclado.
