# Gerador de mundo — referência rápida

## Constantes (`world.ts`)
- `WORLD_SIZE = 100`
- `LAND_H = 2`, `WATER_H = 1.8` (água 10% abaixo da margem)
- `ROCK_ELEV = 0.64` — elevação acima disso vira pedra (`ground: 'rock'`)
- `RELIEF_BASE = 0.45`, `RELIEF_MAX = 3` — relevo: `h = LAND_H + reliefSteps(elev)`, degrau de 0.1 de elevação acima da base, até +3 blocos (altura máxima 5). Água não ganha relevo.

## Pipeline de `generateWorld(seed)`
1. `elev` (fBm escala 26) e `moist` (fBm escala 20) para cada célula.
2. `carveRiver(elev, rng, size)`: escolhe uma borda de partida e a oposta; caminha 8-vizinhos com custo `elev*0.3 + dist*0.02 + ruído` até a borda de chegada. Até 40 tentativas.
3. `addLagoon`: um disco irregular (raio 2.5 a 4) em um ponto do rio longe das bordas, que alarga o rio. Só adiciona água, então o rio continua de borda a borda.
4. Largura do rio: vizinhos do caminho viram água com 50% de chance.
5. Colunas: água → `WATER_H`; senão `LAND_H + reliefSteps(elev)` com `ground` = pedra (elev alto), terra (umidade < 0.36) ou grama.
6. Areia: terreno encostado em água vira `sand` e fica com no máximo `LAND_H` (margem baixa). Também vira areia o terreno a 2 de distância da água quando há muita água na vizinhança (≥ 9 de 25 células, curvas e alargamentos) e o ruído passa de 0.5 (borda irregular).
7. Árvores: só em grama com umidade > 0.52, 18% de chance, sem árvore vizinha. Cada árvore (`makeTree`) tem tronco (`TREE_TRUNK_H`), 3 a 5 galhos saindo do tronco, cada um com folhagem na ponta, e copa no topo. Sem pinheiros.

## Renderização (`scene3d.ts`)
- Three.js, câmera ortográfica com elevação atan(0.5) e azimute 45°.
- Terreno: `InstancedMesh` de caixas, altura = `h`, cor por tipo.
- Peixes: `FISH_CHANCE` (4%) das células de água ganham `fish` (direção), com semente própria, então não mexem nas árvores. Renderizados como corpo + cauda, boiando logo acima da superfície (a água é bloco opaco, então peixe dentro dela ficaria escondido).
- Árvores procedurais: tronco e galhos são cilindros instanciados (um InstancedMesh só), folhagem são icosaedros instanciados. Cada árvore tem escala, tom e galhos sorteados na semente.
- Luz direcional do noroeste com shadow map 4096; sombras caem para +x.

## Checagem do rio
Gerar ~40 seeds e verificar que água toca pelo menos duas das quatro bordas. Script: bundlar `world.ts` com esbuild (`esbuild.buildSync` em modo ESM) e contar células de água nas bordas.
