---
name: fechar
description: O usuário já testou e aprovou: atualiza a documentação, builda e commita os ajustes do notebook-game. Use só quando ele digitar /fechar. Não dá push.
---

# /fechar — documentar e commitar

Digitar `/fechar` é a aprovação. Não peça confirmação de novo.

Mensagem extra: $ARGUMENTS

1. **Documentar.** Atualize os docs tocados pela tarefa (`docs/ARCHITECTURE.md`, `WORLD.md`, `CONTROLS.md`, `WORKFLOW.md`) e o `CLAUDE.md` se mudou rota ou regra. Copie o `CLAUDE.md` para o `AGENTS.md` (os dois são idênticos).
2. **Build.** Em `notebook-game/`: `npm run build`. Se falhar, corrija antes.
3. **Conferir.** `git status` e `git diff` só de `notebook-game/`. Entram os arquivos da tarefa e a `dist/` recém-buildada. Nunca: `node_modules/`, `.shots/`, `.env`, credenciais.
4. **Commit** em português: `notebook-game: <o que mudou>` (até ~70 caracteres), corpo opcional de 1–3 linhas, e a linha `Co-Authored-By` indicada pelo sistema. `git add` com os caminhos listados (nunca `git add .`). Sem `--no-verify` nem `--amend`.
5. **Sem push.** Mostre o hash e a primeira linha, avise que não deu push e sugira 3 próximos passos curtos com base no `docs/design.html`.
