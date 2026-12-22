# Workflow

## Server
- `npm run dev` → http://localhost:5220/ (fixed port, HMR). It is the user's server: never take it down.
- Claude's server for tests: `npx vite --port 5221 --strictPort --bypass-lock`. Before starting, check if it is already up (`netstat -ano | grep :5221`). Leave it running.
- HMR: `.tsx` exports only components; the rest in `.ts`. Changing a plan reloads only the world.
- Notebook OS preview: http://localhost:5220/os (and `/os?profile=case` for the inherited one), without loading the 3D.
- Work minigames without the game: http://localhost:5220/games
- Asset viewer: http://localhost:5220/3d shows one piece of furniture, street model or item at a time, with mouse orbit.

## Build
- `npm run build` (tsc -b + vite build). Base `/notebook-game/dist/` on build (GitHub Pages); `dist/` goes in the commit.
- GitHub Pages: https://gustavomerling.github.io/notebook-game/dist/ (root `index.html` of the app). Previews open at `#/os`, `#/brands`, `#/photos`, `#/mobile`, `#/3d`, `#/games`, `#/notes`; the same paths without the hash (`/notebook-game/dist/photos`) are redirected to the hash form by the repo-root `404.html`, and `routePath()` in `src/routePath.ts` reads both.

## Blender models
Blender runs headless, no add-on or MCP. From `notebook-game/`:
- `blender --background --factory-startup --python scripts/blender/<furniture|street|buildings>.py -- <all|name,name> [sheet.png]` rewrites `src/world/models/<name>.glb`; with `sheet.png` it also draws a contact sheet.
- `soft_models.py` takes the output folder first: `-- src/world/models <all|bed,curtain,armchair,plant> [preview.png]`.
- Blender is the Steam install: `C:/Program Files (x86)/Steam/steamapps/common/Blender/blender.exe`.
- Color or material only: edit `src/world/models/slots.json`, no export needed. Adding or removing the `texture` of a slot needs a new export (UVs are only written for textured slots).
- New model: function in the script, name in `models/registry.ts`, then `furniture/pieces.tsx` + `KINDS` + plan, or `outside/streetPlan.ts`; and the `/3d` catalog.

## Prints (`/print`)
`npm run shot -- [options]` opens Edge headless (Playwright) on localhost and saves to `.shots/` (outside git).
- `--url` (default http://localhost:5220/, the user's; use 5221 if theirs is down)
- `--spawn room|corridor|lobby|all`, `--pos x,y,z`, `--yaw degrees`, `--pitch degrees`, `--out file.png`, `--wait ms`
- `--steps "press:KeyE,wait:1500,hold:KeyW:1200,look:-90:0,shot:name,state"`
  - `state` prints player position, E hint, elevator, box and doors.
- Page console errors appear at the end.
- Headless runs at few frames per second: walking with `hold` covers less than in the browser. Use `--pos` to get close.
- Example: `npm run shot -- --pos 11.3,9,1 --yaw -145 --pitch -20 --steps "press:KeyE,wait:1500,state"` (calls the elevator).