# new-game — gerador de mundo isométrico

Protótipo em React + Vite + TypeScript. Hoje é só o gerador de mapa (sem jogador, sem loop de jogo).

## Mapa mental (leia isto antes de abrir arquivos)
- `src/game/world.ts` — gera o mapa: `generateWorld(seed)` → `World` (matriz `columns`, índice `y*100+x`).
- `src/game/scene3d.ts` — renderização 3D com Three.js: `mountWorld(container, world)` (câmera ortográfica 2:1, luz do noroeste com sombras reais, terreno e árvores em InstancedMesh).
- `src/game/noise.ts`, `src/game/rng.ts` — ruído fBm e RNG determinístico (seed texto → número).
- `src/App.tsx` — HUD (semente, botões), pan/zoom por câmera. Não tem lógica de mundo.
- Detalhes de regras e constantes: `docs/WORLD.md`. Leia só o que a tarefa precisar.

## Regras de projeto
- Alturas: terreno = `LAND_H` (2) + relevo em degraus (`reliefSteps`, até +3, vindo da elevação), água = `WATER_H` (1). O relevo foi pedido; ajustar os limiares em `world.ts` com cuidado.
- Rio: sempre cruza o mapa de borda a borda (`carveRiver`). Verificar com o script de checagem em `docs/WORLD.md`.
- Pedras são blocos de chão (`ground: 'rock'`), não sprites.
- Árvores são `deco: 'tree'` e só nascem em grama.
- Sombras: reais, via shadow map. Luz em `scene3d.ts` (vem do noroeste, cai para +x).

## Comandos
- `npm run build` (tsc -b + vite build). Não precisa rodar sempre: o usuário testa no navegador e reporta erros.
- `npm run dev` para ver no navegador (http://localhost:5173/, com HMR).

## Economia de leitura
- Não reler `world.ts` inteiro: as funções são curtas e estão listadas em `docs/WORLD.md`.
- Para mudanças de mapa, mexer só em `generateWorld` e nas helpers; para visual, só em `scene3d.ts`.
