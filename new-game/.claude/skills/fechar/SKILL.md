---
name: fechar
description: Fecha uma feature ou fix do new-game depois que o usuário aprovou o teste: roda o build, confere o diff e faz o commit. Use só quando o usuário disser que aprovou (ex.: /fechar). Não dá push.
---

# /fechar — fechar a tarefa e commitar

Digitar `/fechar` é a aprovação do usuário. Não peça confirmação extra nem pergunte de novo antes de commitar: rode o build e siga os passos. Ajustes pendentes na mesma conversa entram no commit junto. Se a mensagem do usuário for pedido de ajuste (sem `/fechar`), não commite.

Mensagem extra do usuário (opcional): $ARGUMENTS

## Passos

1. **Build limpo.** Dentro de `new-game/`, rode `npm run build`. Se falhar, pare e corrija antes de commitar.

2. **Conferir o que vai entrar.** Rode `git status` e `git diff` restrito a `new-game/`. Só entram arquivos desta tarefa. Não adicione:
   - `node_modules/` (está no `new-game/.gitignore`). A `dist/` entra sempre, recém-buildada: é o que o GitHub Pages serve (base `/new-game/dist/`);
   - arquivos de outras tarefas que não sejam desta conversa;
   - `.env`, credenciais ou arquivos de configuração local.
   Se houver algo estranho no diff, pergunte antes.

3. **Mensagem de commit.** Em português, no estilo curto:
   - Primeira linha: `new-game: <o que mudou>` (até ~70 caracteres).
   - Corpo opcional: 1 a 3 linhas com o porquê, se não for óbvio.
   - Termine com a linha:
     `Co-Authored-By: Claude Haiku 5.5 <noreply@anthropic.com>`

4. **Commitar.** `git add new-game/<arquivos da tarefa>` (liste os arquivos, não use `git add .`), depois `git commit`. Use o usuário git já configurado; não altere config.

5. **Não dê push.** Ao final, mostre o hash e a primeira linha do commit e avise que o push não foi feito. Se o usuário quiser, ele pede.

6. **Sugerir 3 próximas features.** Na mensagem final, sempre liste 3 sugestões curtas do que fazer em seguida no `new-game`, cada uma com uma linha de justificativa. Base: o que ficou pendente nesta conversa, lacunas no mapa (`docs/WORLD.md`) e as regras do `CLAUDE.md`. Não implemente nada; só sugira.

## Regras
- Nunca use `--no-verify` nem `--amend` sem pedido explícito.
- Se o hook de commit falhar, investigue e corrija; não contorne.
- Não crie branch sem pedido: o trabalho vai para a branch atual (`master`). Se estiver em `master` e o usuário quiser isolamento, pergunte antes.
