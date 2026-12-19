# Arquitetura

```
src/
  main.tsx, App.tsx          entrada: Canvas 3D + HUD
  game/
    GameCanvas.tsx           Canvas, Physics (Rapier), PointerLockControls, efeitos
    store.ts                 useGame (Zustand) juntando as fatias
    slices/                  doors, elevator, items (item na mão, itens soltos, bilhete lido, notebook recebido),
                             day (dia, fase, relógio, sentado; ações da rotina), ui (prompt, toast, mouse travado, modal, fade)
    places.ts                pontos da rotina no mundo (notebooks, cafeteira, cama, mesa do iFood, acordar), seatPose, SCREEN
    routine.ts               fases do dia, CLOCK (velocidades), formatClock, texto e senha do bilhete
    objective.ts             texto do objetivo a partir do estado
    constants.ts             medidas (parede, porta), FLOOR_Y, CAR (cabine), PLAYER (velocidades, alcance)
    debugParams.ts           parâmetros de URL (?spawn, ?pos, ?yaw, ?pitch, ?shot)
  world/
    World.tsx                junta os espaços, elevador e caixa
    SpaceView.tsx            desenha um espaço a partir de uma planta (PlanDef)
    plan/                    types, transform (planta → mundo, rotação 90°), buildWalls (paredes com vãos)
    plans/                   apartment, corridor, reception (dados puros)
    parts/                   Solid, Slab, Door, WindowGlass, CeilingLight
    furniture/               Part (bloco), TableBase, Bed, Tables, Seats, Gadgets, Bathroom, Lobby, Furniture (despacho + colisão)
    elevator/                Elevator, ElevatorCar, LandingDoors, CallButton
    box/                     DeliveryBox (caixa solta: pegar/abrir), BoxModel, boxSize
    items/                   PlacedItems (caixa, bilhete, iFood soltos), ItemModel + modelos (bilhete, xícara, sacola), wallQuat
    routine/                 Routine: LaptopStation (LaptopModel + LaptopScreen em drei Html), ScreenCursor, PasswordField,
                             CoffeeStation, BedSpot, ClockTicker; labels.ts (o que o E mostra em cada ponto)
  player/                    Player (controlador, modo sentado, teleporte ao acordar), movement, useKeyboard, HeldItem + heldPose, playerBridge
  interaction/               registry, useInteractable, Interactor (raio + tecla E), decide (o que o E faz), typing (campo focado)
  fx/                        VhsEffects (pós-processamento), ReadyFlag (window.__gameReady / __gameDebug / __gameLook)
  ui/                        Hud, Crosshair, Prompt, Toast, VhsStamp (hora do jogo), Objective, NoteModal, Phone (+ usePhoneKey), Fade, StartOverlay
  styles/                    base.css, hud.css
```

## Como as peças conversam
- **Interação:** qualquer objeto chama `useInteractable(ref, { label, use })` (label `null` = não responde agora). O `Interactor` lança um raio do centro da tela (alcance `PLAYER.reach`) e `decide` escolhe: café na mão → tomar; objeto interativo → usar; item na mão → colocar numa superfície horizontal (o bilhete também gruda em parede vertical). `userData.noRay` tira um objeto do raio; `Hotspot` é um alvo invisível (cama). Com modal aberto o E vai para ele (bilhete: guardar; celular: pedir); sentado, E levanta; com input focado o E é ignorado.
- **Rotina:** fases `box → coffee → work → order → food → investigate → sleep`, depois o dia seguinte volta em `coffee`. As ações ficam na fatia `day`. O relógio (`ClockTicker` → `tick`) só anda sentado no notebook da fase: 8h→18h em 5 s (trabalho; ao fim levanta sozinho) e 18h→00h em 5 s (investigação). O bilhete abre quando a caixa é posta dentro do apartamento pela primeira vez.
- **Notebooks:** sentado, o `Player` trava a câmera na frente da tela, na distância em que ela ocupa `SCREEN_FILL` (80%) da vista. A tela é HTML 16:9 (640 × 360) num `<Html transform>` da drei; o HUD tem `z-index: 10` para ficar por cima. O mouse move o `ScreenCursor` e o clique é traduzido por `clickAt` (`elementFromPoint` na ponta da seta), porque o mouse real está travado.
- **Elevador:** `sendElevator(floor)` na fatia `elevator` fecha as portas, espera, e se o jogador estiver dentro da cabine pede `playerBridge.teleportBy(dy)`. A viagem é um corte: cabine e jogador mudam de andar juntos.
- **Portas:** corpos cinemáticos girando na dobradiça; estado aberto/fechado em `openDoors`. `locked: true` mostra "Trancada.".
- Para adicionar um móvel: componente em `world/furniture/`, entrada em `KINDS` (`Furniture.tsx`) e na planta.
