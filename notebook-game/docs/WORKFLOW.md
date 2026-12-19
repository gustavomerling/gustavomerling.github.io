# Fluxo de trabalho

## Servidor
- `npm run dev` → http://localhost:5220/ (porta fixa, HMR). É o servidor do usuário: nunca derrubar.
- Servidor do Claude para testes: `npx vite --port 5221 --strictPort --bypass-lock`. Antes de subir, ver se já está no ar (`netstat -ano | grep :5221`). Deixar rodando.
- HMR: `.tsx` exporta só componentes; o resto em `.ts`. Mudar uma planta recarrega só o mundo.
- Prévia do sistema operacional dos notebooks: http://localhost:5220/os (e `/os?perfil=case` para o herdado), sem carregar o 3D.
- Visualizador de assets: http://localhost:5220/3d mostra um móvel ou item por vez, com órbita do mouse.

## Build
- `npm run build` (tsc -b + vite build). Base `/notebook-game/dist/` no build (GitHub Pages); a `dist/` vai no commit.

## Prints (`/print`)
`npm run shot -- [opções]` abre o Edge sem janela (Playwright) no localhost e salva em `.shots/` (fora do git).
- `--url` (padrão http://localhost:5220/, o do usuário; use 5221 se o dele não estiver no ar)
- `--spawn room|corridor|lobby|all`, `--pos x,y,z`, `--yaw graus`, `--pitch graus`, `--out arquivo.png`, `--wait ms`
- `--steps "press:KeyE,wait:1500,hold:KeyW:1200,look:-90:0,shot:nome,state"`
  - `state` imprime posição do jogador, dica do E, elevador, caixa e portas.
- Erros do console da página aparecem no fim.
- Headless roda com poucos quadros por segundo: andar com `hold` percorre menos do que no navegador. Use `--pos` para chegar perto.
- Exemplo: `npm run shot -- --pos 11.3,9,1 --yaw -145 --pitch -20 --steps "press:KeyE,wait:1500,state"` (chama o elevador).
