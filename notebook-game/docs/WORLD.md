# Mundo e plantas

Plantas no sistema do documento de design: x para a direita, z para baixo (planta), 1 unidade = 1 m.
Cada `PlanDef` (`src/world/plans/`) tem `place` (origem, rotação, altura do piso), paredes, portas, móveis e luzes.

| Espaço | Origem (mundo) | Rotação | Piso (y) | Tamanho |
|---|---|---|---|---|
| Apartamento | (1,5; −5) | 0 | 9 (3º andar) | 6 × 5 |
| Corredor | (0; 0) | 0 | 9 | 12 × 2 |
| Recepção | (12; −0,5) | 90 | 0 (térreo) | 6 × 6 |

- `rot: 90`: o norte da planta (z negativo) aponta para o leste do mundo. Assim o elevador da recepção fica na mesma prumada do corredor.
- Cabine do elevador: mundo x 12–14, z 0–2, porta na face oeste (z 0,3–1,7). `FLOOR_Y = { lobby: 0, apt: 9 }`. As portas fecham sozinhas quando o jogador chega à segunda porta do corredor (`unit-2`, x ≤ 9).
- Portas seguem o desenho: `hinge`, `closed`, `open`. O vão na parede é aberto sozinho quando a porta está sobre a parede (`buildWalls`). Portas duplas encostadas viram um vão só.
- Janelas: `openings` com `bottom`, `top` e `glass: true`.
- A parede de cima do corredor entre x 1,5 e 7,5 pertence ao apartamento. O corredor tem um vão ali de x 1,41 a 7,59 (inclui as quinas, meia espessura de cada lado) para as paredes não se sobreporem (z-fighting). Paredes compartilhadas: só um espaço a desenha.
- Paredes têm 18 cm (`WALL_T`) e lajes de teto 40 cm (crescem para cima): grossas para a luz não atravessar. O `BUILDING_MASS` encosta na face de fora das paredes (± `WALL_T / 2`) e o topo das unidades vizinhas acompanha o teto do 3º (12,1). Por cima de tudo há o `ROOF` (x −0,69 a 14,78; z −5,78 a 2,78; y 12,08 a 12,5), uma laje só com beiral de 0,6 m que fecha o vão do elevador e as emendas das lajes.

## Mudanças em relação ao documento
- Unidades 2 e 3 foram para x 8–9 e 10–11, porque o apartamento (6 m) ocupa x 1,5–7,5 do lado de cima do corredor.
- Recepção girada 90° (ver acima).
- A caixa do primeiro dia fica em (2,5; 9; 0,55), em frente à porta.
- Cafeteira e notebooks saíram da planta do apartamento: são interativos e ficam em `world/routine`, com posições em `game/places.ts`.

## Pontos da rotina (`game/places.ts`)
| Ponto | Mundo |
|---|---|
| Notebook do trabalho / recebido | (7,1; 9,74; −2,15) / (7,1; 9,74; −1,25), tela para −x |
| Cafeteira | (4,05; 9; −4,55) |
| Cama (alvo do E) | centro (2,4; 9,28; −3,85), 1,4 × 1,9 |
| Mesa do iFood (recepção) | (9,5; 0,75; 4,1) |
| Acordar | (3,7; 9; −2,4), olhando 30° |
| Apartamento (`inApartment`) | x 1,5–7,5, z −5–0 |

## Lado de fora (`world/outside/layout.ts`)
- A porta de vidro da recepção (x = 6) dá para oeste: calçada (x 2–6), faixa de grama (x −3–2), rua (x −11 a −3, 12 cm abaixo, com meio-fio) e calçada de lá.
- Os andares 1 e 2 (y 2,8–8,8) e as unidades vizinhas do 3º são um volume só (`BUILDING_MASS`). Sob eles, de x 0 a 6, é pilotis com pilares. O `ROOF` cobre todo o topo (inclusive a caixa do elevador) e faz sombra sobre o prédio inteiro.
- Árvores, postes (acendem ao escurecer) e prédios ao longe (`CITY`) são listas de dados.
- Espelhos: fundo do elevador (parede leste) e sobre a pia do banheiro. Ambos só renderizam com o ambiente aberto: portas do elevador abertas ou porta do banheiro aberta.
- Pisos: madeira (apartamento), azulejo (banheiro, via `floorPatches`), cimento (corredor), porcelanato (recepção).
