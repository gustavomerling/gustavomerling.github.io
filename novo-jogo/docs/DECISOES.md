# Registro de decisões

Formato: data — decisão — motivo (quando informado).

| Data | Decisão | Motivo |
| ---- | ------- | ------ |
| 2026-12-16 | Stack: Vite + React + Three.js + Rapier | Definida pelo Gustavo |
| 2026-12-16 | Documentação em `novo-jogo/docs/` (GDD + este registro) | Pedido do Gustavo para documentar desde a ideia |
| 2026-12-16 | Gênero: puzzle FPS de ficção científica, estilo Portal (referências: Entropy Centre, QUBE, The Turing Test) | Resposta do Gustavo |
| 2026-12-16 | Mecânica central de puzzle: fluidos (água, líquidos, gelatinas, vapor) | Resposta do Gustavo |
| 2026-12-16 | Interação com fluidos via ferramenta na mão do jogador | Resposta do Gustavo |
| 2026-12-16 | MVP da ferramenta: sugar água e jogar água | Resposta do Gustavo; evoluções (vapor, gelo) ficam para depois |
| 2026-12-16 | Objetivo típico de sala: encher um recipiente com água | Resposta do Gustavo |
| 2026-12-16 | Narradora é uma IA com texto para voz; voz robótica é aceitável | Resposta do Gustavo. Implementação ainda em aberto (Web Speech API vs. áudio pré-gerado) |
| 2026-12-16 | Ações do jogador: andar, pular, correr, agachar, pegar e carregar objetos, ativar botões/interruptores | Resposta do Gustavo |
| 2026-12-16 | MVP = 1 sandbox com piscina, ativadores, água, jogador e arma | Resposta do Gustavo. Detalhes da arma e outros itens em aberto |
| 2026-12-16 | A "arma" do MVP é a própria ferramenta de fluido (sugar e jogar água) | Resposta do Gustavo |
| 2026-12-16 | Visual realista e clean, estilo laboratório | Resposta do Gustavo |
| 2026-12-16 | Estrutura do jogo: sequência de salas, com fim no final | Resposta do Gustavo |
| 2026-12-16 | Combate: inimigos simples e pontuais, não central | Resposta do Gustavo |
| 2026-12-16 | Água: partículas que se juntam, renderizadas como superfície contínua (ref.: webgl_marchingcubes do Three.js) | Resposta do Gustavo. Simulação (partículas próprias ou outra abordagem) em aberto |
| 2026-12-16 | Piscina no sandbox é fonte e destino de água, conforme o puzzle | Resposta do Gustavo |
| 2026-12-16 | Ativadores controlam portas, canos/válvulas, plataformas móveis e progresso de sala | Resposta do Gustavo |
| 2026-12-16 | Nome do jogo ainda não definido (provisório: novo-jogo) | Resposta do Gustavo |
| 2026-12-16 | Sensação desejada nos puzzles: esperto e criativo | Resposta do Gustavo |
| 2026-12-16 | Ferramenta de fluido serve contra alguns inimigos (os que reagem à água), não todos | Resposta do Gustavo |
| 2026-12-16 | Controles: teclado e mouse, estilo FPS | Resposta do Gustavo |
| 2026-12-16 | Abertura do jogo: tutorial guiado (quem guia ainda em aberto) | Resposta do Gustavo |
| 2026-12-16 | Fluxo de desenvolvimento em etapas (1 a 6 + 1.5), ver ROADMAP.md | Definido pelo Gustavo |
| 2026-12-16 | Servidor Vite do Gustavo sempre aberto após a etapa 1, porta 5173 | Resposta do Gustavo |
| 2026-12-16 | Base do projeto: Vite 8 + React 19 (JS, sem TypeScript). Lint com oxlint (script `npm run lint`) | Template oficial do Vite; oxlint é o lint padrão do template atual |
| 2026-12-16 | Textos do jogo (UI, avisos, legendas) em inglês. Conversa e documentação seguem em português | Pedido do Gustavo na etapa 2 |
| 2026-12-16 | Teclas provisórias: WASD anda, Shift corre, C agacha (segurar), Espaço pula. Ctrl não é usado (atalhos do navegador) | Ajuste pedido pelo Gustavo na etapa 2; mapeamento final continua em aberto no GDD |
| 2026-12-16 | Mouse olha por contagem própria de movimento relativo (`movementX/Y`) com pointer lock, sem `PointerLockControls`; pitch limitado a ±~88° | Corrige o olhar que pulava nas bordas da tela |
| 2026-12-16 | Política de cache: servidor de dev com `Cache-Control: no-store` e porta 5173 fixa (`strictPort`) | Mudanças aparecem por hot reload sem reiniciar o servidor |
| 2026-12-16 | Modelo da arma feito em código (Three.js, sem arquivos externos), por partes: corpo, punho, gatilho, tanque, bico. Rota `/weapon` para inspeção e fotos | Pedido do Gustavo na etapa 3; modelagem em Blender ficou como alternativa se o procedural limitar |
| 2026-12-16 | Detalhes da arma: 2 knobs e 2 switches na lateral esquerda (switches de luz, como tomada), 1 saída de ar em cada lateral (80% da altura do corpo), tela LCD na traseira com 4 atalhos e 3 botões embaixo | Referências e lista de itens enviadas pelo Gustavo na etapa 3 |
| 2026-12-16 | Saídas de ar: aro fino, abertura escura e 7 lâminas inclinadas para dentro, mesmo padrão nos dois lados, a 80% da altura | Pedido do Gustavo. O corpo é sólido, então o "vazado" é simulado pelas lâminas (furo real exigiria recorte no corpo) |
| 2026-12-16 | Knobs, switches e botões: LED de estado e rótulo de placeholder (KNOB 1/2, SW 1/2, BTN 1/2/3), textos finais em aberto | Pedido do Gustavo na etapa 3 |
| 2026-12-16 | Visualizador `/weapon` interativo (etapa 3.1): clique em bico, armazenamento, chaves, knobs, gatilho e botões anima a peça; hover destaca e mostra o nome | Pedido do Gustavo após a etapa 3 |
| 2026-12-16 | Bico e armazenamento: ao soltar, giram e saem do encaixe; ao encaixar, deslizam de volta e giram para travar. Chaves viram e acendem LED, knobs avançam uma posição e acendem LED, gatilho puxa, botões afundam e alternam LED | Pedido do Gustavo na etapa 3.1 |
| 2026-12-16 | Ajustes da etapa 3.1: encaixar gira anti-horário (desencaixar segue horário); gatilho puxa no sentido correto; knobs têm 13 posições (0 a 12) | Pedido do Gustavo após teste da etapa 3.1 |
| 2026-12-16 | Knobs: anel circular de escala com números 1 a 12 (em arco de 300°, LED no gap de baixo), seguindo a referência. Switches mais altos. Substitui o rótulo "KNOB" | Pedido do Gustavo após a validação visual da etapa 3 |
| 2026-12-16 | Saídas de ar: sem aro nem abertura em caixa; 14 fendas pretas de cantos arredondados desenhadas direto na superfície, a 80% da altura, nos dois lados | Pedido do Gustavo: referência de furadeira com fendas no corpo, sem relevo. Substitui o aro e as lâminas inclinadas |
| 2026-12-16 | Saída de ar do topo: sem relevo, 14 fendas pretas de cantos arredondados rente à superfície, mesmo estilo das laterais | Pedido do Gustavo: "faça o mesmo" nas saídas laterais |
| 2026-12-16 | Fendas com profundidade: o corpo ganha furos reais (estêncil no WebGL, sem biblioteca nova) e cada fenda tem um bolsão escuro de 6 mm para dentro. Renderers com `stencil: true` | Pedido do Gustavo: efeito de buraco no corpo. Opção sem dependência nova, escolhida entre as alternativas apresentadas |
| 2026-12-16 | Interior dos bolsões em preto sem iluminação (MeshBasicMaterial), para as fendas parecerem cortes e não relevo saindo do corpo | Pedido do Gustavo: com a parede iluminada, o efeito parecia 3D para fora |
| 2026-12-16 | Corpo oco (parede de 3 mm) com furos reais nas saídas de ar (14 fendas laterais e 14 no topo), feitos por subtração CSG. Novas dependências: `three-bvh-csg` e `three-mesh-bvh` | Pedido do Gustavo: depois de tentar efeitos com estêncil e bolsões, quis furos de verdade. Único caminho para furos reais em caixa de arestas arredondadas; as dependências foram avisadas antes |
| 2026-12-16 | Revertido: corpo sólido e riscos pretos chapados na superfície (sem bolsões, estêncil nem furos CSG). Dependências `three-bvh-csg` e `three-mesh-bvh` removidas | Pedido do Gustavo: o corpo oco com CSG ficou pesado (cerca de 9 s para montar a peça) |
| 2026-12-16 | Tela LCD da arma vira um sistema básico (canvas): tela inicial com 4 apps (Clock, Calculator, Email, Dashboard), barra de status com a hora e toque para navegar. Os atalhos fixos antigos saem | Pedido do Gustavo: "sistema operacional básico" na telinha, navegável como touch |
| 2026-12-16 | Toque na tela LCD é feito por clique com o mouse no visualizador (`/weapon`), sem animar as peças. "< HOME" na barra de status volta à tela inicial | Pedido do Gustavo (touch simulado com mouse). Interação dentro do jogo fica para a etapa 4 |
| 2026-12-16 | Pedido do LCD dividido em sub-passos 3.3 (base e app Clock), 3.4 (calculadora), 3.5 (email) e 3.6 (dashboard) | Escopo grande demais para um passo só |
| 2026-12-16 | Menu do jogo na tela LCD da arma (etapa 3.3a): a tela inicial vira o menu (Pause/Resume, Level, Options, Credits, Apps). O sistema com 4 apps continua, acessível por "Apps" | Pedido do Gustavo: a traseira da arma é o menu do jogo. Apps mantidos para não perder o trabalho da etapa 3.3 |
| 2026-12-16 | Controles do menu na arma: knob 1 avança a seleção (cíclico), botão 1 seleciona, botão 2 volta, botão 3 pausa/retoma. Knob 2 sem função por enquanto | Pedido do Gustavo: botões analógicos também fazem parte do menu. Knob só avança posição, então a seleção é cíclica |
| 2026-12-16 | Opções do menu (som e voz da narradora) e nível (só "Sandbox") guardam estado na tela; ainda não afetam o jogo | Jogo ainda sem áudio, narradora e salas. Ligação com o jogo fica para as próximas etapas |
| 2026-12-16 | Calculadora na tela LCD (etapa 3.4): teclado de 5 linhas (7 8 9 / / 4 5 6 * / 1 2 3 - / C 0 . + / =), toque nas teclas. Botões da arma: knob 1 move a seleção pelas teclas, botão 1 pressiona, botão 2 volta ao HOME, botão 3 pausa (global) | Pedido do Gustavo: "terminar apps" e melhorar os botões de baixo. Segue a ordem do roadmap (3.4 antes de email e dashboard) |
| 2026-12-16 | Calculadora: operações + - * /, encadeamento (acumula ao apertar outro operador), erro em divisão por zero | Padrão de calculadora; detalhe de implementação |
| 2026-12-16 | Os 3 botões embaixo da tela saem e entram um controle direcional (cima, direita, baixo, esquerda) com OK no centro. A tela inteira passa a ser navegável só por ele | Pedido do Gustavo: estilo controle de TV. Substitui SELECT/BACK/PAUSE. Pausa continua no menu da tela |
| 2026-12-16 | Email (3.5) e dashboard (3.6) entram como mock: 4 mensagens fixas e 4 indicadores com gráfico de nível de água, textos em inglês | Pedido do Gustavo; conteúdo final do dashboard ainda a validar |
| 2026-12-16 | Hover na tela LCD: o item sob o mouse vira a seleção, sem ativar; clique ativa | Pedido do Gustavo ("hover no menu touch"). Interpretado como destaque de seleção, não efeito de cor |
| 2026-12-16 | Controle: setas navegam (grade na HOME e na calculadora; listas sobem e descem); ESQUERDA volta quando não há destino à esquerda; OK ativa | Sem botão de voltar dedicado, a seta esquerda faz esse papel |
| 2026-12-16 | Controle direcional da traseira (etapa 3.4a) redesenhado: preto/escuro, setas desenhadas nos setores, texto OK no centro, diâmetro ~25% menor, anel claro separando o OK dos setores | Pedido do Gustavo: ícones e textos, botões escuros, OK sem laranja e melhor separação do botão do meio |
| 2026-12-16 | Passo 4 (arma na mão): o jogo começa com a ferramenta no pedestal, traseira (LCD) virada para o jogador. Antes de começar, o menu mostra só "Play" (depois vira Pause/Resume). Câmera colada na traseira, na altura do centro da arma, sem movimento até o Play. Clique com o cursor na linha Play aperta Play (mouse livre, cursor vira mão no hover) | Pedido do Gustavo: "super zoom na arma, na nossa cara, sem movimentação" e clique com cursor |
| 2026-12-16 | Ao Play, a ferramenta sai do pedestal (transição de 0,9 s) e vai para a mão direita do jogador, acompanhando a câmera. O pedestal fica vazio. Rotação contínua do pedestal removida | Pedido do Gustavo: "descentraliza e vai para minha mão". A rotação faria a traseira sair de frente para o jogador |
| 2026-12-16 | Pointer lock é pedido no Play. Antes do Play o mouse fica livre; depois, clique captura o mouse. Depois de começar, o LCD deixa de receber cliques | Simplificação do passo 4; o LCD volta a ser interativo quando a ferramenta for usada (etapas 5 e 6) |
| 2026-12-16 | Esc: a ferramenta volta ao pedestal (centro) e o jogador volta ao ponto inicial, com o menu no LCD. Também volta quando o mouse sai do pointer lock, porque o navegador consome o Esc com o mouse capturado | Pedido do Gustavo: "esc volta a arma ao centro como menu". Sem voltar ao ponto inicial a câmera ficaria longe da ferramenta |
| 2026-12-16 | Tab (segurado): a lateral esquerda da ferramenta gira para o centro da visão; ao soltar, volta à mão | Pedido do Gustavo: "tab mostra lateral esquerda da arma". Escolhido segurar (não alternar) por ser uma inspeção rápida |
| 2026-12-16 | Altura dos olhos no menu fixa em 1,45 (início). Com 1,6 a câmera entrava no corpo da ferramenta ao voltar ao menu | Correção durante a verificação do Esc |
| 2026-12-16 | Ajuste do Esc: o jogador não se move nem volta ao início; só a ferramenta vai para a frente da câmera (traseira virada para o jogador). Substitui a decisão anterior de Esc | Pedido do Gustavo após teste: "apenas a arma deveria se posicionar na frente da câmera, mantendo a posição do jogador" |
| 2026-12-16 | Esc pausa o jogo e o botão do LCD vira Resume. Resume leva a ferramenta da frente da câmera para a mão, igual ao Play (com captura do mouse) | Pedido do Gustavo: Resume deve ter o mesmo comportamento do Play |
| 2026-12-16 | Tab segurado: libera o cursor, aproxima muito a ferramenta da câmera e, ao soltar, tenta recapturar o mouse | Pedido do Gustavo: "aproximar muito mais e liberar o cursor". Recaptura no soltar depende do navegador |
| 2026-12-16 | Na pausa (Esc) e com Tab segurado, clique direto no controle direcional, no OK e no knob 1 aciona a tela LCD, sem precisar clicar no bico, no armazenamento ou no gatilho | Pedido do Gustavo: clicar nos botões físicos, sem passar pelas outras peças |
| 2026-12-16 | Com Tab segurado, clicar nos knobs e chaves da lateral esquerda os move e acende o LED, como no visualizador. Knob 1 também avança a seleção do LCD (invisível nessa vista) | Pedido do Gustavo: "tab não permite clicar". Sem resposta visual, o clique parecia não fazer nada |
| 2026-12-16 | Olhar suavizado: a câmera segue o alvo do mouse com atraso (constante 22/s, quadro independente) | Pedido do Gustavo: "suavidade da câmera". Valor inicial, ajustável |
| 2026-12-16 | Inércia da arma na mão: ela alcança a posição e a rotação-alvo da mão aos poucos (constantes 18 e 14 por segundo), então fica para trás ao girar e andar. Ajustado depois do primeiro teste: 11 e 9 eram exagerados | Pedido do Gustavo: "inércia" e "movimentação da arma"; depois, "diminuir a força e a distância". Valores ajustáveis |
| 2026-12-16 | Balanço da arma ao andar no chão: sobe e desce 0,25 cm e oscila 0,2 cm (antes 0,5 cm e 0,4 cm; originalmente 1 cm e 0,7 cm); mais rápido ao correr. Só na mão (não no pedestal nem na pausa) | Pedido do Gustavo: "movimentação da arma". Valores iniciais |
| 2026-12-16 | Ajuste final do movimento: balanço ao andar desligado (0); inércia da arma mais rígida (24 e 18 por segundo); WASD com aceleração suavizada (constante 8 por segundo), em vez de velocidade seca | Pedido do Gustavo: "ainda muito movimento em todos os cenários" e "WASD ficou pouco suave" |
| 2026-12-16 | Líquido do tanque: a superfície fica sempre na horizontal do mundo (corte por plano, sem simular fluido). O líquido ocupa a seção inteira do vidro e o plano corta o excesso. Versão final: a malha do líquido (paredes, face de corte e base) é recalculada a cada quadro como o cilindro cortado pelo plano horizontal, sem plano de corte nem disco. Testada em Node: com a ferramenta inclinada, os vértices da superfície ficam no mesmo nível do mundo. Tentativas anteriores (plano de corte, disco, elipse) falharam com a inclinação | Pedido do Gustavo: "líquido mexer conforme ângulo". Visual só; a simulação de água (etapas 5 e 6) é outra coisa. Plano por tanque, ligado em `/weapon` e no jogo |
