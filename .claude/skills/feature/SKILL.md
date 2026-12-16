---
name: feature
description: Inicia o próximo passo pequeno de desenvolvimento do jogo Hydro Shift (pasta game/). Use sempre que o usuário digitar /feature ou pedir para avançar uma pequena feature/passo incremental do jogo — escolhe o próximo item não marcado de game/ROADMAP.md (ou o passo indicado), planeja em poucas linhas, implementa só esse passo, valida build/lint e, quando o passo muda algo visível, tira screenshots headless para conferir como o jogo está ficando; sem commitar. O usuário valida o resultado; quando ele avisar que validou (/fechar), o fechamento (docs + commit) é feito pelo /fechar.
---

# /feature — um passo pequeno do Hydro Shift

Objetivo: entregar **exatamente um passo pequeno, verificável e fechável** do jogo em `game/`. O usuário quer avançar em passos curtos e validar ele mesmo o resultado antes de fechar (commit) — por isso você implementa e para, sem commitar e sem atualizar os arquivos de estado.

## Fluxo

1. **Ler o contexto do projeto** (sempre, antes de codar):
   - `game/DESIGN.md` — decisões de design/arquitetura (fonte da verdade do escopo).
   - `game/ROADMAP.md` — lista de passos pequenos; o primeiro item `- [ ]` desmarcado é o próximo passo padrão.
   - `game/README.md` e a estrutura real de `game/src/` (o que já existe).
2. **Escolher o passo**:
   - Com argumento (`/feature M3.2` ou `/feature descreve algo`): usar o item correspondente do roadmap, ou o pedido do usuário se for um passo pequeno coerente com o DESIGN.
   - Sem argumento: pegar o primeiro item `- [ ]` do ROADMAP.
   - Se o item escolhido for grande demais para um passo só (vários sistemas, mais de ~5–8 arquivos ou mais de ~1–2h de trabalho), **quebrá-lo em sub-passos menores** no ROADMAP (ex.: `M2.2a`, `M2.2b`) e executar apenas o primeiro; não fazer o resto.
3. **Planejar em 4–6 linhas** (antes de editar arquivos): objetivo do passo, critérios de aceite verificáveis (o que deve funcionar na tela/build), arquivos que serão criados/tocados e riscos. Se o passo tiver ambiguidade que mude o escopo ou o design, fazer **uma** pergunta objetiva ao usuário antes de implementar; caso contrário, seguir.
4. **Implementar só esse passo**:
   - Seguir a estrutura e as convenções de `game/DESIGN.md` (identificadores, comentários e UI do jogo em inglês; tunables em `constants.ts`/`params.ts`; dados de alta frequência fora do estado React; geometria da câmara como fonte única).
   - TypeScript estrito (`tsconfig.app.json` tem `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax` — usar `import type` quando for só tipo).
   - Não antecipar passos futuros do roadmap; não adicionar dependências sem real necessidade (se adicionar, avisar no resumo).
   - Não refatorar áreas não relacionadas ao passo.
   - Não commitar e não editar `ROADMAP.md` (marcar `[x]`), `CHANGELOG.md` ou `DESIGN.md` — isso é responsabilidade do `/fechar`.
5. **Validar o mínimo** (em `game/`, com Node 24 — ver seção Ambiente):
   - `npm.cmd run build` (inclui `tsc -b`) e `npm.cmd run lint`.
   - Corrigir o que o próprio passo introduziu. Se houver erro pré-existente fora do escopo, apenas reportar.
   - **Verificação visual obrigatória** (ver `game/DESIGN.md` §8): se o passo muda qualquer coisa visível (cena, câmera, HUD, luzes, materiais, água, overlays), **tirar screenshots headless** do jogo rodando — build/lint não mostram como o jogo está ficando.
     - Subir `npm.cmd run dev` em background e capturar com Chromium headless (Playwright). Se o script `npm.cmd run shot` já existir (M1.0), usá-lo; senão usar `npx playwright screenshot` ou um script descartável.
     - Em WebGL headless, flags podem ser necessárias (`--use-angle=swiftshader`, `--enable-unsafe-swiftshader` ou flags de GPU) e é preciso esperar o canvas renderizar. Se o PNG sair preto/branco ou com página de erro, a captura falhou: ajustar flags/tempo e repetir.
     - Viewport desktop (ex.: `1280x720`), salvar em `game/screenshots/<id-do-passo>-<nome>.png` (pasta ignorada pelo git — não commitar).
     - **Abrir e inspecionar o PNG de verdade** (ler a imagem), comparar com os critérios de aceite e a direção visual, e corrigir problemas visíveis antes de encerrar o passo.
     - Para estados que dependem de interação (pointer lock, HUD, disparo, tanque enchendo, overlays), dirigir a página (eventos de teclado/mouse ou hooks de debug) para o print mostrar o estado real, não só o frame inicial.
6. **Parar e reportar** em português (PT-BR), de forma curta:
   - o que mudou (arquivos principais),
   - critérios de aceite e como testar manualmente (comandos, teclas, URL),
   - confirmação de que build/lint passaram,
   - para passos visuais: o(s) caminho(s) do(s) screenshot(s) headless inspecionado(s) e o que foi observado neles,
   - lembrete: "quando você validar, digite `/fechar` para eu atualizar ROADMAP/CHANGELOG, commitar e liberar o próximo passo".

## Regras

- Um `/feature` = um passo pequeno. Se durante a implementação o trabalho crescer além do previsto, **pare**, deixe o que já está consistente e proponha dividir o restante em novos itens do roadmap.
- Nunca fazer `git commit`, `git push`, `git reset` ou descartar mudanças do usuário.
- Não apagar nem sobrescrever trabalho não relacionado que já esteja no diretório.
- Texto do jogo (UI, signage, mensagens) sempre em inglês.

## Ambiente (Windows, este repo)

- O `node` padrão da máquina é **v24.15.0** (via nvm). Em comandos de shell, chamar `npm.cmd` (`npm.ps1` é bloqueado pela ExecutionPolicy). Se o nvm estiver em outra versão, rodar `nvm use 24.15.0` antes:

```powershell
nvm use 24.15.0   # só se o node ativo não for v24.15.0
npm.cmd run build
npm.cmd run lint
npm.cmd run dev
npm.cmd run shot -- http://localhost:5173 screenshots/M1.1-floor.png   # quando o script M1.0 existir
```

- Trabalhar sempre dentro de `game/` para scripts npm; arquivos do projeto ficam em `game/src/`; screenshots de verificação ficam em `game/screenshots/` (gitignored).
- Skills complementar: `/fechar` (encerra o passo depois que o usuário validou o resultado).
