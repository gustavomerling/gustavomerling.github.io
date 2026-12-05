# Game design

_Definido com o Gustavo em 2026-12-05. Modelo da skill `threejs-gameplay-systems`._

## Brief
- **Promessa (a fantasia em uma frase):** um mago desce por uma masmorra que muda a cada run, duelando com outros conjuradores e montando seu próprio grimório.
- **Sensação alvo:** combate rápido e agressivo, em que o movimento é a defesa: projéteis inimigos lentos e legíveis, que dá para esquivar no strafe ou no pulo. Referências de sensação: Doom (2016) e High on Life.
- **Verbo principal / secundários:** conjurar (M1, sempre ataque à distância). Secundários: defender (M2, sempre defesa), esquivar (andar, pular), explorar e escolher upgrades.
- **O que o jogador repete a cada 5–30 s:** esquivar uma rajada, achar a janela, conjurar o ataque, usar a defesa quando a esquiva não basta, e reposicionar enquanto os cooldowns voltam.
- **O que muda a cada 1–5 min:** sala limpa → loot (ouro, às vezes magia nova) → escolha de caminho → sala nova com outra composição de inimigos. Ao fim do andar, escolher 1 de 3 upgrades.
- **Como perde, aprende e recomeça:** vida chega a zero = fim da run. Tela de resumo (andar alcançado, abates, causa da morte) e XP ganho. Restart em menos de 2 s, com seed nova. O XP compra melhorias permanentes no mago inicial.
- **Risco e recompensa:** salas opcionais e inimigos de elite dão mais ouro e XP, mas custam vida. Gastar a defesa cedo deixa você sem ela no próximo pico (por causa do cooldown).
- **O que um jogador melhor faz diferente:** esquiva sem usar a defesa, guarda a defesa para o momento certo (o reflect pede timing), mira à frente do alvo, encadeia cooldowns, monta builds que combinam (ex.: bola de fogo com ricochete em salas fechadas).
- **Fora do escopo (non-goals):** multiplayer, história e diálogos, inventário com itens equipáveis, crafting, armas de fogo, combate corpo a corpo, mundo aberto, save no meio da run.

## Contrato do core loop
> O jogador **conjura e esquiva** para **limpar as salas e descer de andar** enquanto **conjuradores inimigos enchem a sala de projéteis** criam risco; sucesso dá **ouro, magias novas e upgrades**, falha custa **a run inteira (o XP fica)**.

## Magias e controles
- **Movimento:** WASD, Shift corre, Ctrl ou C agacha (cápsula menor: dá para abaixar sob projéteis), Espaço pula (segurar vai mais alto). Jogar entra em tela cheia para o Ctrl+W não fechar a aba.
- **M1 = slot de ataque**, sempre à distância. Inicial: **bola de fogo**.
- **M2 = slot de defesa.** Inicial: **escudo** (segurar levanta um painel físico que segue a mira e para projéteis; barra de energia de 5 s que se gasta aos poucos; recarga curta se não esvaziar, longa e só volta cheio se quebrar; levantado, não se conjura: defender custa o ataque). Variantes que podem aparecer: **blink** (teleporte curto), **escudo refletor** (devolve o projétil inimigo).
- **Recurso: cooldown por magia.** Sem mana e sem munição. Cada magia tem sua recarga, mostrada no HUD.
- Magia nova encontrada **substitui** a do mesmo slot (escolha consciente, não acúmulo).
- **Upgrades** modificam a magia do slot: velocidade, quantidade, tamanho, ricochete, cooldown menor, dano. Upgrades de defesa: duração, ângulo, recarga. Precisam ser dados (parâmetros), não código novo por upgrade.

## Progressão
- **Ouro (moeda da run):** cai dos inimigos e de baús. Gasto numa sala de loja durante a run. Zera ao morrer.
- **XP (moeda permanente):** ganho por abates e andares. Gasto entre runs para melhorar o mago inicial: vida máxima, velocidade, recarga base, e desbloqueio de magias iniciais alternativas.
- **Pickups (decidido no M4):** cada inimigo solta 2 a 4 moedas (5 de ouro cada) e, com 30% de chance, um orbe de vida (+20). Pousam no mesmo chão do inimigo; a 2,6 m o jogador puxa e coleta. Vida cheia deixa o orbe no chão. Ouro segue entre andares; o que ficou no chão some ao descer. Valores em `LOOT` (`game/loot.ts`).
- **Loja (decidido no M4):** do andar 2 em diante (inclusive o do chefe), uma sala de combate vira loja, de preferência uma sem saída (desvio do caminho): sem inimigos, relevo nem cobertura, luz dourada, LOJA no minimapa. Altar no centro; dentro do anel, E abre a tela da loja (o jogo pausa). Upgrades são dados em `UPGRADES` (`game/upgrades.ts`): por nível, cada parâmetro soma `add` e multiplica por `mul`. Bola de fogo: dano +4 (3 níveis), recarga −15% (3), velocidade +25% (2), raio +35% (2). Escudo: energia +1,5 s (3), esperas e recargas −30% (2), painel +20%/+15% (2). Preços de 40 a 180; tudo custa ~1580 e uma run rende ~1000 antes do chefe: dá para escolher, não para ter tudo. Upgrades seguem entre andares e zeram na run nova.
- Ordem de construção: ouro e upgrades entram no M4; XP e meta-progressão depois que a run completa estiver provada (M4/M6).

## Nível procedural
- **Formato:** salas e corredores (masmorra). Cada sala é uma arena de combate com cobertura e espaço para strafe; corredores são respiro.
- **Salas trancadas (decidido no M3):** os inimigos de uma sala dormem até o jogador entrar nela; ao entrar, as portas trancam e só abrem quando a sala estiver limpa. Portão trancado para projéteis dos dois lados. Inimigo dormindo fica invisível, não leva dano e não para projéteis (a sala só se limpa por dentro). De 1 a 4 conjuradores por sala no andar 1, conforme a área, nunca perto das portas (o teto sobe com o andar, até 6). Minimapa mostra o início e a saída.
- **Cobertura (decidido no M3):** 3,6 m de altura, acima do pulo (3 m), para não dar para pular por cima nem ficar em cima. Fica a 1,5 m das paredes e as peças ficam a 1,5 m umas das outras. Gabaritos: pilares, bloco central (só em sala grande), muretas paralelas e blocos soltos.
- **Saída (decidido no M3):** a sala de saída tem um portal no centro; pisar nele desce para o próximo andar na hora, com vida e abates mantidos. A seed de cada andar deriva da anterior: a seed do primeiro andar reproduz a run inteira. Aviso "Andar N" no HUD; a tela de morte mostra o andar.
- **Geometria (revisto no M4):** salas alinhadas à grade, com lado de 16 a 36 m e teto (corredores com 4 m). Salas de combate grandes têm 9 a 12 m de altura e podem ter mezanino numa parede sem porta e torre no meio (3 a 4 m, com escada), além de tablado baixo e até 2 fossos de lava. Cair na lava tira 15 de vida e devolve ao último chão firme. Metade dos conjuradores de uma sala com plataforma nasce em cima dela.
- **Luz (decidido no M4):** a masmorra é fechada. Cada sala tem a sua cor de luz (início quente, saída azul, combate sorteada); corredores com lâmpadas e lava brilhando.
- **Run:** curta para começar, cerca de **5 andares e 15–20 min**, com 6 a 10 salas por andar e um chefe no último. Expande depois se fizer sentido.
- **Primeira decisão, primeira ameaça, primeira recompensa:** a sala de spawn mostra duas saídas (decisão de caminho). A primeira sala de combate tem um ou dois conjuradores fracos com projéteis lentos (ensina a esquivar). Limpar dá ouro e um baú.
- **Run completa (decidido no M4):** 5 andares (`RUN_FLOORS`). No andar 5, o chefe guarda a sala de saída e o portal só aparece quando ele morre. O portal do andar 5 é dourado, e entrar nele encerra a run com vitória (tela de resumo igual à da morte, tempo da run inteira). Em todo andar, o portal só funciona com a sala de saída limpa.
- **Chefe: Arquimago (decidido no M4, `game/boss.ts`):** cápsula grande (3,4 m) parada no centro da sala de saída, com 420 de vida (35 bolas de fogo). Alterna três ataques, cada um com aviso de 0,8 s e respiro de 1,4 s: **leque** (5 projéteis, 12° entre eles: sai do leque ou passa entre dois), **rajada** (4 tiros na mira, 0,22 s entre eles: strafe contínuo) e **anel** (14 projéteis em volta, na altura do peito, girando a cada vez: fique no vão). Abaixo de 50% fica **furioso**: respiro ×0,6, leque +2, anel +6, e solta 2 orbes de vida uma vez (o respiro da luta). Projétil magenta, para distinguir do roxo dos conjuradores. Valores em `BOSS`, no painel.
- **Como a dificuldade escala:** por profundidade, com um orçamento de inimigos por sala que cresce. Feito (M4, `world/difficulty.ts`): uma tabela por andar (`CURVE`). Inimigos extras por sala 0 → 0,4 → 0,8 → 1,2 → 1,4 (a parte fracionária é a chance de a sala ganhar mais um), projétil ×1 → 1,18 (9 → 10,6 m/s) e intervalo ×1 → 0,8. Pressão de projéteis em relação ao andar 1: 1 → 1,3 → 1,6 → 2,0 → 2,3. Antes era em degraus e chegava a ×3,2 no andar 5. Inimigos por andar: ~17 → 26. O andar 5 sobe pouco nas salas porque o chefe é o pico. O andar N tem os mesmos inimigos do andar 1 e mais alguns; layout e cobertura não mudam com o andar. Com o andar sobem a quantidade de inimigos, a velocidade e densidade dos projéteis, a chance de elite e os tipos novos de inimigo (atirador de rajada, invocador, perseguidor corpo a corpo que força a mover).
- **O que é modular/parametrizado:** gabaritos de sala (tamanho, cobertura, portas), orçamento e composição de inimigos por sala, tabela de loot, salas especiais (loja, baú, elite, chefe), parâmetros de magias e upgrades. Tudo derivado de `createRng(seed)`.

## Escopo do M2 (core loop mínimo)
- Bola de fogo no M1 e escudo simples no M2, ambos com cooldown.
- Um inimigo: conjurador parado que dispara projéteis lentos e esquiváveis na direção do jogador.
- Vida do jogador e do inimigo, dano, morte e restart rápido.
- Pronto quando: esquivar e revidar numa arena cinza já é divertido.
