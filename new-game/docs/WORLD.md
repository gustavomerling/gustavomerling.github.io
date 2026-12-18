# Gerador de mundo — referência rápida

## Constantes (`world.ts`)
- `WORLD_SIZE = 100`
- `LAND_H = 1`, `WATER_H = 0.9` (água 10% abaixo da margem)
- `ROCK_ELEV = 0.64` — elevação acima disso vira pedra (`ground: 'rock'`)
- `RELIEF_BASE = 0.45`, `RELIEF_MAX = 3` — relevo: `h = LAND_H + reliefSteps(elev)`, degrau de 0.1 de elevação acima da base, até +3 blocos (altura máxima 5). Água não ganha relevo.

## Pipeline de `generateWorld(seed)`
1. `elev` (fBm escala 26) e `moist` (fBm escala 20) para cada célula.
2. `carveRiver(elev, rng, size)`: escolhe uma borda de partida e a oposta; caminha 8-vizinhos com custo `elev*0.3 + dist*0.02 + ruído` até a borda de chegada. Até 40 tentativas.
3. `addLagoon`: um disco irregular (raio 2.5 a 4) em um ponto do rio longe das bordas, que alarga o rio. Só adiciona água, então o rio continua de borda a borda.
4. Largura do rio: vizinhos do caminho viram água com 50% de chance. Passo diagonal no caminho marca também a célula de canto, e `dropDiagonalOnly` tira água que só encosta na diagonal: toda água tem vizinho lateral.
5. Colunas: água → `WATER_H`; senão `LAND_H + reliefSteps(elev)` com `ground` = pedra (elev alto), terra (umidade < 0.36) ou grama.
6. Areia: terreno encostado em água vira `sand` e fica com no máximo `LAND_H` (margem baixa). Também vira areia o terreno a 2 de distância da água quando há muita água na vizinhança (≥ 9 de 25 células, curvas e alargamentos) e o ruído passa de 0.5 (borda irregular).
7. Itens soltos (`Column.item`, semente própria): galho 3% e pedrinha 2% das células de grama, terra ou areia sem árvore. Pedrinhas são itens, não o chão `rock`.
8. Árvores: só em grama com umidade > 0.52, 5,06% de chance (`TREE_CHANCE`, −50% do valor anterior de 10,1%, que já era −43,75% do antigo 18%), sem árvore vizinha. Altura total da árvore entre 3 e 4 vezes o humano (~5,5 a 7,1 blocos; escala 2,55 a 3,10 em `makeTree`). Cada árvore (`makeTree`) tem tronco (`TREE_TRUNK_H`), 3 a 5 galhos saindo do tronco, cada um com folhagem na ponta, e copa no topo. Sem pinheiros.

## Renderização (`scene3d.ts`)
- Three.js, câmera ortográfica com elevação atan(0.5) e azimute 45°.
- Terreno: `InstancedMesh` de caixas, altura = `h`, cor por tipo. Célula de água fica sem caixa de terreno.
- Água: uma placa transparente 99,6×99,6×`WATER_H` cobrindo o mapa (`opacity` 0.4). O terreno opaco atravessa a placa, então ela só aparece onde há rio. Reflexo: câmera espelho em y = 2·`WATER_H`, renderizada com plano de corte acima da água, amostrada num plano de água mascarado pelas células de água. Água, plano e peixes ficam na camada 1, fora do reflexo.
- Peixes: `FISH_CHANCE` (12%) das células de água ganham `fish` (direção), com semente própria, então não mexem nas árvores. Nadam dentro da célula (vai e volta ±0.25, a 0.5 de altura, dentro da água) com cabeça ondulando; animados por `requestAnimationFrame` em `render()`.
- Árvores procedurais: tronco e galhos são cilindros instanciados (um InstancedMesh só), folhagem são icosaedros instanciados. Cada árvore tem escala, tom e galhos sorteados na semente.
- Luz direcional do noroeste com shadow map 4096; sombras caem para +x.
- Itens: galhos (cilindro deitado) e pedrinhas (dodecaedro), um InstancedMesh por tipo; coletado = escala zero.
- Coleta: o humano pousa, depois anda (BFS 4-vizinhos, sem água nem árvore, 2,5 células/s) até o item livre mais próximo que ele ainda precisa (`needs`: o que falta para a fogueira e a vara, nada além disso), guarda e repete. Bolsa: até 10 galhos e 10 pedras por humano. O HUD mostra o total carregado.
- Sem nada para fazer (`planIdle`): pesca até fisgar um peixe (`Human.caught`, para ao primeiro); depois senta (`seated`) ao lado da fogueira ou da água (`findSitSpot`, `faceSeat`), virado para ela; pernas esticadas e corpo mais baixo (`SIT_LEG`, `SIT_DROP`). Se surgir algo a fazer, levanta e vai.
- Fogueira: humano parado com 3 galhos e 2 pedras na bolsa (`FIRE_COST`) monta uma na própria célula (cada humano monta só uma, `Human.fired`; não repete na mesma célula): dois galhos cruzados, três pedras e uma chama que oscila (`updateFires`). Os itens saem da bolsa e o HUD conta as fogueiras (`onFire`).
- Pesca: humano sem vara com 2 galhos (`ROD_COST`) na bolsa vai à beirada livre mais próxima com peixe ao alcance (célula de chão com água vizinha que tem peixe vivo), faz a vara ali (sai da bolsa, fica fixa na célula, inclinada para a água, `rodCells`) e pesca: tentativas de 2,5 s (`FISH_TIME`), 50% de fisgar (`CATCH_CHANCE`) por tentativa enquanto houver peixe na água vizinha e ele ainda não tiver pescado (para ao primeiro peixe). Peixe fisgado some (`fishGone`); o HUD conta em `onCatch`. Cada humano faz no máximo uma vara (`Human.rodded`).
Humanos (`spawnHuman`): boneco de blocos (~1.8 de altura) que cai com gravidade de 3 blocos acima até o topo da coluna. Entram pela toolbar (ícone `User` do lucide, em `App.tsx`) seguida de um clique no tile; com a ferramenta ativa, o tile sob o ponteiro ganha destaque (`setPlacing`). Não nascem em água nem em árvore. Somem ao gerar outra semente. Andando, pernas e braços balançam em oposição (pivôs no quadril e no ombro, `HUMAN_LIMB_SWING`, fase avança com `WALK_SPEED`) e o boneco vira para a próxima célula; parado, o balanço volta a zero.

## Checagem do rio
Gerar ~40 seeds e verificar que água toca pelo menos duas das quatro bordas, e que nenhuma célula de água tem só vizinho diagonal (`loneWaterCells` = 0). Script: bundlar `world.ts` com esbuild (`esbuild.buildSync` em modo ESM) e contar células de água nas bordas.
