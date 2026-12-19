---
name: feature
description: Começa algo novo no notebook-game (Caixa sem remetente). Use quando o usuário digitar /feature ou pedir uma funcionalidade nova. Não commita; termina pedindo o teste.
---

# /feature — algo novo

Pedido: $ARGUMENTS

1. **Entender.** Se houver uma leitura óbvia, siga e diga qual tomou. Só pergunte o que só o usuário sabe. Consulte `docs/design.html` se a feature vier do documento de design.
2. **Localizar** pelo `CLAUDE.md` → leia só o doc da área (`docs/ARCHITECTURE.md`, `WORLD.md`, `CONTROLS.md`).
3. **Implementar em componentes pequenos e reutilizáveis.** Nada de arquivo monolítico. `.tsx` só exporta componentes; dados e lógica em `.ts`. Estado novo vira fatia em `src/game/slices/`. Texto em português, ícones do `lucide-react`, sem emoji.
4. **Verificar:** `npx tsc -p tsconfig.json` precisa passar. Nunca derrube o `npm run dev` do usuário (5220). Prints só se o usuário pedir (`/print`).
5. **Parar.** Sem commit. Termine com: o que mudou (links), a leitura do pedido, o que testar em http://localhost:5220/ e "Quando aprovar, rode /fechar."
