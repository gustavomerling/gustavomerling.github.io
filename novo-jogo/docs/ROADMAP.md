# Roadmap do MVP

Desenvolvimento em etapas pequenas. Cada etapa é validada pelo Gustavo antes da próxima.

| # | Etapa | Status |
| - | ----- | ------ |
| 1 | Base do projeto com hello world. Política de cache no Vite para não precisar desligar e reiniciar o servidor. | Feito |
| 1.5 | Verificação no servidor Vite já rodando na máquina do Gustavo (localhost dele). | Feito |
| 2 | Cena vazia com chão em grid e movimento WASD + mouse, com pointer lock. | Feito |
| 3 | Modelo 3D da arma do jogo (a ferramenta de fluido). | Feito |
| 3.1 | Visualizador `/weapon` interativo: clicar em bico, armazenamento, chaves, knobs, gatilho e botões, com destaque no hover, rotações e LEDs. Bico e armazenamento giram, se separam, encaixam e giram. | Feito |
| 3.2 | Saídas de ar da arma: 14 riscos pretos rentes ao corpo em cada lateral e no topo, sem relevo. | Feito |
| 3.3 | Sistema básico na tela LCD: tela inicial com 4 apps, barra de status com a hora, toque para abrir e "< HOME" para voltar. App Clock com a hora; os demais mostram "em breve". | Feito |
| 3.3a | Menu do jogo na tela LCD (tela inicial): Pause/Resume, Level, Options (som, voz da narradora), Credits e Apps (leva ao sistema atual). Knob 1 avança a seleção; botão 1 seleciona; botão 2 volta; botão 3 pausa/retoma. Toque também funciona. | Feito |
| 3.4 | Calculadora na tela LCD (toque nos botões). | Feito |
| 3.4a | Controle direcional (setas + OK) no lugar dos 3 botões da arma: a tela inteira passa a ser navegável só por ele. | Feito |
| 3.5 | Email na tela LCD (lista de mensagens e leitura). | Feito |
| 3.6 | Dashboard na tela LCD (indicadores e gráfico de barras, mock). | Feito |
| 4 | Juntar arma e jogador: o jogo começa com a arma no pedestal, de frente para a câmera; clicar em Play no LCD (com o cursor) leva a arma para a mão, acompanhando a câmera. | Feito |
| 4a | Controles da arma em jogo: Esc pausa (a arma vai para a frente da câmera, LCD com Resume, que traz a arma de volta como o Play); Tab segurado mostra a lateral esquerda perto da câmera, com cursor livre; clique nos controles físicos (setas, OK, knobs e chaves) aciona a tela e move knobs/chaves. | Feito |
| 4b | Ajustes de movimento: inércia da arma na mão, balanço ao andar, suavidade do olhar e nível do líquido no tanque na horizontal (visual). | Feito |
| 5 | Piscina de água: o jogador pode andar dentro e o líquido se mexe. | Removida |
| 6a | Sugar água: segurar o botão esquerdo com a ferramenta na mão, mirando na piscina (até 6 m), enche o tanque até o topo. Gatilho puxa enquanto suga. Crosshair no centro da tela. A piscina ainda não baixa. | Removida |
| 6b | Jogar água: soltar a água do tanque na direção mirada. | Removida |
| 6c | Água da piscina diminui com o que foi sugado (fonte de verdade do volume). | Removida |
| 6d | Jato colide com o chão: a gota quica uma vez no chão seco (perdendo energia) e some em seguida, como respingo. Na água da piscina a gota para e some, como antes. | Removida |
| 6e | Piscina feita de bolinhas (em vez da superfície contínua): cada gota jogada vira uma bolinha física que fica no jogo e se acumula na piscina. Sem mudar o volume ainda (isso é a 6c). Controles trocados: sugar com o direito, jogar com o esquerdo. Shader de água removido. | Removida |
| 6g | Piscina inicial cheia de bolinhas (forma a definir: camada no fundo ou até o nível da água). Substituída pela 6h1. | Removida |
| 6f | Sugar com animação: ao segurar o botão direito, partículas da piscina voam até o bico da ferramenta e entram no tanque. Depende da 6e. | Removida |
| 6h1 | Água de verdade (SPH, simulação de partículas em JS, sem dependência nova): a piscina tem água de partículas que assenta no nível. Substitui as 100 bolinhas iniciais. Ainda sem interação com o jogador nem com a ferramenta. | Removida |
| 6h2 | Jogador interage com a água: colide e afunda na piscina, sem travar. Substitui a colisão com bolinhas. | Removida |
| 6h3 | Sugar tira água da piscina e o volume da piscina diminui (substitui a 6c). | Removida |
| 6h4 | Jogar devolve água à piscina, com a mesma física das partículas (o jato deixa de ser bolinhas). | Removida |
| 7a | Gelatina azul (softbody, shape matching em JS): esfera que cai no chão, treme e colide com o jogador (ele não atravessa e a empurra). Sem interação com a ferramenta. | Feito |
| 7b | Gelatina com a ferramenta: botão direito puxa a gelatina pela mira até a arma, que a guarda (some); botão esquerdo dispara a gelatina guardada pelo bico. | Feito |
| 7c | Visual da gelatina e da arma: gelatina translúcida com brilho de goo; com goo guardada, o líquido do tanque sobe e fica azul (goo). Sem mudar sugar nem arremesso. | Feito |
| 7d | Sugar e arremesso com leitura visual: fio de goo ligando a gelatina ao bico enquanto é puxada, e deformação da gelatina ao ser disparada. Depende da 7c. | Pendente |

## Notas

- Este roadmap descreve o **MVP** (ver `GDD.md`, seção 9).
- Cada etapa é uma unidade de trabalho: implementar, testar, validar com o Gustavo, depois seguir.
- A etapa 1.5 existe porque o servidor Vite do Gustavo é o único em execução; os testes e as capturas são feitos sobre ele.
- Após a etapa 1, o servidor Vite do Gustavo fica sempre aberto. O cache do Vite deve permitir ver as mudanças sem reiniciá-lo.
- Porta do servidor: 5173 (padrão do Vite).
