---
name: fix
description: Ajusta ou corrige algo no notebook-game. Use quando o usuário digitar /fix ou relatar um problema/ajuste. Menor mudança possível; não commita.
---

# /fix — ajuste

Ajuste pedido: $ARGUMENTS

1. **Entender o sintoma**: o que acontece, o que deveria acontecer, onde (quarto, corredor, recepção, elevador).
2. **Achar a causa**, não só o sintoma, lendo só o doc da área (`CLAUDE.md` roteia). Para reproduzir, `npm run shot -- --steps "...,state"` mostra posição, dica do E, elevador e portas (ver `docs/WORKFLOW.md`).
3. **Corrigir com o mínimo**, mantendo os componentes pequenos. Não aproveite para refatorar; cite outras coisas no fim.
4. **Verificar:** `npx tsc -p tsconfig.json`. Nunca derrube o `npm run dev` do usuário.
5. **Parar.** Sem commit. Termine com a causa em uma frase, o que mudou (links), como confirmar e "Quando aprovar, rode /fechar."
