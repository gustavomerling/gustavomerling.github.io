---
name: fix
description: Corrige um bug no new-game (gerador de mundo isométrico). Use quando o usuário relatar um erro, comportamento errado ou regressão. Reproduz antes, faz a menor correção, não commita; termina aguardando o teste do usuário.
---

# /fix — corrigir um bug

Bug relatado pelo usuário: $ARGUMENTS

## Passos

1. **Entender o sintoma.** Anote: o que acontece, o que deveria acontecer, e a semente (seed) se for um problema de mapa. Se faltar uma informação essencial e não houver leitura razoável, pergunte; caso contrário, siga e diga a suposição na mensagem final.

2. **Reproduzir antes de mexer.**
   - Mapa: gere com a semente informada (`generateWorld(seed)` em `src/game/world.ts`) e confira o problema com um script rápido ou com o script de checagem de `docs/WORLD.md`.
   - Visual/3D: confira em `scene3d.ts`; se possível, veja no navegador com `npm run dev`.
   - Se não reproduzir, diga o que tentou e pare antes de "corrigir" no escuro.

3. **Achar a causa**, não só o sintoma. Use as helpers de `docs/WORLD.md` para localizar a função responsável. Não reler `world.ts` inteiro.

4. **Corrigir com o mínimo.** Não mude limiares de relevo (`reliefSteps`) sem necessidade: o `CLAUDE.md` pede cuidado com eles. Se a correção mudar o mapa para outras sementes, diga isso explicitamente.

5. **Verificar:**
   - Reproduza de novo com a mesma semente e confirme que sumiu.
   - Se tocou no mapa, rode o script de checagem do rio (`docs/WORLD.md`).
   - `npm run build` deve passar.

6. **Parar e pedir o teste.** Não faça commit. Termine com:
   - a causa encontrada, em uma frase;
   - o que mudou (arquivos e função, com link);
   - como reproduzir e como confirmar a correção (semente, ação);
   - a instrução: "Quando aprovar, rode /fechar."

## Regras
- Nunca commite nesta etapa.
- Não aproveite para fazer melhorias fora do bug; se notar outra coisa, cite no final como sugestão.
