# new-game — Clareira (vila isométrica em blocos)

Jogo em React + Vite + TypeScript + Three.js. O jogador solta humanos que vivem sozinhos (coletam, pescam, cozinham,
fazem ferramentas, constroem e mobiliam a casa, dormem à noite) e dá ordens (cortar, minerar, caminho/ponte, tocha).
Objetivos na tela; todos feitos = vitória. React é só a interface (menus, painéis); o jogo é Three.js puro.

## Mapa mental (leia isto antes de abrir arquivos)
- `src/game/world.ts` — gera o mapa: `generateWorld(seed)` → `World` (matriz `columns`, índice `y*100+x`).
- `src/game/house.ts` — planta procedural da casa (reta/L/T, quarto, porta, janelas, lugar dos móveis).
- `src/game/config.ts` — constantes (custos, tempos, dia/noite, cores) e tipos públicos (`Snapshot`, `WorldScene`).
- `src/game/ctx.ts` — contexto compartilhado (cena, mapa, célula→mundo, relógio, avisos).
- `src/game/scene3d.ts` — `mountWorld`: liga render + simulação + entrada e roda o loop. Sem lógica própria.
- `src/game/sim/` — simulação, sem Three.js de render:
  - `state.ts` (ocupação das células, marcações, reservas, contadores), `pathfind.ts` (BFS com buffers reaproveitados),
  - `actions.ts` (tarefas: coletar, cortar, minerar, pescar, assar, comer, dormir, fogueira, ferramentas, caminho/ponte, tocha, lazer),
  - `building.ts` (casa e móveis), `brain.ts` (prioridades: o que fazer agora), `simulation.ts` (laço, necessidades, objetivos).
  - A simulação muda o visual só pela interface `View` (`sim/types.ts`).
- `src/game/render/` — visual: `camera`, `terrain`, `water` (reflexo + peixes), `trees`, `items`, `buildings`
  (paredes, janelas, porta, telhado, móveis, pontes), `fires` (fogueiras, tochas, luzes), `marks`, `sky` (dia/noite), `occlusion` (transparência).
- `src/game/humanModel.ts` — boneco, itens na mão e poses; `src/game/fade.ts` — material com transparência pontilhada.
- `src/game/input.ts` — mouse, ferramentas, teclado, câmera.
- `src/App.tsx` + `src/ui/` — telas e painéis (menu, pausa, barra superior, ferramentas, humano, objetivos, avisos).
- Detalhes: `docs/WORLD.md`. Leia só o que a tarefa precisar.

## Regras de projeto
- Alturas: terreno = `LAND_H` + relevo em degraus (`reliefSteps`, até +3), água = `WATER_H`. Casa nivela o chão; mineração baixa a pedra 1 bloco por golpe até `LAND_H` (vira terra).
- Rio: sempre cruza o mapa de borda a borda (`carveRiver`). Verificar com o script de checagem em `docs/WORLD.md`. Pontes (ferramenta Caminho sobre a água) atravessam.
- Pedras são blocos de chão (`ground: 'rock'`), não sprites. Árvores são `deco: 'tree'` e só nascem em grama.
- Sombras: reais, via shadow map, atualizadas a cada 2 quadros só no passe principal. O sol vem do noroeste e gira ±0,5 rad durante o dia (`render/sky.ts`).
- Luzes de fogo: pool fixo de `PointLight` (não mudar a quantidade em jogo: recompila shaders).

## Comandos
- `npm run build` (tsc -b + vite build). Não precisa rodar sempre: o usuário testa no navegador e reporta erros.
- `npm run dev` para ver no navegador (http://localhost:5173/, com HMR).
- Teste da simulação sem tela: bundlar com esbuild um script que chama `createSimulation` com um `View` vazio (ver `docs/WORLD.md`).

## Economia de leitura
- Não reler `world.ts` inteiro: as funções são curtas e estão listadas em `docs/WORLD.md`.
- Mapa: `generateWorld` e helpers. Comportamento dos humanos: `sim/`. Visual: `render/`. Interface: `src/ui/`.
