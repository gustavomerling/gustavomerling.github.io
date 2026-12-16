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
- Usar a ferramenta na mão (ver seção 4).

- **Plataforma de controle:** teclado e mouse (WASD e mouse para mirar, estilo FPS).
- _Mapeamento exato das teclas, sensibilidade do mouse e gamepad (se houver): a definir._

## 4. Mecânicas principais

- **Mecânica central:** puzzles com goos, gelatinas e softbodies (materiais moles/viscosos). A água e a piscina foram removidas do jogo (ver `DECISOES.md`).
- _Aparência e simulação dos materiais (partículas, malhas deformáveis etc.): a definir._
- **Interação:** o jogador usa a ferramenta na mão para manipular os materiais.
- **Ferramenta — MVP:** _a definir_ (por enquanto só o modelo da ferramenta fica em mão; as funções de sugar/jogar água saíram junto com a água).
- **Ferramenta — evoluções planejadas (fora do MVP):** _a definir._

### Objetivo típico de uma sala

- **Encher um recipiente:** levar uma quantidade de material (goo/gelatina) até um alvo (copo, tanque, plataforma).
- _Objetivos possíveis com goos, gelatinas e softbodies (abrir caminhos, prender/empurrar, ativar algo): a definir._

## 5. Loop de jogo

- **Combate:** inimigos simples, pontuais, com comportamento básico.
- **Ferramenta contra inimigos:** _a definir_ (antes previa-se que alguns reagiam à água; a água saiu).
- _Tipos de inimigo e quais reagem aos materiais: a definir._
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

- Goos, gelatinas e softbodies como materiais de puzzle (a piscina e a água foram removidas).
- Ativadores (botões / interruptores) que controlam:
  - Portas e passagens.
  - Plataformas móveis.
  - Progresso: marcar a conclusão de um passo ou liberar a próxima sala.
- Ferramenta na mão do jogador (função do MVP ainda a definir).
- Jogador (andar, pular, correr, agachar, pegar e carregar objetos).
- _Outros itens do sandbox ("etc."): a listar._

## 10. Fora de escopo

_A definir._

## 11. Perguntas em aberto

- Nome do jogo (ainda não definido; usando `novo-jogo` como provisório).
- Papel exato da narradora (guia, provocadora, comentarista).
- Implementação da voz da narradora (Web Speech API ou áudio pré-gerado).
- Como simular goos, gelatinas e softbodies (partículas, malhas deformáveis, física própria ou Rapier).
- Como a ferramenta na mão manipula os materiais (função do MVP).
- Tipos de inimigo, quais reagem aos materiais e como enfrentar os demais.
- Mapeamento exato das teclas, sensibilidade do mouse e se haverá gamepad.
- Itens do sandbox além dos já listados ("etc.").
- Paleta, iluminação, áudio e música.
- Quantidade de salas e o que acontece no final.
