# Hydro Shift — Game Design & Technical Architecture

> First-person physics puzzle-platformer where water is your only tool.
> Stack: Three.js + Vite + React (TypeScript) + Rapier, with a real 3D SPH fluid simulation running in a Web Worker.

Language rule: **all game content, UI, code identifiers and comments are in English.** Only planning/chat with the developer happens in Portuguese.

---

## 1. Concept

| Item | Decision |
| --- | --- |
| Title | **Hydro Shift** |
| Genre | First-person physics puzzle + platformer |
| Platform | Desktop web browser |
| Setting | Clean sci-fi test laboratory (Portal-like: white panels, cool light, orange/blue accents, test-chamber signage) |
| Perspective | First person (FPS) |
| Structure | Linear sequence of chambers ("test chambers"), each introducing one idea |
| Core fantasy | Carry a water gun/vacuum into a test chamber, gather water and shoot it where it is needed to change the room and reach the exit |

### Vertical slice (MVP)
**One chamber** with the full loop:

1. A finite pool of water sits on the floor.
2. The player **sucks** water into the gun's tank and **shoots** it into a glass tank.
3. The tank has a physical **float**; as the water level rises, the float rises.
4. The float is linked by a **pulley/cable** to a platform on vertical rails, so the platform goes up.
5. The player jumps onto the raised platform and crosses the **exit** trigger.

No fail state: spilling water is recoverable with a chamber **reset** (`R`).

### Future (NOT in the MVP)
- Water states: **ice** (solid), **liquid**, **steam** (gas).
- Temperature zones in the environment (freezers / heaters / vents) that freeze or boil water.
- Later upgrades: shoot ice or steam directly from the gun, launch other liquids.
- More chambers, progression, hub, save, audio, settings.

---

## 2. Player & Controls

- **Move**: `WASD` — **Sprint**: `Shift` — **Jump**: `Space`
- **Look**: mouse (pointer lock)
- **Fire water jet**: hold left mouse button (LMB)
- **Vacuum / suck water**: hold `E` or right mouse button (RMB)
- **Reset chamber**: `R`
- **Pause / release pointer lock**: `Esc`
- Tank capacity is finite; the HUD shows a gauge (e.g. `Tank 320 / 400`).

Movement is classic: run + single jump. Collision uses Rapier (kinematic character controller).

---

## 3. Gun ("Water Tool")

| Action | Behaviour |
| --- | --- |
| Suck (hold `E` / RMB) | Cone in front of the camera (range, half-angle). SPH particles inside the cone are pulled toward the muzzle and captured, up to tank capacity and a capture rate limit. |
| Shoot (hold LMB) | Spawns particles at the muzzle with a fixed velocity + small spread, consuming tank units at a fixed flow rate. Stops when the tank is empty. |

- Tank capacity for the slice: **400 units** (tunable, lives in a single constants file).
- Water cannot be created or destroyed by the gun — only moved. The chamber has a fixed water budget sized so the puzzle is solvable.
- Visual: simple first-person nozzle viewmodel (primitives first), subtle bob and a small glow/flash while sucking/firing.

---

## 4. Chamber 01 (vertical slice layout)

Working title: **"Rising Tide"**.

- Player spawn + optional tutorial signage (`SUCK: E / RMB`, `FIRE: LMB`).
- Floor **pool** with the finite water budget.
- Elevated **exit ledge** with a doorway/finish trigger.
- **Glass tank** (static walls, open top) on the ground next to the exit ledge.
- **Float** rigid body inside the tank, constrained to the vertical axis.
- **Platform** on vertical rails, coupled to the float through a **pulley ratio** (counterweight style): `platform.y = y0 + ratio * (float.y - float.y0)`.
  - When the float rises, the platform rises; the pulley/cable is visualized with simple meshes.
- When the platform reaches the exit ledge height, the player can step onto it and cross the exit trigger → **"Chamber Complete"** overlay.

### Physics of buoyancy (MVP)
- Float is a Rapier rigid body on a prismatic/vertical rail (1 DOF, no tipping).
- Buoyancy is derived from the SPH water actually inside the tank around the float: hydrostatic approximation from submerged volume, or summed particle-contact forces — pick the cheapest stable option during implementation and tune in one place (`physics/buoyancy.ts`).
- No floating-point magic: if the tank is empty, the platform stays down.

---

## 5. Fluid simulation — 3D SPH in a Web Worker

- Method: **Position-Based Fluids (PBF)** in 3D (density constraint + artificial pressure `s_corr` + XSPH viscosity; vorticity optional later).
- Budget: **1000–2000 particles** (MVP target ~1500), configurable in one params module.
- Timing: fixed timestep (60 Hz) in the worker, decoupled from render rate; latest particle buffer is sent to the main thread for rendering.
- Threading: dedicated `Worker` (`type: 'module'`).
  - Preferred: `SharedArrayBuffer` double buffer when `crossOriginIsolated` (COOP/COEP headers set in Vite dev/preview).
  - Fallback: transferable `Float32Array` ping-pong via `postMessage`.
- Neighbor search: uniform spatial hash grid with cell size = smoothing radius `h`.
- Boundaries: analytic colliders (axis-aligned boxes + planes) defined once in the **chamber definition** and reused by (a) R3F visuals, (b) Rapier colliders, (c) SPH boundary solver. This single source of truth avoids drift between visuals and physics.
- Particle ↔ Rapier coupling:
  - Static chamber: boxes/planes in the worker.
  - Float: buoyancy force computed from particles in the tank → applied to the float body in Rapier; float position fed back to the platform via the pulley mapping.
  - Player and other bodies: ignored by the fluid for the MVP (particles don't collide with the player).

---

## 6. Water rendering — screen-space fluid

Pipeline (all in eye space, per frame):

1. **Particle pass** — draw particles as sphere impostors (instanced billboards) into offscreen render targets: eye-space depth (possibly thickness too).
2. **Smoothing pass** — separable/bilateral blur of the depth (narrow + wide) to remove sphere bumps.
3. **Normal pass** — reconstruct normals from the smoothed depth.
4. **Composite pass** — fullscreen quad over the rendered scene:
   - refraction by offsetting the scene color lookup along the normal,
   - Beer–Lambert absorption using thickness / depth difference (light cyan-blue water),
   - Fresnel reflection + specular highlights.
5. Foam/edges are out of scope for the first version.

Implementation notes:
- The scene is rendered by R3F; the water effect runs as a custom `useFrame` render override or post-processing pass, clearly isolated in `scene/water/`.
- Fallback debug mode: plain instanced spheres (toggleable) so SPH/gameplay work is never blocked by the renderer.

---

## 7. Tech stack & project conventions

- **Vite 8** + **React 19** + **TypeScript 7** (`game/`)
- **three** 0.187, **@react-three/fiber** 9, **@react-three/drei** 10, **@react-three/rapier** 2, **zustand** 5
- **oxlint** for linting
- Scripts (from `game/`): `npm run dev`, `npm run build` (`tsc -b && vite build`), `npm run lint`, `npm run preview`
- Vite config: `base: './'` (works as a static subfolder on GitHub Pages), `worker.format: 'es'`, COOP/COEP headers on `dev` and `preview`.
- React StrictMode is on: guard workers, Rapier bodies and event listeners against double mount/unmount.

### Target folder structure (`game/src/`)

```
src/
├── main.tsx
├── App.tsx
├── styles/                 # global CSS, HUD styles
├── game/
│   ├── constants.ts        # tunables: tank capacity, particle budget, physics params
│   ├── store.ts            # zustand: game phase, tank fill (UI-facing state only)
│   └── input.ts            # keyboard/mouse state for gameplay reads
├── chamber/
│   └── chamber01.ts        # single source of truth: boxes, tank, pool, float, pulley, spawn, exit
├── physics/
│   ├── player.ts           # first-person controller + Rapier kinematic character
│   ├── buoyancy.ts         # particles in tank → buoyancy force
│   └── pulley.ts           # float ↔ platform coupling
├── fluid/
│   ├── sphWorker.ts        # PBF solver in Web Worker
│   ├── sphClient.ts        # worker handle, buffers, commands (spawn/capture/reset)
│   └── params.ts           # SPH parameters (h, rest density, iterations, ...)
├── scene/
│   ├── GameCanvas.tsx      # <Canvas> + Physics + scene composition
│   ├── Player.tsx          # camera/controls
│   ├── ChamberMeshes.tsx   # white panels, props, signage, lights
│   ├── Tank.tsx            # glass tank + float + pulley + platform
│   ├── WaterGun.tsx        # viewmodel + input → worker commands
│   └── water/
│       ├── WaterRenderer.tsx   # particle pass, smoothing, composite
│       └── shaders/*
└── ui/
    ├── Hud.tsx             # crosshair, tank gauge, hints
    ├── PauseOverlay.tsx
    └── CompleteOverlay.tsx
```

Guidelines:
- High-frequency data (particle positions, player position) never goes through React state or zustand; only discrete UI state does.
- Every tunable lives in `constants.ts` / `params.ts`, not scattered as literals.
- No new dependency without a real need; mention it before adding.

---

## 8. Visual verification during development (headless screenshots)

**Rule: while developing, every step that changes anything visible must be verified by headless screenshots of the running game.** Build and lint are not enough — the actual rendered frames are the source of truth for "how the game is looking", and they catch blank canvases, wrong camera, missing lights, bad materials, HUD overlap and layout regressions that compile cleanly.

How to do it:

- Start the dev server in the background (`npm.cmd run dev`, http://localhost:5173).
- Capture with a **headless browser**: use the Playwright Chromium script (`game/scripts/screenshot.mjs`, `npm run shot -- [url] [out.png] [--width=1280] [--height=720] [--wait=1200] [--gpu]`). Headless WebGL needs care: Chromium may need flags such as `--use-angle=swiftshader` / `--enable-unsafe-swiftshader` (or `--gpu` for hardware ANGLE) and a short wait before capture so the canvas has rendered. If the PNG comes out blank/black or shows an error page, fix the launch flags / wait and capture again — never treat a blank shot as "verified"; the script warns when the frame looks near-uniform.
- Use a desktop viewport (e.g. `1280x720`). Save to `game/screenshots/<step-id>-<short-name>.png` (e.g. `M1.1-floor.png`) — this folder is **gitignored**; screenshots are dev artifacts, not deliverables.
- **Open and actually inspect the PNG** (read the image), compare it with the step's acceptance criteria and the visual direction in §9, and fix visible problems before ending the step.
- For states that depend on interaction (pointer lock, HUD, firing, fluid filling the tank, overlays), drive the page (keyboard/mouse events, debug hooks or query params agreed in the step) so the screenshot shows the real state, not only the initial frame.
- Record the path of the screenshot(s) checked in the `/feature` report and mention them when closing the step.

---

## 9. Visual direction

- Clean sci-fi lab: white/light-grey modular wall and floor panels with subtle seams, emissive trim strips, blue-white key light, warm orange accents.
- Signage in English with clear iconography (arrows, "EXIT", "TANK", "TEST CHAMBER 01").
- Water: transparent light cyan/blue, glossy highlights, slightly visible through glass tank.
- First version uses primitives, simple materials and lighting only — no external 3D assets required.

---

## 10. Out of scope for the MVP

Ice/steam states and temperature zones, shooting ice/steam directly, extra liquids, extra chambers, menus/settings screens, save/progress persistence, audio/music, touch/mobile support, external 3D models/textures.

---

## 11. Risks & mitigations

| Risk | Mitigation |
| --- | --- |
| SPH performance in JS worker | Keep budget configurable (1000–2000), typed arrays, spatial hash, profile early; reduce particles if needed. |
| SharedArrayBuffer availability | COOP/COEP headers on dev/preview; transferable-buffer fallback if not cross-origin isolated. |
| Screen-space fluid complexity | Ship depth+smooth+refract+absorption first; keep debug sphere renderer toggle as fallback. |
| Buoyancy instability | 1-DOF float on rail, clamped forces, all tunables in one module, conservative timestep. |
| Physics drift between visuals and colliders | Chamber definition file is the only source of geometry for visuals, Rapier and SPH. |
| Vite/npm run with the wrong Node version | Machine defaults to Node 24.15.0 via nvm (`nvm use 24.15.0` if it ever switches); use `npm.cmd` on PowerShell (see README/skills). |
