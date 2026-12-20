# Architecture

```
src/
  main.tsx, App.tsx          entry: route /os shows OsPage, route /3d shows ThreeDPage; the rest is 3D Canvas + HUD
  game/
    GameCanvas.tsx           Canvas, Physics (Rapier), PointerLockControls (disabled when menu is open), effects
    store.ts                 useGame (Zustand) joining the slices
    slices/                  doors, elevator, items (item in hand, loose items, note read, notebook received),
                             day (day, phase, clock, seated; routine actions), ui (prompt, toast, mouse locked, modal, fade),
                             console (console open, noclip, command history),
                             os (notebook profile, password unlocked, windows, focus, minimize/maximize, Start menu),
                             menu (menu screen, generated story, player name)
    places.ts                routine points in the world (notebooks, coffee machine, bed, iFood table, wake up), seatPose, SCREEN
    routine.ts               day phases, CLOCK (speeds), formatClock, note text and password (updatable)
    story.ts                 procedural story generation: 4 levels (easy, normal, hard, master), villain, motives, profession, etc.
    discovery.ts             discovery chain: nodes with source, access, content and keys; linkNodes connects letter → notebook password,
                             email → file password, note → locked app password, photo → date in Maps and, on Master, more passwords and dates
    connections.ts           connection map: edges (password, date, BO) and column layout of the graph
    objective.ts             objective text from state
    constants.ts             measurements (wall, door), FLOOR_Y, CAR (cabin), PLAYER (speeds, noclip flight, reach)
    debugParams.ts           URL parameters (?spawn, ?pos, ?yaw, ?pitch, ?shot)
  world/
    World.tsx                joins sky, outdoor area, spaces, elevator and box
    ThreeDPage.tsx           route /3d: asset viewer (Canvas with light, floor, grid and OrbitControls)
    threeDCatalog.ts         /3d catalog: all furniture from KINDS + items, with name, measurements and camera distance
    SpaceView.tsx            draws a space from a plan (PlanDef)
    plan/                    types, transform (plan → world, 90° rotation), buildWalls (walls with openings)
    plans/                   apartment, corridor, reception (pure data)
    parts/                   Solid, Slab (optional texture), Door + DoorLeaf (wood or glass), DoorFrame, WindowGlass,
                             GlassMaterial, CeilingLight (spot with shadow), Mirror (real reflection), Hotspot
    plan/trim.ts             frames (door openings) and baseboards from walls
    materials/textures.ts    textures drawn on canvas: floors, outdoor ground, facades (windows lit at night)
    sky/                     DayNight (physical sky, sun with shadow, ambient light, stars), Moon, skyState (sun from clock; skyNow)
    outside/                 layout (data), Outside, BuildingShell (unvisited floors + pilotis + ROOF roof), Trees, StreetLamps, City, NightWindows
    furniture/               Part (block, rounded corners with `radius`), Cyl, TableBase, Bed, Tables, Seats, Gadgets, Bathroom, Lobby, Furniture (dispatch + collision)
    elevator/                Elevator, ElevatorCar, LandingDoors, CallButton, ElevatorAutoClose
    box/                     DeliveryBox (loose box: pick up/open), BoxModel, boxSize
    items/                   PlacedItems (loose box, note, iFood), ItemModel + models (note, cup, bag), wallQuat
    routine/                 Routine: LaptopStation (LaptopModel + LaptopScreen in drei Html), ScreenCursor, PasswordField,
                             CoffeeStation, BedSpot, ClockTicker; labels.ts (what E shows at each point)
  player/                    Player (controller, seated mode, teleport on wake, noclip), PlayerBody + bodyLook (body), movement, useKeyboard,
                             HeldItem + heldPose, playerBridge (position, yaw, speed)
  interaction/               registry, useInteractable, Interactor (ray + E key), decide (what E does), typing (focused field)
  fx/                        VhsEffects (post-processing), ReadyFlag (window.__gameReady / __gameDebug / __gameLook)
  ui/                        Hud, Crosshair, Prompt, Toast, VhsStamp (game time), Objective, NoteModal, Phone (+ usePhoneKey), Fade, StartOverlay,
                             Console (command console opened with '),
                             menu/ (Menu, MainMenu, NameEntry, DifficultyScreen, StoryPreview: name capture, difficulty selection and preview
                             of the generated story in 2 tabs: DiscoveryGraph (Connections, clickable map) and DiscoveryDetails (Details, accordions);
                             discoveryIcons: icons and labels of source/access)
  os/                        operating system 640 × 360: OsPage (route /os), OsScreen, DesktopIcons, Taskbar, StartMenu,
                             WindowFrame + WindowLayer, layout (OS), appMeta (app catalog), useFitScale, route (isOsRoute),
                             apps/ (SheetApp + SheetCell: spreadsheet minigame; MailGameApp + MailGameReply: email minigame;
                             CalculatorApp: calculator;
                             FilesApp, NotesApp, TerminalApp, MailApp, SettingsApp, AppView),
                             data/ (files: file system per profile; mail: inboxes;
                             sheet: items, draw and spreadsheet rules; mailGame: email models and drawn replies), os.css
  mobile/                    mobile operating system 360 × 640 (route /mobile): MobilePage (scale), MobileOs (lock/home/switcher/notifications/control),
                             components/ (StatusBar, LockScreen, HomeScreen, AppFrame, AppSwitcher, NotificationCenter, ControlCenter, HomeIndicator),
                             apps/ (Phone, Messages, Camera, Photos, Maps, Rides, Bank, Settings), data/ (apps, screens), mobile.css
  styles/                    base.css, hud.css, menu.css
```

## How the pieces talk
- **Main menu:** on start, the player sees `NameEntry` (name entry screen) if the name is not saved in `localStorage`. After entering the name, it is saved in `localStorage` and the `menuScreen` state goes to `'main'`, showing `MainMenu` with options for new game, continue (disabled) and quit. The "Clear data" button removes the saved name and reloads the page. While the menu is open (`menuScreen !== null`), `PointerLockControls` is not rendered, leaving the cursor free. On selecting the difficulty and clicking "Start", `startGame()` applies the generated story (`updateNote`) and closes the menu (`menuScreen = null`), enabling the controls. The player name (`playerName`) is saved in the `menu` slice and used in the note and work emails.
- **Procedural generation:** `generateStory(difficulty)` creates the story with 4 levels (easy, normal, hard, master) and a growing number of gaps (2, 5, 9, 14). Draws villain, profession, motives, method, accomplice, false clue, current location and decisive proof. The notebook password is generated from the memory place (initials, first+last, initials+year). The story is shown in `StoryPreview` with yellow highlight and bold on the main data. The generated note uses the player name on the first line.
- **Discovery chain and connections:** `generateDiscoveryChain(story)` (in `discovery.ts`) builds the nodes per difficulty and `linkNodes` connects the keys: each locked node has `lockedBy` (who delivers the key), `lockKind` (`password`, `date`, `coords`, `clue`), `lockLabel` and the origin node gets `unlocks`; the BO gets `dependsOn` from all nodes. Passwords (4 digits) and dates are written in the content of the origin node, underlined. On Master, `linkMasterLocks` adds more passwords (schedule, terminal, bank, messages, backup, Drive) and a date (event → trips). `StoryPreview` opens on the **Connections** tab (`DiscoveryGraph`, column layout computed by `layoutGraph` in `connections.ts`; clicking a node shows what unlocks it, what it unlocks and the revealed info) and has the **Details** tab (`DiscoveryDetails`, accordions with location, how to unlock, revelations and content).
- **Interaction:** any object calls `useInteractable(ref, { label, use })` (label `null` = does not respond now). `Interactor` casts a ray from the center of the screen (reach `PLAYER.reach`) and `decide` chooses: coffee in hand → drink; interactive object → use; item in hand → place on a horizontal surface (the note also sticks to a vertical wall). `userData.noRay` removes an object from the ray; `Hotspot` is an invisible target (bed). With a modal open, E goes to it (note: store; phone: order); seated, E stands up; with input focused or console open, E is ignored.
- **Command console:** `'` opens the `Console` (frees the pointer lock and removes `StartOverlay`); `Esc` closes and `Enter` runs. `noclip` toggles the `console` slice; in `Player` it ignores gravity and `computeColliderMovement` and flies with `flyVelocity`. `noroutine` unlocks the notebooks at any time (ignores `phase` in `laptopLabel`). With the console open, walking, E and C are disabled.
- **Routine:** phases `box → coffee → work → order → food → investigate → sleep`, then the next day returns to `coffee`. The actions live in the `day` slice. The clock (`ClockTicker` → `tick`) only advances while seated at the notebook of the phase: 8h→18h in 5 s (work; stands up on its own at the end) and 18h→00h in 5 s (investigation). The note opens when the box is placed inside the apartment for the first time.
- **Notebooks:** seated, `Player` locks the camera in front of the screen, at the distance where it occupies `SCREEN_FILL` (80%) of the view. The screen is HTML 16:9 (640 × 360) in a drei `<Html transform>`; the HUD has `z-index: 10` to stay on top. The mouse moves `ScreenCursor` and the click is translated by `clickAt` (`elementFromPoint` at the arrow tip), because the real mouse is locked; `ScreenCursor` also emits synthetic `pointerdown/move/up` at the arrow tip, to focus and drag windows. The arrow tip is computed from the real rect of the cursor in the DOM (3/24 of the icon), already with the 3D perspective; `closest('button')` covers clicks on SVG icons. Since `:hover` does not fire with the mouse locked, `mirrorHoverRules` duplicates the `:hover` rules as `.vhover`, applied by `setVirtualHover` to the element under the tip; the mouse wheel scrolls the scrollable ancestor under the tip (`scrollAt`). With `?devmode=1`, `ClickDebug` shows where the click lands. Sitting chooses the profile (`work` or `case`) and opens `OsScreen`: work shows the clean desktop right away; inherited stays on the password screen until the note password is right (`unlockCase`).
- **Operating system (`/os`):** `OsScreen` is drawn at fixed 640 × 360 (`OS` in `os/layout.ts`, 30 px taskbar). Outside the game, route `/os` shows the same desktop scaled to fit the window (`useFitScale`), with a normal mouse; `?profile=case` opens the inherited profile. Apps are registered in `os/appMeta.ts` (`APP_META`, `APP_ORDER`) and mounted in `os/apps/AppView.tsx`; data lives in `os/data/`. `SettingsApp` switches the profile and closes the windows. Window state in the `os` slice of Zustand. The emails of the `work` profile use the player name (via `getMailbox`) in the greetings.
- **Spreadsheet minigame (work):** `SheetApp` (`AppId` `sheet`, shortcut "Spreadsheet") draws 4 rows (Qty. 2-6 × Unit value 3-9, whole reais) coming in two pairs whose sum is always a multiple of 10 (e.g.: 14+36, 20+40). The player fills the 4 totals and the grand total; `parseTotal` accepts only digits, **Check**/Enter marks each cell green or red (`SheetCell`) and **New spreadsheet** draws another. Local app state, no new slice.
- **Email minigame (work):** `MailGameApp` (`AppId` `mailgame`, shortcut "Email game") draws 3 emails from 8 models (postponed meeting, attachment, purchase request, payment and invoice, contact/extension, refund, pickup, delivery deadline), with drawn names, dates, values and quantities. Each email has 2 replies (A and B) in random order: one right and one wrong (the model swaps one datum of the email). Choosing marks the right one green and the chosen wrong one red; **Next email** advances and, at the end, **See result** shows "X of 3 correct replies" and **New emails** draws another round. Local app state, no new slice.
- **Desktop shortcuts:** `.os-desktop-icons` uses `flex-flow: column wrap` inside the desktop height, so the column wraps into a second column when the apps do not fit.
- **Calculator:** `CalculatorApp` (`AppId` `calculator`, shortcut "Calculator" and button on the Spreadsheet bar) does the four operations, with `C`, `+/-`, `%` and comma/dot. The display keeps the expression on top (`calc-tape`) and the current value. Physical keyboard: digits (row and numeric), `+ - * /`, `Enter`/`=`, `Esc`/`Backspace`/`C` clears; `,` and `.` become decimal. Local app state; rounds to 10 places and shows "Error" when dividing by zero.
- **Mobile operating system (`/mobile`):** `MobilePage` scales a 360 × 640 shell and mounts `MobileOs` (lock screen, home screen with grid and dock, app switcher, notification center, control center, bottom indicator). The 8 apps live in `mobile/apps/` and are dispatched by `AppView`. Local state, no slice in Zustand. Swipe gestures unlock and open the panels.
- **Elevator:** `sendElevator(floor)` in the `elevator` slice closes the doors, waits, and if the player is inside the cabin calls `playerBridge.teleportBy(dy)`. The trip is a cut: cabin and player change floor together. `closeElevator()` closes the doors without traveling; `ElevatorAutoClose` closes when the player reaches the second corridor door (`unit-2`, x ≤ 9). The door slide lasts `ELEVATOR_TIMING.slide`.
- **Doors:** kinematic bodies rotating on the hinge; open/closed state in `openDoors`. `locked: true` shows "Locked.".
- To add furniture: component in `world/furniture/`, entry in `KINDS` (`Furniture.tsx`), in the plan and in the catalog `world/threeDCatalog.ts` (so it shows up on route `/3d`).
- **Viewer `/3d`:** `ThreeDPage` draws one asset at a time in its own `<Canvas>` (light, floor, grid and `OrbitControls`: drag rotates, wheel zooms). The list comes from `ASSETS` in `threeDCatalog.ts`, in two groups (furniture and items). Each asset is the same component as in the game, with the plan measurements; coffee machine and notebook have `offsetY` of -0.75 because they are made to sit on the table (y = 0.75).

## Light, shadow and mirrors
- **Sky:** `skyAt(minutes)` gives the sun direction (+x east, -z north; the sun passes through the north) and the colors. Since the clock only advances on the notebook, the day passes during work and the night during investigation. `skyNow` is read by lamps, facades and moon.
- **Shadows:** sun (2048 map covering the building) and each lamp (512 spot). A lamp's shadow is only rebuilt with the player within 8 m (`shadow.autoUpdate = false`). Glass casts no shadow (the sun enters). New pieces: `castShadow`/`receiveShadow` (`Part` already does).
- **Shadow bias:** sun and lamps use `bias = 0` and a small `normalBias` (the map records the back faces of the boxes). Negative bias or `near` too close to the lamp make light leak on the wall/ceiling/floor corners, including from the neighbor room. A ceiling that must block the sun needs `castShadow` (e.g.: elevator cabin). The `ROOF` in `outside/layout.ts` is a single slab over the whole top of the building, with 0.6 m eaves, that closes the elevator shaft and the slab joints.
- **Player body:** lives on layer `PLAYER_LAYER` (1). The camera does not see that layer; the mirror cameras and shadow cameras enable it.
- **Mirrors:** `Mirror` uses three's `Reflector` and redraws the scene; it only renders with `enabled` (`useGame`). Bathroom: sink mirror on with the bathroom door open (`openDoors['apt-bathroom']`); elevator: on with the doors open and only turns off when the slide ends. The bathroom mirror frame touches the wall face (`WALL_T/2`); the sink sits 1 cm from it.