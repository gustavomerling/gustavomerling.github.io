---
name: feature
description: Implementa uma nova funcionalidade no new-game (gerador de mundo isométrico). Use quando o usuário pedir uma feature nova ou uma mudança de comportamento/visual. Não faz commit; termina aguardando o teste do usuário.
---

# /feature — implementar uma funcionalidade

Pedido do usuário: $ARGUMENTS

## Passos

1. **Entender o pedido.** Se o pedido tiver uma leitura óbvia, siga em frente e diga na mensagem final qual leitura você tomou. Só pergunte se a tarefa depender de algo que só o usuário sabe.

2. **Localizar o que mudar** com o mapa mental do `CLAUDE.md`:
   - Mapa (geração, alturas, rio, árvores, pedras): `src/game/world.ts`, helpers e `docs/WORLD.md` (leia só a seção necessária).
   - Visual 3D (luz, sombras, câmera, InstancedMesh): `src/game/scene3d.ts`.
   - HUD, semente, botões, pan/zoom: `src/App.tsx`.
   - Não reler `world.ts` inteiro.

3. **Respeitar as regras de projeto** do `CLAUDE.md`: alturas (`LAND_H`, `WATER_H`, relevo até +3), rio de borda a borda (`carveRiver`, verificar com o script de `docs/WORLD.md`), pedras como `ground: 'rock'`, árvores só em grama, sombras reais e luz vinda do noroeste.

4. **Implementar** a menor mudança que atende o pedido. Não refatore o que não foi pedido.

5. **Verificar:**
   - `npm run build` (dentro de `new-game/`). Precisa passar.
   - Se mexeu no mapa, rode o script de checagem do rio descrito em `docs/WORLD.md`.
   - Visual: confira com `npm run dev` se der, ou diga que não foi visto no navegador.

6. **Parar e pedir o teste.** Não faça commit. Termine com:
   - o que mudou (arquivos e função, com link);
   - a leitura do pedido que você tomou;
   - o que o usuário deve testar e onde (http://localhost:5173/);
   - a instrução: "Quando aprovar, rode /fechar."

## Regras
- Nunca commite nesta etapa.
- Se o build falhar, corrija antes de pedir teste. Se não conseguir, diga qual erro ficou.
