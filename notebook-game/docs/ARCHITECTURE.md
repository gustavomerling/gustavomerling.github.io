# Arquitetura

```
src/
  main.tsx, App.tsx          entrada: Canvas 3D + HUD
  game/
    GameCanvas.tsx           Canvas, Physics (Rapier), PointerLockControls, efeitos
    store.ts                 useGame (Zustand) juntando as fatias
    slices/                  doors (portas abertas), elevator (andar, portas, viagem), box (caixa), ui (prompt, toast, mouse travado)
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
    box/                     DeliveryBox (no chão), BoxModel, boxSize
  player/                    Player (controlador de personagem), movement, useKeyboard, HeldBox, playerBridge
  interaction/               registry (Map uuid → Interactable), useInteractable, Interactor (raio + tecla E)
  fx/                        VhsEffects (pós-processamento), ReadyFlag (window.__gameReady / __gameDebug / __gameLook)
  ui/                        Hud, Crosshair, Prompt, Toast, VhsStamp, StartOverlay
  styles/                    base.css, hud.css
```

## Como as peças conversam
- **Interação:** qualquer objeto chama `useInteractable(ref, { label, use })`. O `Interactor` lança um raio do centro da tela (alcance `PLAYER.reach`), sobe pelos pais do objeto atingido até achar um interativo, publica `prompt` no store e executa `use` no E. Com a caixa na mão, uma superfície horizontal vira "Colocar a caixa". `userData.noRay` tira um objeto do raio.
- **Elevador:** `sendElevator(floor)` na fatia `elevator` fecha as portas, espera, e se o jogador estiver dentro da cabine pede `playerBridge.teleportBy(dy)`. A viagem é um corte: cabine e jogador mudam de andar juntos.
- **Portas:** corpos cinemáticos girando na dobradiça; estado aberto/fechado em `openDoors`. `locked: true` mostra "Trancada.".
- Para adicionar um móvel: componente em `world/furniture/`, entrada em `KINDS` (`Furniture.tsx`) e na planta.
