# Arquitetura

```
src/
  main.tsx, App.tsx          entrada: rota /os mostra OsPage, rota /3d mostra ThreeDPage; o resto é Canvas 3D + HUD
  game/
    GameCanvas.tsx           Canvas, Physics (Rapier), PointerLockControls (desabilitado quando menu está aberto), efeitos
    store.ts                 useGame (Zustand) juntando as fatias
    slices/                  doors, elevator, items (item na mão, itens soltos, bilhete lido, notebook recebido),
                             day (dia, fase, relógio, sentado; ações da rotina), ui (prompt, toast, mouse travado, modal, fade),
                             console (console aberto, noclip, histórico de comandos),
                             os (perfil do notebook, senha liberada, janelas, foco, minimizar/maximizar, menu Iniciar),
                             menu (tela de menu, história gerada, nome do jogador)
    places.ts                pontos da rotina no mundo (notebooks, cafeteira, cama, mesa do iFood, acordar), seatPose, SCREEN
    routine.ts               fases do dia, CLOCK (velocidades), formatClock, texto e senha do bilhete (atualizável)
    story.ts                 geração procedural da história: 4 níveis (easy, normal, hard, master), vilão, motivos, profissão, etc.
    discovery.ts             cadeia de descobertas: nós com fonte, acesso, conteúdo e chaves; linkNodes liga carta → senha do notebook,
                             e-mail → senha do arquivo, nota → senha do app trancado, foto → data no Maps e, no Mestre, mais senhas e datas
    connections.ts           mapa de conexões: arestas (senha, data, B.O.) e layout em colunas do grafo
    objective.ts             texto do objetivo a partir do estado
    constants.ts             medidas (parede, porta), FLOOR_Y, CAR (cabine), PLAYER (velocidades, voo do noclip, alcance)
    debugParams.ts           parâmetros de URL (?spawn, ?pos, ?yaw, ?pitch, ?shot)
  world/
    World.tsx                junta céu, área externa, espaços, elevador e caixa
    ThreeDPage.tsx           rota /3d: visualizador de assets (Canvas com luz, piso, grade e OrbitControls)
    threeDCatalog.ts         catálogo do /3d: todos os móveis de KINDS + itens, com nome, medidas e distância da câmera
    SpaceView.tsx            desenha um espaço a partir de uma planta (PlanDef)
    plan/                    types, transform (planta → mundo, rotação 90°), buildWalls (paredes com vãos)
    plans/                   apartment, corridor, reception (dados puros)
    parts/                   Solid, Slab (textura opcional), Door + DoorLeaf (madeira ou vidro), DoorFrame, WindowGlass,
                             GlassMaterial, CeilingLight (spot com sombra), Mirror (reflexo real), Hotspot
    plan/trim.ts             batentes (vãos de porta) e rodapés a partir das paredes
    materials/textures.ts    texturas desenhadas em canvas: pisos, chão de fora, fachadas (janelas acesas de noite)
    sky/                     DayNight (céu físico, sol com sombra, luz ambiente, estrelas), Moon, skyState (sol a partir do relógio; skyNow)
    outside/                 layout (dados), Outside, BuildingShell (andares não visitados + pilotis + telhado ROOF), Trees, StreetLamps, City, NightWindows
    furniture/               Part (bloco, quinas arredondadas com `radius`), Cyl, TableBase, Bed, Tables, Seats, Gadgets, Bathroom, Lobby, Furniture (despacho + colisão)
    elevator/                Elevator, ElevatorCar, LandingDoors, CallButton, ElevatorAutoClose
    box/                     DeliveryBox (caixa solta: pegar/abrir), BoxModel, boxSize
    items/                   PlacedItems (caixa, bilhete, iFood soltos), ItemModel + modelos (bilhete, xícara, sacola), wallQuat
    routine/                 Routine: LaptopStation (LaptopModel + LaptopScreen em drei Html), ScreenCursor, PasswordField,
                             CoffeeStation, BedSpot, ClockTicker; labels.ts (o que o E mostra em cada ponto)
  player/                    Player (controlador, modo sentado, teleporte ao acordar, noclip), PlayerBody + bodyLook (corpo), movement, useKeyboard,
                             HeldItem + heldPose, playerBridge (posição, yaw, velocidade)
  interaction/               registry, useInteractable, Interactor (raio + tecla E), decide (o que o E faz), typing (campo focado)
  fx/                        VhsEffects (pós-processamento), ReadyFlag (window.__gameReady / __gameDebug / __gameLook)
  ui/                        Hud, Crosshair, Prompt, Toast, VhsStamp (hora do jogo), Objective, NoteModal, Phone (+ usePhoneKey), Fade, StartOverlay,
                             Console (console de comandos aberto com '),
                             menu/ (Menu, MainMenu, NameEntry, DifficultyScreen, StoryPreview: captura de nome, seleção de dificuldade e preview
                             da história gerada em 2 abas: DiscoveryGraph (Conexões, mapa clicável) e DiscoveryDetails (Detalhes, acordeões);
                             discoveryIcons: ícones e rótulos de fonte/acesso)
  os/                        sistema operacional 640 × 360: OsPage (rota /os), OsScreen, DesktopIcons, Taskbar, StartMenu,
                             WindowFrame + WindowLayer, layout (OS), appMeta (catálogo de apps), useFitScale, route (isOsRoute),
                             apps/ (SheetApp + SheetCell: minigame da planilha; MailGameApp + MailGameReply: minigame de e-mail;
                             CalculatorApp: calculadora;
                             FilesApp, NotesApp, TerminalApp, MailApp, SettingsApp, AppView),
                             data/ (files: sistema de arquivos por perfil; mail: caixas de entrada;
                             sheet: itens, sorteio e regras da planilha; mailGame: modelos de e-mail e respostas sorteados), os.css
  mobile/                    sistema operacional mobile 360 × 640 (rota /mobile): MobilePage (escala), MobileOs (lock/home/switcher/notificações/controle),
                             components/ (StatusBar, LockScreen, HomeScreen, AppFrame, AppSwitcher, NotificationCenter, ControlCenter, HomeIndicator),
                             apps/ (Phone, Messages, Camera, Photos, Maps, Rides, Bank, Settings), data/ (apps, screens), mobile.css
  styles/                    base.css, hud.css, menu.css
```

## Como as peças conversam
- **Menu principal:** ao iniciar, o jogador vê a `NameEntry` (tela de entrada de nome) se o nome não estiver salvo no `localStorage`. Após informar o nome, ele é salvo em `localStorage` e o estado `menuScreen` vai para `'main'`, mostrando o `MainMenu` com opções de novo jogo, continuar (desabilitado) e sair. O botão "Limpar dados" remove o nome salvo e recarrega a página. Enquanto o menu está aberto (`menuScreen !== null`), o `PointerLockControls` não é renderizado, deixando o cursor livre. Ao selecionar a dificuldade e clicar em "Começar", `startGame()` aplica a história gerada (`updateNote`) e fecha o menu (`menuScreen = null`), habilitando os controles. O nome do jogador (`playerName`) é salvo na fatia `menu` e usado no bilhete e nos e-mails de trabalho.
- **Geração procedural:** `generateStory(difficulty)` cria a história com 4 níveis (easy, normal, hard, master) e número crescente de lacunas (2, 5, 9, 14). Sorteia vilão, profissão, motivos, método, cúmplice, pista falsa, localização atual e prova decisiva. A senha do notebook é gerada a partir do lugar da memória (iniciais, primeira+última, iniciais+ano). A história é exibida na `StoryPreview` com destaque em amarelo e negrito nos dados principais. O bilhete gerado usa o nome do jogador na primeira linha.
- **Cadeia de descobertas e conexões:** `generateDiscoveryChain(story)` (em `discovery.ts`) monta os nós por dificuldade e `linkNodes` conecta as chaves: cada nó trancado tem `lockedBy` (quem entrega a chave), `lockKind` (`password`, `date`, `coords`, `clue`), `lockLabel` e o nó de origem recebe `unlocks`; o B.O. recebe `dependsOn` de todos os nós. Senhas (4 dígitos) e datas ficam escritas no conteúdo do nó de origem, sublinhadas. No Mestre, `linkMasterLocks` adiciona mais senhas (agenda, terminal, banco, mensagens, backup, Drive) e uma data (evento → viagens). A `StoryPreview` abre na aba **Conexões** (`DiscoveryGraph`, layout em colunas calculado por `layoutGraph` em `connections.ts`; clicar num nó mostra o que o libera, o que ele libera e as informações reveladas) e tem a aba **Detalhes** (`DiscoveryDetails`, acordeões com localização, como liberar, revelações e conteúdo).
- **Interação:** qualquer objeto chama `useInteractable(ref, { label, use })` (label `null` = não responde agora). O `Interactor` lança um raio do centro da tela (alcance `PLAYER.reach`) e `decide` escolhe: café na mão → tomar; objeto interativo → usar; item na mão → colocar numa superfície horizontal (o bilhete também gruda em parede vertical). `userData.noRay` tira um objeto do raio; `Hotspot` é um alvo invisível (cama). Com modal aberto o E vai para ele (bilhete: guardar; celular: pedir); sentado, E levanta; com input focado ou console aberto o E é ignorado.
- **Console de comandos:** `'` abre o `Console` (libera o pointer lock e some com o `StartOverlay`); `Esc` fecha e `Enter` executa. `noclip` alterna a fatia `console`; no `Player` ele ignora gravidade e `computeColliderMovement` e voa com `flyVelocity`. `noroutine` libera os notebooks a qualquer momento (ignora `phase` em `laptopLabel`). Com o console aberto, andar, E e C ficam desligados.
- **Rotina:** fases `box → coffee → work → order → food → investigate → sleep`, depois o dia seguinte volta em `coffee`. As ações ficam na fatia `day`. O relógio (`ClockTicker` → `tick`) só anda sentado no notebook da fase: 8h→18h em 5 s (trabalho; ao fim levanta sozinho) e 18h→00h em 5 s (investigação). O bilhete abre quando a caixa é posta dentro do apartamento pela primeira vez.
- **Notebooks:** sentado, o `Player` trava a câmera na frente da tela, na distância em que ela ocupa `SCREEN_FILL` (80%) da vista. A tela é HTML 16:9 (640 × 360) num `<Html transform>` da drei; o HUD tem `z-index: 10` para ficar por cima. O mouse move o `ScreenCursor` e o clique é traduzido por `clickAt` (`elementFromPoint` na ponta da seta), porque o mouse real está travado; o `ScreenCursor` também emite `pointerdown/move/up` sintéticos na ponta da seta, para focar e arrastar janelas. A ponta da seta é calculada pelo rect real do cursor no DOM (3/24 do ícone), já com a perspectiva 3D; `closest('button')` cobre cliques em ícones SVG. Como `:hover` não dispara com o mouse travado, `mirrorHoverRules` duplica as regras `:hover` como `.vhover`, aplicada por `setVirtualHover` ao elemento sob a ponta; a roda do mouse rola o ancestral rolável sob a ponta (`scrollAt`). Com `?devmode=1`, `ClickDebug` mostra onde o clique cai. Sentar escolhe o perfil (`work` ou `case`) e abre o `OsScreen`: o de trabalho mostra o desktop limpo direto; o herdado fica na tela de senha até acertar a senha do bilhete (`unlockCase`).
- **Sistema operacional (`/os`):** o `OsScreen` é desenhado em 640 × 360 fixos (`OS` em `os/layout.ts`, barra de tarefas de 30 px). Fora do jogo, a rota `/os` mostra o mesmo desktop escalado para caber na janela (`useFitScale`), com mouse normal; `?perfil=case` abre o perfil herdado. Os apps são registrados em `os/appMeta.ts` (`APP_META`, `APP_ORDER`) e montados em `os/apps/AppView.tsx`; os dados ficam em `os/data/`. `SettingsApp` alterna o perfil e fecha as janelas. Estado das janelas na fatia `os` do Zustand. Os e-mails do perfil `work` usam o nome do jogador (via `getMailbox`) nas saudações.
- **Minigame da planilha (trabalho):** `SheetApp` (`AppId` `sheet`, atalho "Planilha") sorteia 4 linhas (Qtd. 2–6 × Valor unit. 3–9, reais inteiros) vindas em dois pares cuja soma é sempre múltiplo de 10 (ex.: 14+36, 20+40). O jogador preenche os 4 totais e o total geral; `parseTotal` aceita só dígitos, **Conferir**/Enter marca cada célula em verde ou vermelho (`SheetCell`) e **Nova planilha** sorteia outra. Estado local do app, sem fatia nova.
- **Minigame do e-mail (trabalho):** `MailGameApp` (`AppId` `mailgame`, atalho "E-mail game") sorteia 3 e-mails de 8 modelos (reunião adiada, anexo, pedido de compras, pagamento e nota, contato/ramal, reembolso, retirada, prazo de entrega), com nomes, datas, valores e quantidades sorteados. Cada e-mail tem 2 respostas (A e B) em ordem aleatória: uma certa e uma errada (o modelo troca um dado do e-mail). Escolher marca a certa em verde e a errada escolhida em vermelho; **Próximo e-mail** avança e, no fim, **Ver resultado** mostra "X de 3 respostas certas" e **Novos e-mails** sorteia outra rodada. Estado local do app, sem fatia nova.
- **Atalhos do desktop:** `.os-desktop-icons` usa `flex-flow: column wrap` dentro da altura do desktop, então a coluna quebra em uma segunda coluna quando os apps não cabem.
- **Calculadora:** `CalculatorApp` (`AppId` `calculator`, atalho "Calculadora" e botão na barra da Planilha) faz as quatro operações, com `C`, `+/-`, `%` e vírgula/ponto. O mostrador guarda a expressão em cima (`calc-tape`) e o valor atual. Teclado físico: dígitos (fileira e numérico), `+ - * /`, `Enter`/`=`, `Esc`/`Backspace`/`C` limpa; `,` e `.` viram decimal. Estado local do app; arredonda em 10 casas e mostra "Erro" ao dividir por zero.
- **Sistema operacional mobile (`/mobile`):** `MobilePage` escala um shell 360 × 640 e monta o `MobileOs` (lock screen, home screen com grade e dock, alternador de apps, centro de notificações, centro de controle, indicador inferior). Os 8 apps ficam em `mobile/apps/` e são despachados por `AppView`. Estado local, sem fatia no Zustand. Gesto de deslizar desbloqueia e abre os painéis.
- **Elevador:** `sendElevator(floor)` na fatia `elevator` fecha as portas, espera, e se o jogador estiver dentro da cabine pede `playerBridge.teleportBy(dy)`. A viagem é um corte: cabine e jogador mudam de andar juntos. `closeElevator()` fecha as portas sem viajar; `ElevatorAutoClose` fecha quando o jogador chega à segunda porta do corredor (`unit-2`, x ≤ 9). O deslize das portas dura `ELEVATOR_TIMING.slide`.
- **Portas:** corpos cinemáticos girando na dobradiça; estado aberto/fechado em `openDoors`. `locked: true` mostra "Trancada.".
- Para adicionar um móvel: componente em `world/furniture/`, entrada em `KINDS` (`Furniture.tsx`), na planta e no catálogo `world/threeDCatalog.ts` (para ele aparecer na rota `/3d`).
- **Visualizador `/3d`:** `ThreeDPage` desenha um asset por vez num `<Canvas>` próprio (luz, piso, grade e `OrbitControls`: arrastar gira, roda aproxima). A lista vem de `ASSETS` em `threeDCatalog.ts`, em dois grupos (móveis e itens). Cada asset é o mesmo componente do jogo, com as medidas da planta; cafeteira e notebook têm `offsetY` de −0,75 porque são feitos para ficar em cima da mesa (y = 0,75).

## Luz, sombra e espelhos
- **Céu:** `skyAt(minutes)` dá a direção do sol (+x leste, −z norte; o sol passa pelo norte) e as cores. Como o relógio só anda no notebook, o dia passa durante o trabalho e a noite na investigação. `skyNow` é lido por postes, fachadas e lua.
- **Sombras:** sol (mapa 2048 cobrindo o prédio) e cada luminária (spot 512). A sombra de uma luminária só é refeita com o jogador a menos de 8 m (`shadow.autoUpdate = false`). Vidros não fazem sombra (o sol entra). Peças novas: `castShadow`/`receiveShadow` (o `Part` já faz).
- **Bias de sombra:** sol e luminárias usam `bias = 0` e `normalBias` pequeno (o mapa grava as faces de trás das caixas). Bias negativo ou `near` muito perto da lâmpada fazem a luz vazar nas quinas parede/teto/piso, inclusive do cômodo vizinho. Teto que deve barrar o sol precisa de `castShadow` (ex.: cabine do elevador). O `ROOF` em `outside/layout.ts` é uma laje única sobre todo o topo do prédio, com beiral de 0,6 m, que fecha o vão do elevador e as emendas das lajes.
- **Corpo do jogador:** fica na camada `PLAYER_LAYER` (1). A câmera não vê essa camada; a câmera dos espelhos e as câmeras de sombra a habilitam.
- **Espelhos:** `Mirror` usa o `Reflector` do three e redesenha a cena; só renderiza com `enabled` (`useGame`). Banheiro: espelho da pia ligado com a porta do banheiro aberta (`openDoors['apt-bathroom']`); elevador: ligado com as portas abertas e só desliga quando o deslize termina. A moldura do espelho do banheiro encosta na face da parede (`WALL_T/2`); a pia fica a 1 cm dela.
