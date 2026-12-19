# Controles e jogador

| Tecla | Ação |
|---|---|
| Clique | trava o mouse e começa (Esc pausa) |
| W A S D / setas | andar (1,7 m/s) |
| Shift | correr (3,4 m/s) |
| Mouse | olhar |
| E | portas, elevador, pegar/colocar itens, grudar o bilhete, abrir a caixa, café, sentar no notebook / levantar, comer, dormir; com bilhete ou celular abertos: guardar / pedir |
| C | abrir/fechar o celular (pedir iFood às 18h) |
| ' | abrir o console de comandos (Esc fecha, Enter executa) |
| Clique (sentado) | clicar com o cursor da tela do notebook: atalhos, botões, janelas (arrastar pela barra de título), campos de texto; hover e roda do mouse (rolagem) funcionam sob o cursor |

- Jogador: cápsula de 1,7 m (`PLAYER` em `game/constants.ts`), olhos a 1,6 m, `KinematicCharacterController` do Rapier com degrau automático e colagem no chão. Gravidade manual.
- Console: `noclip` alterna o modo sem gravidade e sem colisão; `noroutine` libera os notebooks fora da rotina (use a qualquer momento). No noclip, W/S voa na direção do olhar, A/D desloca para os lados, Space sobe, Ctrl desce e Shift acelera (`PLAYER.fly` / `PLAYER.flyRun`). Abrir o console libera o mouse; ao fechar, clique para travar e voltar ao jogo.
- Balanço leve da câmera ao andar e tremor no elevador (`player/Player.tsx`).
- Teclas lidas por `event.code`: funciona em qualquer layout de teclado.
- Sentado no notebook: câmera travada, o mouse move o cursor da tela (sistema operacional em 640 × 360), mira e dica do E somem. Com um campo de texto focado (senha, Terminal, Notas), as teclas vão para ele e o E vira texto; clique fora para levantar com E.
- Bilhete ou celular abertos travam o andar.
