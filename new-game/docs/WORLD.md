# Gerador de mundo — referência rápida

## Constantes (`world.ts`)
- `WORLD_SIZE = 100`
- `LAND_H = 1`, `WATER_H = 0.9` (água 10% abaixo da margem)
- `ROCK_ELEV = 0.64` — elevação acima disso vira pedra (`ground: 'rock'`)
- `RELIEF_BASE = 0.45`, `RELIEF_MAX = 3` — relevo: `h = LAND_H + reliefSteps(elev)`, degrau de 0.1 de elevação acima da base, até +3 blocos (altura máxima 5). Água não ganha relevo.

## Pipeline de `generateWorld(seed)`
1. `elev` (fBm escala 26) e `moist` (fBm escala 20) para cada célula.
2. `carveRiver(elev, rng, size)`: rio reto da face de baixo/esquerda da tela (y = 99) até a de cima/direita (y = 0): linha de x0 (22 a 78) a x1 (x0 ± 8) com ondulação senoidal de ±1,2 célula; quando a coluna muda entre duas linhas, preenche entre elas (ligação lateral). Não segue o relevo.
3. `addLagoon`: um disco irregular (raio 2.5 a 4) em um ponto do rio longe das bordas, que alarga o rio. Só adiciona água, então o rio continua de borda a borda.
4. Largura do rio: vizinhos do caminho viram água com 50% de chance. Passo diagonal no caminho marca também a célula de canto, e `dropDiagonalOnly` tira água que só encosta na diagonal: toda água tem vizinho lateral.
5. Colunas: água → `WATER_H`; senão `LAND_H + reliefSteps(elev)` com `ground` = pedra (elev alto), terra (umidade < 0.36) ou grama.
6. Areia: terreno encostado em água vira `sand` e fica com no máximo `LAND_H` (margem baixa). Também vira areia o terreno a 2 de distância da água quando há muita água na vizinhança (≥ 9 de 25 células, curvas e alargamentos) e o ruído passa de 0.5 (borda irregular).
7. Itens soltos (`Column.item`, semente própria): galho 3% e pedrinha 2% das células de grama, terra ou areia sem árvore. Pedrinhas são itens, não o chão `rock`.
8. Árvores: só em grama com umidade > 0.52, 5,06% de chance (`TREE_CHANCE`, −50% do valor anterior de 10,1%, que já era −43,75% do antigo 18%), sem árvore vizinha. Altura total da árvore entre 3 e 4 vezes o humano (~5,5 a 7,1 blocos; escala 2,55 a 3,10 em `makeTree`). Cada árvore (`makeTree`) tem tronco (`TREE_TRUNK_H`), 3 a 5 galhos saindo do tronco, cada um com folhagem na ponta, e copa no topo. Sem pinheiros.

## Renderização (`render/`)
- Câmera ortográfica com elevação atan(0.5) e azimute 45° + k·90° (`render/camera.ts`): Q/E (ou botões) giram 90°, animado em `input.ts`; `Screen.aim` reposiciona a câmera e atualiza `groundUp/groundRight` e `facing` (lado da câmera, ±1 em x e z).
- Resolução reduzida (`PIXEL_SCALE`) com `image-rendering: pixelated` (visual de pixel art).
- Terreno: `InstancedMesh` de caixas, altura = `h`, cor por tipo (`COLORS` em `config.ts`, inclui `wood` e `path`). Célula de água fica sem caixa. `refresh(i)` depois de mudar `h`/`ground`.
- Água: placa transparente 99,6×99,6×`WATER_H` + plano com reflexo (câmera espelho em y = 2·`WATER_H`, plano de corte, máscara das células de água). Reflexo renderizado a cada 2 quadros. Água e peixes na camada 1, fora do reflexo. `uLight` escurece a água à noite.
- Peixes: `FISH_CHANCE` (12%) das células de água; nadam dentro da célula. Fisgado some e volta depois de `FISH_RESPAWN` (1 dia).
- Árvores: tronco/galhos (cilindros) e folhagem (icosaedros) instanciados; cada árvore guarda o intervalo das instâncias. Cortada = escala zero; volta a crescer depois de `TREE_REGROW` (2 dias) restaurando as matrizes originais.
- Itens: galhos e pedrinhas, um InstancedMesh por tipo; recolhido = escala zero (não voltam).
- Casas (`render/buildings.ts`): paredes e janelas em InstancedMesh (capacidade fixa), porta com dobradiça que abre quando alguém chega perto, telhado de quatro águas por sala (cone de 4 lados girado 45°), móveis (cama de 2 células, mesa, cadeira, baú), pontes (3 tábuas por célula).
- Sol/lua (`render/sky.ts`): dia de `DAY_LEN` = 600 s de simulação (10 min reais na velocidade 1; `SPEED_MULT` = 1, 5, 10, 20 nas velocidades 1 a 4); noite a partir de `NIGHT_START` (21h) até 6h. Sol do noroeste girando ±0,5 rad e subindo ao meio-dia; fim de tarde alaranjado; noite = lua azulada fraca. Janelas acendem à noite.
- Fogo (`render/fires.ts`): fogueiras e tochas com chama que oscila e brilho aditivo. Pool fixo de 8 `PointLight` que vai para as fontes mais perto do centro da câmera (não mudar a quantidade em jogo: recompila shaders).
- Sombras: shadow map 4096, `autoUpdate` desligado; atualiza a cada 2 quadros só no passe principal (o reflexo não refaz a sombra).
- Sem transparência por sobreposição. Modo da casa (`render/houseView.ts`, tecla V ou botões): completa, ou casa de boneca (telhados escondidos e paredes/janelas/porta da borda virada para a câmera somem: matriz da instância zerada, some também da sombra). Recalcula as paredes quando o modo, o ângulo ou as casas mudam.

## Simulação (`sim/`)
- Humano: boneco de blocos (~1,8) que cai do alto até o topo da coluna. Necessidades: fome (cheia → vazia em 1,5 dia; vazia tira saúde, saúde 0 = morre), energia (cai acordado, volta dormindo, mais rápido na cama), saúde.
- Tarefa (`Job`) = lista de passos: andar (BFS 4 vizinhos, `pathfind.ts`) e ação parada (animação, item na mão, duração ou condição). Reservas por chave (`tree:123`, `item:45`...) evitam dois humanos no mesmo alvo. Caminho bloqueado no meio = cancela e pensa de novo.
- Sono (`actions.sleepy`): dorme com energia < 20, ou de noite com energia < 60; acorda com energia cheia, mesmo de noite (e segue a vida no escuro). Exausto (< 5) larga a tarefa.
- Prioridades (`brain.ts`): sono → dormir (cama, senão perto do fogo); fome < 45 → comer assado, assar, comer cru, pescar; fogueira; vara; estoque de 2 peixes; assar; machado; ordens do jogador; casa; móveis; picareta; tocha da porta; estoque (4 galhos, 6 pedras, 15 madeiras); lazer (sentar perto do fogo, passear).
- Custos (`config.ts`): fogueira 3 galhos + 2 pedras; vara 2 galhos; machado 2 galhos + 2 pedras; picareta 2 galhos + 3 pedras + 4 madeiras; tocha 1 galho + 1 madeira; caminho 1 pedra; ponte 2 madeiras. Árvore dá 25 madeiras + 2 galhos; golpe de mineração dá 3 pedras.
- Casa (`building.ts`): planta de `house.ts` no lugar livre mais perto (uma BFS: cada célula alcançável é candidata a porta; desnível ≤ 1). Fila: piso, 2 fileiras de parede (janelas na de cima), porta, telhado por sala (1 madeira por bloco, porta 2, telhado 8). Pronta = +2 no limite de humanos (`popCap` = 2 + 2 por casa). Depois: cama 10, mesa 6, cadeira 3, baú 5; e uma tocha marcada ao lado da entrada.
- Barra de ferramentas: só Selecionar e Humano (o resto a vila faz sozinha). O código das ordens continua em `input.ts`: cortar (árvore), minerar (pedra), caminho (arrastar; sobre a água vira ponte), tocha, roça (arrastar), cercado (clique, 5×5), nivelar (arrastar; alvo = altura da célula inicial), apagar.
- Ofícios (`brain.ts`): agricultor, lenhador, pedreiro, pastor, pescador (o menos comum na chegada). Faz o seu trabalho primeiro e 1,5× mais rápido (`Step.trade`).
- Roça (`farm.ts`): enxada ara (`ground: 'soil'`), planta, balde regado no rio (4 cargas), cresce em 1 dia regada (35% seca), colheita = 3 legumes e replanta. Cada casa mobiliada marca uma roça 3×2.
- Cercado (`pens.ts`) e galinhas (`animals.ts`): cerca 1 madeira por poste, porteira 2 (bloqueia humanos só a cerca). 10 galinhas soltas no começo (repõe ao amanhecer); humano leva uma no colo até o cercado (até 4); cada uma bota ovo a cada ~0,4 dia.
- Obras automáticas (`village.ts`): caminho de pedra da porta até a casa pronta mais perto (ou fogueira) e uma ponte no trecho mais curto de rio (até 8).
- Prédio (`storeys.ts`, automático em `brain.ts`): casa pronta, mobiliada e cheia (moradores ≥ camas ≥ 2) ganha andares, um de cada vez, até `MAX_LEVELS` (4). Poço da escada numa célula do térreo encostada numa parede (patamar do lado oposto; não pode isolar o chão). Cada andar: escada (4 madeiras), piso (1 madeira por 3 células, sem o poço), 2 fileiras de parede (janelas na de cima), cama (10). Telhados sobem ao pôr o piso. Humanos só andam no térreo: sobem pela escada até o patamar e ficam lá em cima pela posição do passo (`Step.at`). Cada andar pronto = +2 no `popCap` e +1 cama (mais moradores sem ampliação). Visual: humano dentro de casa esconde tudo acima do andar dele (paredes, pisos, escadas, móveis, telhado).
- Obra (`building.ts`): o próximo bloco é o do mesmo tipo/fileira mais perto do último colocado (a parede sobe em sequência).
- Casa dividida (`household.ts` + `annex.ts`): quem não tem casa mora com quem mora sozinho numa casa mobiliada; a casa ganha um quarto novo (abertura na parede, piso, paredes, telhado, cama).
- Filhos (`family.ts`): ao amanhecer, casa com 2 adultos e 2 camas, com lugar na vila, 60%; intervalo de 2 dias. Criança brinca perto de casa, os pais levam comida, cresce em 2 dias e vai fazer a própria casa.
- Visitantes (`visitors.ts`): a cada ~1,2 dia, de dia, chega pela borda, senta na fogueira, dá um presente e vai embora (40% ficam se houver lugar). Não contam na população.
- Objetivos (`simulation.ts`): 23 metas; todas feitas = vitória (o jogo continua). Todos mortos = fim (pode soltar outro).

## Teste da simulação sem tela
Bundlar com esbuild (`--platform=node --alias:three=./node_modules/three`) um script que gera o mundo, cria `createCtx(new THREE.Scene(), ...)`, `createSimulation(ctx, viewVazio, makeModel)`, solta um humano e chama `update(0.25)` por alguns dias. Imprimir os avisos e `st.stats`. Roda 6 dias de jogo em ~150 ms.

## Checagem do rio
Gerar ~40 seeds e verificar que água toca pelo menos duas das quatro bordas, e que nenhuma célula de água tem só vizinho diagonal (`loneWaterCells` = 0). Script: bundlar `world.ts` com esbuild (`esbuild.buildSync` em modo ESM) e contar células de água nas bordas.
