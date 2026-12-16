# Game Design Document

> Documento vivo. Cada seção é preenchida conforme as respostas do Gustavo são registradas.

## 1. Conceito

_A definir._

## 2. Gênero e referências

- **Gênero:** puzzle em primeira pessoa, ficção científica, estilo Portal.
- **Sensação desejada:** esperto e criativo. O jogador descobre soluções inteligentes e únicas.
- **Referências:** Portal, Entropy Centre, QUBE, The Turing Test.

## 3. Jogador e controles

Ações do jogador:

- Andar, pular, correr e agachar.
- Pegar e carregar objetos.
- Ativar botões e interruptores.
- Usar a ferramenta de fluido (ver seção 4).

- **Plataforma de controle:** teclado e mouse (WASD e mouse para mirar, estilo FPS).
- _Mapeamento exato das teclas, sensibilidade do mouse e gamepad (se houver): a definir._

## 4. Mecânicas principais

- **Mecânica central:** puzzles com fluidos. Água, líquidos, gelatinas e vapor.
- **Aparência da água:** partículas que se juntam, formando massas contínuas. Referência visual: exemplo `webgl_marchingcubes` do Three.js (superfície gerada por marching cubes a partir de um campo tipo metaball).
- _Como a simulação roda (partículas próprias, já que o Rapier não simula fluidos): a definir._
- **Interação:** o jogador usa uma ferramenta na mão para criar, mover ou transformar fluidos.
- **Ferramenta — MVP:** suga água e joga água.
- **Ferramenta — evoluções planejadas (fora do MVP):**
  1. Sugar água e evaporar, depois jogar vapor.
  2. Sugar vapor e condensar em gelo.
- _Como alternar entre funções, se houver mais de uma: a definir._

### Objetivo típico de uma sala

- **Encher um recipiente:** levar uma quantidade de água até um alvo (copo, tanque, plataforma).
- _Outros objetivos possíveis (apagar/molhar alvos, criar caminhos): a definir._

## 5. Loop de jogo

- **Combate:** inimigos simples, pontuais, com comportamento básico.
- **Ferramenta contra inimigos:** serve contra alguns inimigos (por exemplo, os que reagem à água). Não é a solução para todos.
- _Tipos de inimigo e quais reagem à água: a definir._
- _Loop de jogo em detalhe (resolver sala → avançar): a definir._

## 6. Mundo, cenário e física

_A definir._

## 7. Progressão, objetivos e narrativa

### Narrativa

- **Narradora:** uma IA que narra o jogo. _Papel exato (guia, provocadora, comentarista): a definir._
- **Voz:** texto para voz. Aceita-se voz robótica.
- **Opções de implementação (a decidir):**
  - Web Speech API do navegador (prototipagem, sem arquivos, voz varia por sistema).
  - Áudio pré-gerado por serviço de TTS (voz fixa, mais natural, exige regerar a cada mudança de texto).
  - Recomendação inicial: Web Speech API no protótipo.

### Progressão e objetivos

- **Estrutura:** sequência de salas. Cada sala leva à próxima, com um fim no final.
- **Abertura:** tutorial guiado, que ensina controles e a ferramenta passo a passo antes de liberar tudo. _Quem guia o tutorial (narradora ou outro): a definir._
- _Quantidade de salas e onde fica o final: a definir (ver seção 9 para o MVP)._

## 8. Estilo visual e áudio

- **Visual:** realista e clean, ambiente de laboratório (referência: Portal).
- _Paleta, iluminação, áudio e música: a definir._

## 9. Escopo da primeira versão (MVP)

Um **sandbox** contendo:

- Uma piscina, que é fonte e destino de água conforme o puzzle.
- Ativadores (botões / interruptores) que controlam:
  - Portas e passagens.
  - Canos e válvulas (fluxo de água).
  - Plataformas móveis.
  - Progresso: marcar a conclusão de um passo ou liberar a próxima sala.
- Água (ferramenta de fluido: sugar e jogar).
- Jogador (andar, pular, correr, agachar, pegar e carregar objetos).
- Arma: é a própria ferramenta de fluido (sugar e jogar água). Não há outra arma no MVP.
- _Outros itens do sandbox ("etc."): a listar._

## 10. Fora de escopo

_A definir._

## 11. Perguntas em aberto

- Nome do jogo (ainda não definido; usando `novo-jogo` como provisório).
- Papel exato da narradora (guia, provocadora, comentarista).
- Implementação da voz da narradora (Web Speech API ou áudio pré-gerado).
- Como alternar funções da ferramenta, se houver mais de uma.
- Simulação da água: partículas próprias ou outra abordagem (o Rapier não simula fluidos).
- Tipos de inimigo, quais reagem à água e como enfrentar os demais.
- Mapeamento exato das teclas, sensibilidade do mouse e se haverá gamepad.
- Itens do sandbox além dos já listados ("etc.").
- Paleta, iluminação, áudio e música.
- Quantidade de salas e o que acontece no final.
