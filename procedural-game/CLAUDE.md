# Procedural FPS

FPS 3D procedural no navegador. Vite + React 19 + TypeScript + React Three Fiber + drei + Rapier + zustand.
Publicado no GitHub Pages em `gustavomerling.github.io/procedural-game/dist/` (o `dist/` é commitado).

## Antes de começar

Leia `docs/status.md` (onde paramos e o próximo passo). Leia os outros docs só quando a tarefa pedir:

| Leia | Quando |
| --- | --- |
| `docs/roadmap.md` | escolher o que fazer, mudar de marco, discutir ordem do desenvolvimento |
| `docs/architecture.md` | criar arquivo/pasta, mexer em loop, estado, render ou geração |
| `docs/game-design.md` | decidir mecânica, inimigo, arma, nível, dificuldade |
| `docs/code-rules.md` | um limite do lint barrou o código, ou dúvida de estilo |
| `docs/deploy.md` | build, publicar, base path, GitHub Pages |

## Regras fixas

- Camadas: `engine` e `world` são TS puro (sem React nem three); `render` desenha; `ui` é DOM; `game` guarda estado e regras. Dependências só descem: `ui/render → game → world → engine`.
- Nada que muda por frame vai para state React ou zustand: use refs dentro de `useFrame`. Sem `new` no hot path.
- Toda aleatoriedade usa `createRng(seed)` de `src/engine/rng.ts`. Mesmo seed, mesmo nível.
- Limites (o `oxlint` barra): função ≤ 50 linhas, arquivo ≤ 250, ≤ 4 parâmetros, profundidade ≤ 3, complexidade ≤ 12. Passou do limite: divida, não desligue a regra.
- Geração procedural nova vem com teste em `*.test.ts` (determinismo + invariantes).
- Texto de UI e docs em português; código (nomes) em inglês.

## Comandos

- `npm run dev` → http://localhost:5173/procedural-game/dist/
- `npm run check` = lint + testes + build. Rode antes de dizer que terminou.
- Não leia `dist/`, `node_modules/` nem `package-lock.json` (bloqueados em `.claude/settings.json`).

## Skills do projeto

- Gameplay, game feel, física: `threejs-gameplay-systems`. Bug ou FPS baixo: `threejs-debug-profiler`.
- Referência de API: `threejs-react-three-fiber`, `threejs-performance`, `threejs-geometry`, `threejs-materials`, `threejs-lighting`, `threejs-shaders`.
- `/fechar` ao fim de cada tarefa (atualiza `docs/status.md`); `/pages-release` para publicar.
