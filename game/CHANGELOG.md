# Changelog

All notable changes to Hydro Shift are recorded here.
Format based on Keep a Changelog; versions are not tagged yet — steps accumulate under Unreleased.

## Unreleased

- **M0.1** — Vite + React + TypeScript scaffold in `game/` with three, @react-three/fiber, @react-three/drei, @react-three/rapier and zustand; added `DESIGN.md`, `ROADMAP.md`, README placeholder app, and the `/feature` + `/fechar` development skills.
- **M1.0** — Added `npm run shot` (`scripts/screenshot.mjs`, Playwright Chromium headless) to capture the running game with WebGL flags, configurable viewport/wait, blank-frame detection and console/page error reporting into gitignored `screenshots/`.
- **M1.1** — Added `GameCanvas` with R3F `<Canvas>`, Rapier `<Physics>`, cool key + warm accent lighting and a fixed static lab floor; app shell now renders the canvas full-screen, with scene tunables in `src/game/constants.ts`.
- **M1.2** — Added Chamber 01 geometry definition (`src/chamber/chamber01.ts`) with boxes for floor, walls, recessed pool basin, open-top tank and exit ledge; `ChamberMeshes` renders them as modular white lab panels with fixed Rapier colliders from the same definitions, plus panel tunables and fill lighting.
- **Docs** — made headless screenshots mandatory for visual verification during development (DESIGN §8, README, `/feature` and `/fechar` skills); added roadmap step M1.0 for the screenshot script and gitignored `game/screenshots/`.
