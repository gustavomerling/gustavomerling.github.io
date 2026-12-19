# Mundo e plantas

Plantas no sistema do documento de design: x para a direita, z para baixo (planta), 1 unidade = 1 m.
Cada `PlanDef` (`src/world/plans/`) tem `place` (origem, rotação, altura do piso), paredes, portas, móveis e luzes.

| Espaço | Origem (mundo) | Rotação | Piso (y) | Tamanho |
|---|---|---|---|---|
| Apartamento | (1,5; −5) | 0 | 9 (3º andar) | 6 × 5 |
| Corredor | (0; 0) | 0 | 9 | 12 × 2 |
| Recepção | (12; −0,5) | 90 | 0 (térreo) | 6 × 6 |

- `rot: 90`: o norte da planta (z negativo) aponta para o leste do mundo. Assim o elevador da recepção fica na mesma prumada do corredor.
- Cabine do elevador: mundo x 12–14, z 0–2, porta na face oeste (z 0,3–1,7). `FLOOR_Y = { lobby: 0, apt: 9 }`.
- Portas seguem o desenho: `hinge`, `closed`, `open`. O vão na parede é aberto sozinho quando a porta está sobre a parede (`buildWalls`). Portas duplas encostadas viram um vão só.
- Janelas: `openings` com `bottom`, `top` e `glass: true`.
- A parede de cima do corredor entre x 1,5 e 7,5 pertence ao apartamento. O corredor tem um vão ali de x 1,44 a 7,56 (inclui as quinas, meia espessura de cada lado) para as paredes não se sobreporem (z-fighting). Paredes compartilhadas: só um espaço a desenha.

## Mudanças em relação ao documento
- Unidades 2 e 3 foram para x 8–9 e 10–11, porque o apartamento (6 m) ocupa x 1,5–7,5 do lado de cima do corredor.
- Recepção girada 90° (ver acima).
- A caixa do primeiro dia fica em (2,5; 9; 0,55), em frente à porta.
