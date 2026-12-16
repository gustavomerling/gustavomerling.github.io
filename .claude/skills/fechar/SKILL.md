---
name: fechar
description: Encerra o passo de desenvolvimento atual do Hydro Shift (pasta game/) depois que o usuário validou o resultado de um /feature. Use sempre que o usuário digitar /fechar — é o sinal de que ele já revisou/testou o passo e quer fechá-lo para começar uma nova feature: atualiza game/ROADMAP.md, game/CHANGELOG.md (e DESIGN.md se decisões mudaram) e faz o commit git apenas dos arquivos do passo, sem push. Não é uma nova rodada de validação.
---

# /fechar — encerrar o passo validado pelo usuário

Objetivo: transformar o trabalho de um `/feature` (que o usuário já revisou e validou) num passo **fechado, documentado e commitado** no repositório, deixando o próximo `/feature` pronto para começar. Pequeno, limpo e rastreável: um passo = um commit.

`/fechar` é o sinal de "já validei, pode fechar e partir para a próxima feature". Não é um pedido para validar de novo: **não reexecutar build, lint, testes nem refazer screenshots** por padrão.

## Fluxo

1. **Ver o que será fechado**:
   - `git status --short`, `git diff --stat` e `git diff` (incluir arquivos não rastreados relevantes).
   - Identificar qual item do `game/ROADMAP.md` corresponde ao passo implementado.
   - Se não houver mudanças pendentes (ou só mudanças não relacionadas a um passo), avisar e sugerir `/feature`; não criar commit vazio.
   - Se houver mudanças não relacionadas ao passo misturadas no diff, **não incluí-las no commit**; mencionar no resumo e perguntar se quiser fechá-las separadamente.
2. **Conferir coerência (sem revalidar)**:
   - Confirmar que o diff pendente corresponde ao item do roadmap e que os arquivos do passo estão completos (sem placeholders, temporários ou screenshots no stage).
   - **Não** rodar `build`, `lint`, testes nem novas capturas headless: o `/feature` já rodou as checagens e o usuário validou o resultado. Se o usuário relatar alguma falha ou houver erro evidente introduzido pelo passo no diff, avisar antes de commitar em vez de refazer a validação por conta própria.
3. **Atualizar os docs de estado**:
   - `game/ROADMAP.md`: marcar `- [x]` no item concluído. Se o `/feature` criou sub-passos, manter os restantes desmarcados. Adicionar novos itens descobertos durante o trabalho, sem marcar.
   - `game/CHANGELOG.md`: adicionar um bullet curto em `## Unreleased` com o código do item e a descrição do que mudou (em inglês, imperativo/descritivo, no estilo das entradas existentes).
   - `game/DESIGN.md`: atualizar **somente** se o passo mudou decisões de design/arquitetura ou adicionou convenções novas; mencionar no resumo.
4. **Commitar o passo** (git):
   - Stage **apenas** os arquivos do passo + docs atualizados (listar caminhos explicitamente; nunca `git add -A` no repositório inteiro; nunca incluir `node_modules`/`dist`/`screenshots/`/arquivos temporários).
   - Mensagem no estilo Conventional Commits com escopo `game`, em inglês, curta e no imperativo:
     - `feat(game): ...` para funcionalidade nova do jogo,
     - `fix(game): ...` para correção,
     - `chore(game): ...` para scaffolding/ferramentas,
     - `docs(game): ...` para docs/skills.
     - Exemplo: `feat(game): add instanced debug water renderer`
   - Não fazer `push`, `amend`, `rebase` ou tag sem o usuário pedir.
5. **Reportar** em português (PT-BR), de forma curta:
   - hash + mensagem do commit,
   - itens de docs atualizados,
   - próximo item do roadmap sugerido para o próximo `/feature`,
   - pendências/riscos ou mudanças que ficaram fora do commit.

## Regras

- **`/fechar` não é etapa de QA**: o usuário valida (testando, olhando screenshots, etc.); o agente fecha (docs + commit). A verificação durante o desenvolvimento — incluindo screenshots headless obrigatórios (DESIGN.md §8) — é responsabilidade do `/feature`.
- Nunca commitar com erro conhecido de build/lint introduzido pelo passo (relatado pelo usuário ou evidente no diff); nesse caso, avisar e tratar antes de fechar.
- Nunca incluir no commit arquivos fora do escopo do passo.
- Nunca fazer push ou reescrever histórico sem pedido explícito.
- Texto do jogo e mensagens de commit em inglês; conversa com o usuário em PT-BR.

## Ambiente (Windows, este repo)

- Node padrão: **v24.15.0** (via nvm). Chamar `npm.cmd` (`npm.ps1` é bloqueado pela ExecutionPolicy).
- Trabalhar sempre dentro de `game/` para scripts npm; screenshots ficam em `game/screenshots/` (gitignored) e não entram no commit.
- Skill complementar: `/feature` (inicia o próximo passo).
