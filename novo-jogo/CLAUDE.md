# CLAUDE.md — novo-jogo

Instruções do projeto para o Claude. Leia antes de qualquer tarefa neste diretório.

## O jogo

Puzzle em primeira pessoa, ficção científica, estilo Portal. Mecânica central: água e fluidos, com uma ferramenta na mão que suga e joga água. A narradora é uma IA com texto para voz.

Fonte da verdade:

- `docs/GDD.md`: design do jogo (o que o jogo é, mecânicas, escopo do MVP).
- `docs/ROADMAP.md`: etapas do MVP, em ordem. Cada etapa é validada pelo Gustavo antes da próxima.
- `docs/DECISOES.md`: registro de decisões, com data e motivo.

## Stack

- Vite + React + Three.js (react-three-fiber, se usado) + Rapier (física).
- Texto do jogo (UI, mensagens, legendas da narradora): português ou inglês, conforme o `GDD.md` for definindo. Identificadores e commits em inglês.
- Conversa com o Gustavo em PT-BR.

## Como trabalhamos

- **Uma etapa por vez.** Não antecipar etapas futuras do roadmap.
- O Gustavo valida cada etapa. Não commitar nem fechar uma etapa sem a validação dele (use `/fechar` para isso).
- **Servidor Vite do Gustavo:** após a etapa 1, o servidor fica aberto em `http://localhost:5173` (porta padrão). Para verificar mudanças, usar esse servidor; não subir outro em paralelo se ele já estiver rodando.
- Quando uma decisão nova for tomada durante o trabalho, registrar em `docs/DECISOES.md`.
- Quando uma pergunta em aberto for respondida, atualizar a seção 11 do `docs/GDD.md`.

## Regras

- Não fazer `git commit`, `git push`, `git reset` ou descartar mudanças fora de `/fechar`.
- Não apagar nem sobrescrever trabalho do Gustavo.
- Não adicionar dependências sem necessidade real; se adicionar, avisar no resumo.
- Cache do Vite configurado para hot reload, sem exigir reiniciar o servidor.

## Skills do projeto

- `/feature`: implementa o próximo passo do `docs/ROADMAP.md` e para, sem commitar.
- `/fechar`: depois que o Gustavo validou, atualiza ROADMAP/CHANGELOG e faz o commit do passo.
