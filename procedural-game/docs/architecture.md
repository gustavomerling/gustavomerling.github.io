# Arquitetura

```
src/
  app/      App + roteador por hash (`router.ts`) e registro de páginas (`routes.ts`)
  engine/   utilitários puros: RNG, matemática, tempo (sem React, sem three)
  world/    geração procedural pura: seed → dados do nível (sem React, sem three)
  game/     estado (zustand), regras, mapa de teclas, sistemas de gameplay
  render/   componentes R3F: transformam dados em meshes, rodam useFrame
  ui/       HUD e menus em DOM
```

Dependências só descem: `ui`, `render` → `game` → `world` → `engine`. `world` nunca importa three: devolve números e arrays; `render` monta a geometria.

## Por que assim

- **Geração pura** → testável no vitest em milissegundos e reproduzível por seed (`#/jogo?seed=abc` na URL).
- **Estado em dois níveis**: zustand guarda o que a UI mostra (vida, munição, seed, pausa). O que muda a cada frame (posição, velocidade, projéteis) vive em refs dentro de `useFrame`, para não re-renderizar React 60 vezes por segundo.
- **Hot path sem alocação**: vetores reaproveitados (`useRef(new Vector3())`), nada de `new`/arrays temporários dentro do `useFrame`.
- **Muitos objetos iguais** → `InstancedMesh` (drei `<Instances>`) ou geometria mesclada, não um `<mesh>` por bloco. O `LevelMesh` desenha todos os blocos do nível (paredes, chão, tetos, plataformas, degraus, cobertura) num só `InstancedMesh` com cor por `Block.kind`, com um `CuboidCollider` por bloco, menos degraus.

## Física

- Rapier via `@react-three/rapier`, com `timeStep="vary"` (um passo por frame, pausado fora do jogo).
- O jogador é um corpo cinemático com o character controller do Rapier. A regra do movimento (velocidade, pulo, timers) fica em `game/movement.ts`, pura e testada. O componente só lê o input, chama o controller e devolve o resultado da colisão (`applyCollision`).
- Ordem: `useBeforePhysicsStep` (input → velocidade → colisão) → passo → `useAfterPhysicsStep` (câmera segue o corpo).
- Feel da câmera (balanço, mergulho, FOV) em `game/cameraFeel.ts`, puro: recebe velocidade, chão e queda do passo e devolve deslocamento e FOV. Só a câmera se mexe; o corpo e a colisão não. Configs ajustáveis (`MOVE`, `FEEL`) são objetos mutáveis registrados em `ui/tunerSections.ts`.
- Colisores são primitivas (`CuboidCollider`), nunca a malha visual. Exceção: cada escada tem uma rampa invisível (`ConvexHullCollider` em cunha, `rampCorners` em `world/features.ts`) que passa pela quina dos degraus; os degraus (`kind: 'step'`) não têm colisor no Rapier, porque o autostep tropeçava neles. Na rampa, o controller devolve só cos²θ do passo horizontal: o `PlayerController` pede de novo com o passo compensado (`climbScale` em `game/movement.ts`), e o `applyCollision` não corta a velocidade quando o passo encurtou subindo com chão embaixo. Assim a escada tem a velocidade do chão. Projéteis seguem batendo nos degraus (blocos).
- Fosso: pé abaixo de `PIT.fallDepth` (`game/hazards.ts`) → dano e volta ao último chão firme, guardado no `StepContext` do `PlayerController`.

## Combate

- O Rapier só cuida do corpo do jogador e de quem bloqueia o caminho (o colisor dos inimigos). Projéteis, acertos e linha de visão são TS puro em `game/`: `collision.ts` testa esferas contra o `Stage` (`world/stage.ts`: chão e blocos; o `Level` satisfaz esse tipo), `projectiles.ts` é um pool fixo que avança em subpassos menores que o raio, e `combat.ts` liga magia, inimigos e acertos.
- Estado por frame do combate num objeto só, `game/runtime.ts` (`combat`), que faz o papel de ref compartilhado: `PlayerController` escreve a cápsula do jogador, `render/CombatSystem` escreve mira e input e chama `stepCombat` no `useAfterPhysicsStep` (pausa junto com a física). Os meshes e o `ui/CooldownMeter` só leem. Mesh de inimigo guarda o índice e lê `combat.enemies[i]` no `useFrame`, nunca o objeto: memo com efeito colateral roda duas vezes no StrictMode e o objeto guardado fica desencontrado do combate.
- Vida e abates saem como eventos acumulados (`combat.events`) e o `CombatSystem` passa ao zustand só quando mudam.
- Loot (`game/loot.ts`, pool fixo em `combat.loot`): `resolveHit` chama `dropLoot` quando um golpe mata, com o RNG do combate. O ponto de pouso é escolhido na queda (`groundBelow` = mesmo chão do inimigo, sem bloco no caminho), então o pickup nunca cai do mezanino nem no fosso. `stepLoot` puxa e coleta; ouro e cura saem em `combat.events.gold/healed`. `combat.canHeal` é escrito pelo `CombatSystem` a partir do store (vida cheia: orbe não é puxado). O flash de dano/cura do HUD usa os contadores `hits`/`heals` do store, não a vida. `render/PickupMeshes` desenha (um `InstancedMesh` por tipo).
- Morte: `takeDamage` no store preenche `death` (causa via `combat.lastHitBy`, tempo da run) ao zerar a vida. Com `death`, a física pausa, o `CombatSystem` solta o pointer lock e o `Hud` mostra `ui/RunEndScreen`. Restart = `newSeed()` (zera vida, abates, `death` e `victory`; a seed nova remonta o nível pela `key`) + `requestPointerLock` no canvas no mesmo gesto.
- O nível (`generateLevel(seed)`) é gerado uma vez no `app/GamePage` e vai como prop para o `GameCanvas` (`LevelMesh`, `PlayerController`, `GateMeshes`, `CombatSystem`) e para o `Hud` (minimapa). Coordenadas do nível: 0 a `size` em x e z.
- Encontros (`game/encounters.ts`, estado em `game/runtime` como `encounters`): uma fase por sala (`idle` → `active` → `cleared`). Inimigo com `room` nasce dormindo (`awake = false`) e o `stepEnemy` ignora. O `CombatSystem` roda `stepEncounters` antes do `stepCombat`: jogador 1 m dentro da sala a acorda e tranca; todos mortos, abre. `render/GateMeshes` liga mesh e colisor de cada porta pela fase; `ui/Minimap` lê o mesmo estado num `requestAnimationFrame` próprio e só desenha quando `encounters.level` e `exploration.level` são o nível que recebeu (na troca de andar o HUD recebe o nível novo antes de o canvas reiniciar o combate).
- Andares (`game/floors.ts`): `level.portal` é o centro da sala de saída. O `CombatSystem` checa `isOnPortal` depois do `stepCombat` e chama `nextFloor()` do store uma vez (ref de guarda). A seed nova (`nextFloorSeed`) sai da atual; trocar a seed remonta tudo que tem `key={seed}` e o `GamePage` gera o nível novo. Vida e abates seguem; `floor` sobe. `render/PortalMesh` só desenha (sem colisor).
- Chefe (`game/boss.ts`): o mesmo `EnemyState` com `kind: 'boss'` (campos `pattern`, `volley` e `enraged` só ele usa). `resetCombat` cria com `createBoss` quando o spawn tem `kind: 'boss'`, e `stepCombat` chama `stepBoss` no lugar de `stepEnemy`. Projétil com `owner: 'boss'` (cor e causa da morte próprias). `resolveHit` chama `checkEnrage` depois de um golpe que não mata e solta os orbes (`dropOrbs`). `render/BossMesh` desenha; `ui/BossBar` lê a vida num `requestAnimationFrame` (confere `combat.stage === level`).
- Fim da run: `isPortalOpen` (`game/floors.ts`) = sala de saída `cleared`, do mesmo nível. `checkPortal` só age com ele aberto. Com `level.final`, chama `winRun` (preenche `victory`), senão `nextFloor`. `victory` pausa a física como `death`, e o `Hud` mostra `ui/RunEndScreen` nos dois casos. O tempo da run = `timeBefore` (andares anteriores, somado no `nextFloor`) + `combat.elapsed`. `render/PortalMesh` fica escondido (luz em 0, sem mudar o número de luzes) até abrir. `#/jogo?andar=5` começa no andar do chefe.
- Loja: `world/shop.ts` escolhe a sala (`pickShopRoom`, RNG com sal, só pela seed) e `placeShop` a transforma em `kind: 'shop'` depois de o nível ser gerado com ela como combate (as outras salas não mudam); `level.shop` é o altar. `game/upgrades.ts`: tabela `UPGRADES` e `purchase` puros; níveis no store (`upgrades`, `buyUpgrade`). O `CombatSystem` copia para `combat.upgrades` e escreve `nearShop` no store só quando muda (`game/shop.ts`). `stepCombat` chama `applyUpgrades` a cada passo: `liveFireball`/`liveShield` = base (`FIREBALL`/`SHIELD`, do painel) + upgrades. Regras, HUD e `ShieldMesh` leem só os `live*`. `shopOpen` pausa a física como `death`; tecla E e fechar em `ui/shopKeys.ts`, tela em `ui/ShopScreen.tsx`, altar em `render/ShopMesh.tsx` (sem luz própria). `#/jogo?andar=2&ouro=600` testa a loja.
- Configs ajustáveis do combate: `FIREBALL` (`game/spells.ts`), `CASTER` (`game/enemy.ts`) e `BOSS` (`game/boss.ts`), no painel.

## Páginas e rotas

- Home em `#/` lista as páginas de `app/routes.ts` (`ROUTES`: caminho, título, marco, status `ready`/`planned`, página lazy). Página nova (laboratório de monstros, texturas, luz...) = uma linha ali + o componente; `planned` aparece na home como "em breve".
- Rotas por hash (`app/router.ts`) porque o Pages não tem fallback de SPA. Parâmetros ficam dentro do hash (`#/jogo?seed=abc`); leia e escreva com `game/url.ts`, nunca com `location.search` direto. Links antigos `?debug=dungeon` são redirecionados.
- Cada página é `lazy`: a home e o visualizador não baixam three/Rapier (o jogo fica num chunk próprio). `ui/Home` recebe dados por props e não importa `app/`.
- `#/jogo` (`app/GamePage`): ao entrar, `startRun(seedFromUrl())` zera a run com a seed da URL ou sorteada.

## Fluxo de um nível

`seed` (store) → `generateX(seed)` em `world/` (useMemo, uma vez) → componente em `render/` desenha + colisores Rapier → sistemas em `game/` leem eventos (dano, pickup) e atualizam o store → `ui/` re-renderiza.

## Geração de nível (M3)

- `world/dungeon.ts`: `generateDungeon(seed)` devolve salas em células de uma grade (`CELL` m), o grafo de ligações (`edges`), `spawn` e `exit`. Ordem: colocar salas sem sobreposição (com `ROOM_GAP` livre para corredor) → MST (`world/graph.ts`) garante tudo alcançável → até 2 arestas curtas extras viram loops → spawn é uma sala com 2+ ligações, saída é a mais longe em saltos.
- `world/corridors.ts`: um corredor em L por ligação (`Dungeon.corridors`, mesma ordem de `edges`). Porta = célula logo fora da parede, fora das quinas; o corredor sai perpendicular à parede, vira no máximo uma vez e nenhuma célula entra ou encosta em sala (exceto a porta na sua sala). Escolhe o mais curto, sorteando entre empates. Loop sem L é descartado; ligação da árvore sem L refaz o layout (`LAYOUT_ATTEMPTS`).
- Visualizador: rota `#/masmorra` (`ui/DungeonDebug`, canvas 2D visto de cima, desenho em `ui/dungeonDraw.ts`). Use para conferir mudanças no gerador antes de levar ao 3D.
- `world/rooms.ts`: gabaritos de cobertura por sala de combate (spawn e saída ficam vazias). Cada gabarito só propõe peças; `fitsCover` descarta as que ficam a menos de `WALL_CLEARANCE` da parede ou de `COVER_GAP` de outra peça. Assim a volta da sala fica livre (nenhuma porta é bloqueada) e ninguém fica preso.
- `world/level.ts`: `generateLevel(seed)` = masmorra + cobertura (RNG próprio, com sal: não mexe no layout) + paredes. Parede = célula sólida vizinha, também na diagonal, de uma célula de sala ou corredor. As células são mescladas em retângulos e tudo sai como `Block[]`, em metros a partir do canto da grade (chão de 0 a `size`).
- `world/enemies.ts`: inimigos por sala de combate (RNG próprio por sala, seed sorteada de um RNG mestre com sal), sorteio com rejeição: folga da parede, da cobertura, das portas e entre si.
- `world/difficulty.ts`: `floorThreat(andar)` lê a linha do andar na tabela `CURVE` → inimigos extras por sala (fracionário: `enemyBudget` sorteia um `roll` por sala em todo andar e soma `ceil(extra − roll)`, então o mais fundo nunca tem menos) e multiplicadores de velocidade e intervalo do projétil inimigo. `RUN_FLOORS` e `isBossFloor` também moram ali. No último andar, `generateLevel` põe o chefe (`bossSpawn`: centro da sala de saída) no fim de `level.enemies` e marca `level.final`. `generateLevel(seed, andar)` guarda em `level.threat`; o `Stage` leva a `threat` ao combate e o `stepEnemy` multiplica o `CASTER` por ela (sem `threat`, vale o andar 1). O `GamePage` gera o nível com `[seed, floor]`.
- `world/terrain.ts`: altura de cada sala (alta se o lado menor ≥ 20 m) e relevo das salas de combate (`world/features.ts`: mezanino numa parede sem porta, torre, tablado, todos com escada e rampa; fossos alinhados à grade). Toda peça fica a `FEATURE_GAP` das outras, a `WALL_MARGIN` das paredes e a `DOOR_CLEAR` das portas, então o chão em volta continua contínuo. A cobertura e os inimigos evitam `terrainFootprints`. RNG próprio com sal.
- `world/shell.ts`: a casca em blocos, por máscara de células mesclada em retângulos. Paredes de 0 a `CEILING_TOP`; chão de `-PIT_DEPTH` a 0, sem as células dos fossos; teto de cada sala da altura dela até `CEILING_TOP`, corredores a `CORRIDOR_HEIGHT`. O `Stage.floorY` (`-PIT_DEPTH`) é onde o projétil morre; sem ele, o chão é y = 0.
- Inimigos alternam: com plataforma na sala, o 1º, 3º... nascem em cima dela (`EnemySpawn.y`), o resto no chão. Um de cada vez e em ordem, para o andar fundo manter os pontos do andar 1.
- Luz (`world/lights.ts` → `render/LevelLights.tsx`): não há sol. O mundo devolve pontos de luz (lâmpadas no teto com cor por sala, lâmpadas de corredor, brilho da lava). O render tem um grupo fixo de `POOL` luzes pontuais que, a cada frame, vão para as mais próximas da câmera, e as distantes apagam aos poucos. Assim o número de luzes nunca muda e o shader não recompila. Ganhos e ambiente em `game/lighting.ts` (`LIGHTING`, no painel).
