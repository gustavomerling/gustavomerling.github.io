---
name: fechar
description: Encerra o passo atual do novo-jogo (pasta novo-jogo/) depois que o Gustavo validou o resultado de um /feature. Use sempre que o usuário digitar /fechar — atualiza novo-jogo/docs/ROADMAP.md, novo-jogo/CHANGELOG.md (e GDD.md/DECISOES.md se mudaram) e faz o commit git apenas dos arquivos do passo, sem push. Não é uma nova rodada de validação.
---

# /fechar — encerrar o passo validado

Objetivo: transformar o trabalho de um `/feature`, já validado pelo Gustavo, num passo **fechado, documentado e commitado**. Um passo = um commit.

`/fechar` não é uma nova validação: não rodar build, lint nem screenshots por padrão.

## Fluxo

1. **Ver o que será fechado**:
   - `git status --short` e `git diff --stat` (e `git diff`, incluindo arquivos novos relevantes).
   - Identificar o item de `novo-jogo/docs/ROADMAP.md` correspondente ao passo.
   - Se não houver mudanças do passo, avisar e sugerir `/feature`; não criar commit vazio.
   - Mudanças não relacionadas ao passo ficam **fora do commit**; mencionar no resumo.
2. **Conferir coerência** (sem revalidar): o diff corresponde ao item do roadmap, sem placeholders, temporários ou `screenshots/`. Se o Gustavo relatou falha ou o diff mostra erro evidente, avisar antes de commitar.
3. **Atualizar os docs de estado**:
   - `novo-jogo/docs/ROADMAP.md`: marcar a etapa concluída como feita (trocar `Pendente` por `Feito` na tabela). Novos itens descobertos ficam sem marcar.
   - `novo-jogo/CHANGELOG.md`: bullet curto em `## Unreleased` com o número da etapa e o que mudou (em inglês, no estilo descritivo). Criar o arquivo se não existir.
   - `novo-jogo/docs/GDD.md` e `novo-jogo/docs/DECISOES.md`: atualizar só se o passo mudou design, arquitetura ou decisões; mencionar no resumo.
4. **Commitar** (git):
   - Stage **apenas** os arquivos do passo e os docs atualizados, listados explicitamente. Nunca `git add -A`. Nunca incluir `node_modules`, `dist`, `screenshots/`.
   - Mensagem Conventional Commits com escopo `game`, em inglês, curta, no imperativo: `feat(game): ...`, `fix(game): ...`, `chore(game): ...` ou `docs(game): ...`.
   - Sem `push`, `amend`, `rebase` ou tag sem pedido explícito.
   - Incluir a linha de atribuição exigida pelo ambiente no fim da mensagem, se houver.
5. **Reportar** em PT-BR, curto:
   - hash e mensagem do commit,
   - docs atualizados,
   - próxima etapa do roadmap para o próximo `/feature`,
   - o que ficou fora do commit.

## Regras

- Nunca commitar com erro conhecido de build/lint introduzido pelo passo.
- Nunca incluir no commit arquivos fora do escopo.
- Nunca fazer push ou reescrever histórico sem pedido.
- Conversa em PT-BR; texto do jogo e mensagens de commit em inglês.
