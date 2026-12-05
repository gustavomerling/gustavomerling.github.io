# Status

_Atualizado pelo `/fechar`. Curto: é lido no início de toda sessão._

**Marco atual:** M5: vertical slice (M4 ✅ em 2026-12-05). Antes de começar o M5, jogar runs completas e ajustar números.

## Feito
- M0–M4: fundação, controlador e feel, core loop, masmorra procedural, andares, pickups, curva de dificuldade, chefe Arquimago e run completa de 5 andares.
- Loja de upgrades (fecha o M4): sala de loja do andar 2 em diante (`world/shop.ts`), altar com E (`render/ShopMesh.tsx`, `ui/shopKeys.ts`), tela da loja (`ui/ShopScreen.tsx`), 7 upgrades como dados em `UPGRADES` (`game/upgrades.ts`) aplicados sobre `FIREBALL`/`SHIELD` via `liveFireball`/`liveShield`. Testado no navegador: ok.
- `?ouro=N` na URL começa a run com ouro (com `?andar=2`, testa a loja).

## Próximo passo
1. Jogar runs completas e ajustar `CURVE`, `BOSS` e os preços de `UPGRADES` (ouro ganho × gasto por andar).
2. Planejar o M5 (`docs/roadmap.md`): texturas procedurais, som sintetizado, VFX e HUD do slice.

## Pendências conhecidas
- Upgrades e `LOOT`/`CURVE` não estão no painel; preços sem ajuste de jogo ainda.
- Loja sem upgrades de "quantidade" e ricochete (precisam de código no disparo); escudo refletor/blink ficam para o M6.
- Orbe de vida verde pareceu estranho: trocar cor/forma (o flash de cura também é verde).
- Pickup puxado pelo ímã vai em linha reta e pode atravessar a beirada do mezanino.
- Lâmpadas sem sombra: a luz de uma sala vaza um pouco pela parede para o corredor vizinho.
- Chefe é parado e a sala dele é a de saída; rever se ficar repetitivo (teleporte entre ataques?).
- `?seed=` na URL é a do primeiro andar; a URL não muda ao descer.
- Gerar um nível leva ~15 ms; testes de nível usam 16–40 seeds por isso. Um teste de `enemies.test.ts` falhou uma vez por lentidão e passou ao rodar de novo.
- Restart e fechar a loja buscam o canvas por `main canvas` (`resumeGame`). Trocar por ref se surgir outro canvas.
- Escudo a 2,4 m: projétil disparado mais perto nasce atrás dele. Bola de fogo sai do centro do olho (rever no M5).
- Passo de física variável; projéteis usam subpassos. Chunk do jogo com 3,2 MB (Rapier); dividir no M7.
