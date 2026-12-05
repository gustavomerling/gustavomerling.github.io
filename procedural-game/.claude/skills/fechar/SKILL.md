---
name: fechar
description: Fecha uma tarefa do Procedural FPS: roda o check, atualiza docs/status.md e os docs afetados, e entrega a frase para abrir a próxima sessão. Use ao terminar uma tarefa ou marco, antes de trocar de assunto, ou quando o usuário digitar /fechar. (Não se chama /checkpoint porque esse nome é um atalho nativo do /rewind.)
---

# Fechar tarefa

Objetivo: a próxima sessão começa lendo só `CLAUDE.md` + `docs/status.md`, sem precisar do histórico desta conversa.

0. **Teste do usuário antes de fechar.** Mudança que se vê ou se joga: depois do check, peça ao usuário para testar no navegador (diga o que olhar e como chegar lá, ex.: `?seed=`) e corrija na mesma sessão o que ele reportar. Só siga para os passos abaixo e sugira o `/clear` quando ele disser que está ok. Mudança sem efeito visível (docs, refator coberto por teste) pode fechar direto.
1. Rode `npm run check`. Se falhar, conserte ou registre a falha em "Pendências"; nunca marque como feito o que não passou.
2. Reescreva `docs/status.md` (máximo ~30 linhas):
   - **Marco atual** (de `docs/roadmap.md`).
   - **Feito**: uma linha por entrega desta sessão, com o arquivo principal.
   - **Próximo passo**: 1–3 itens concretos, o primeiro já acionável.
   - **Pendências conhecidas**: bugs, dívidas, decisões em aberto.
   Remova itens velhos que já não ajudam; isto não é changelog (o git é).
3. Se a tarefa mudou estrutura, regra ou decisão de design, atualize só o doc correspondente (`architecture`, `code-rules`, `game-design`, `roadmap`). Marco concluído → ✅ no roadmap.
4. Se surgiu um doc novo, adicione uma linha na tabela de roteamento do `CLAUDE.md`. Mantenha o `CLAUDE.md` abaixo de ~60 linhas.
5. Responda neste formato, curto:

   **Sessão encerrada.** <o que mudou, 1 linha> · Check: <passou / falhou em X>

   **Para continuar:** digite `/clear` (limpa a conversa; o que importa já está nos docs) e comece a próxima sessão com:

   > <frase pronta para colar: o próximo passo nº 1 do `status.md` como pedido direto, em uma linha. Ex.: "Vamos fazer o controlador FPS com Rapier: gravidade, pulo, colisão e aceleração.">

   Depois, numa linha à parte, pergunte se o usuário quer commit.

Não faça commit sem o usuário pedir.
