# Hydro Shift

First-person physics puzzle-platformer built with **Three.js**, **Vite**, **React** and **Rapier**.
Grab water with a vacuum gun, shoot it into a glass tank, raise the float-driven platform and reach the exit.

- Game & UI language: **English**
- Design & architecture: [`DESIGN.md`](./DESIGN.md)
- Task plan (small steps): [`ROADMAP.md`](./ROADMAP.md)
- Change log: [`CHANGELOG.md`](./CHANGELOG.md)

## Status

Scaffold only — vertical slice in progress (see `ROADMAP.md`).

## Requirements

- **Node 24.15.0** (via nvm; `node` e `npm` já apontam para ele no PATH).
- No Windows PowerShell chame `npm.cmd` (o `npm.ps1` é bloqueado pela ExecutionPolicy):

```powershell
npm.cmd install
npm.cmd run dev
```

> Se o nvm voltar para outra versão: `nvm use 24.15.0`.

## Scripts (run from `game/`)

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite dev server (default http://localhost:5173) |
| `npm run build` | Type-check (`tsc -b`) and build to `dist/` |
| `npm run lint` | Lint with oxlint |
| `npm run preview` | Preview the production build |
| `npm run shot` | Headless Chromium screenshot of the running game into `screenshots/` (`npm run shot -- [url] [out.png] [--width=] [--height=] [--wait=] [--gpu]`) |

## Stack

| Package | Role |
| --- | --- |
| `three` | 3D rendering |
| `@react-three/fiber` | React renderer for Three.js |
| `@react-three/drei` | R3F helpers |
| `@react-three/rapier` | Rapier physics bindings for R3F |
| `zustand` | UI/game state store |
| `vite` + `@vitejs/plugin-react` | Build tooling |

## Development workflow

Development happens in small steps using two project skills in `.claude/skills/`:

- `/feature [optional step]` — pick the next unchecked small step from `ROADMAP.md` (or the given one), plan it briefly, implement only that step and verify build/lint. No commit, no doc-state updates.
- `/fechar` — close the current step: re-run build/lint, update `ROADMAP.md` + `CHANGELOG.md` (+ `DESIGN.md` if decisions changed), and commit only the step's files with a Conventional Commit message scoped to `game`.

Typical loop: `/feature` → headless screenshots of the running game → `/fechar` → next `/feature`.

### Visual verification (mandatory)

During development, **every step that changes anything visible must be checked with headless screenshots** of the running game — prints are how we see how the game is actually looking (see `DESIGN.md` §8 for the full rule):

- Start the dev server in the background (`npm.cmd run dev`) and capture with headless Chromium (Playwright): `npm.cmd run shot -- http://localhost:5173 screenshots/<step>.png` (uses `game/scripts/screenshot.mjs`; requires `npx playwright install chromium` once if the browser is missing).
- WebGL in headless mode may need flags (`--use-angle=swiftshader` / `--enable-unsafe-swiftshader`, or GPU flags) plus a short delay before capture. A blank/black image means the capture failed — fix flags and retry.
- Save screenshots under `game/screenshots/` (gitignored, dev artifacts only), open the PNG, inspect it against the step's acceptance criteria and the visual direction, and fix visible issues before closing the step.
- For interactive states (pointer lock, HUD, firing, tank filling, overlays), drive the page with keyboard/mouse events or debug hooks so the shot shows the real state.

## Conventions

- All in-game text, UI, code identifiers and comments in **English**.
- Chamber geometry is defined once in `src/chamber/chamber01.ts` and reused for visuals, Rapier colliders and SPH boundaries.
- Tunables live in `src/game/constants.ts` and `src/fluid/params.ts` — no magic numbers scattered around.
- High-frequency physics/particle data never goes through React state; only UI-facing state lives in zustand.
