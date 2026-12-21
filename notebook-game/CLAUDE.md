# Box with no sender (notebook-game)

First-person investigation game. React + Vite + TypeScript + React Three Fiber + Rapier + Zustand.
Now: apartment, corridor and reception in 3D (WASD + mouse + Shift, E to interact, C phone) and the full daily loop:
box and note (day 1) → coffee → work on the notebook → iFood → investigation → sleep → next day.
The notebooks run an operating system at 1024 × 576 (route `/os` for preview): Spreadsheet (work minigame), Files, Notes, Terminal, Email game, Browser (Legacy Browser, renders every brand site/app from `/brands`, including LeMail, Maps, Gallery, Bank and Last Ride: no native duplicates) and Settings; work profile (clean) and inherited profile (messy, unlocked by the note password).
Route `/3d` opens the 3D asset viewer (characters with clip and collider controls, furniture and items, one at a time, with mouse orbit). Characters (`src/character/`) share one skeleton with a collider per bone and procedural animations (idle, walk, run, sit, hold, wave, interact). Route `/mobile` opens the mobile operating system (preview 360 × 640): the `/brands` apps are installed as phone apps (shared logins), and Legacy Browser is the alternative route to every site. Route `/photos` previews the procedural pixel images generated from a seed: avatar, photo, car, food and place. Route `/icons` is the icon picker (3 options per brand, monopoly and system app; all picks are applied). On GitHub Pages the app lives at `/notebook-game/dist/`, and every preview route also opens as a hash route (`#/photos`, `#/brands`, `#/icons`, `#/os`, …) via `routePath()` and the repo-root `404.html`.
Main menu with name capture, difficulty selection (Easy, Normal, Hard, Master) and procedural story generation: villain, profession, motives, method, accomplice, false clue, location and decisive proof. The player name personalizes the note and the work emails.

## Where to go (read only what the task asks for)
| Subject | Document |
|---|---|
| Game idea, loop, mystery, VHS look, full stack | `docs/design.html` (original design document) |
| Folders, modules, how the pieces talk | `docs/ARCHITECTURE.md` |
| Floor plans, world coordinates, floors, elevator | `docs/WORLD.md` |
| Controls, interaction (E), player | `docs/CONTROLS.md` |
| Dev server, HMR, build, prints | `docs/WORKFLOW.md` |

## Rules
- No monolithic file: one component per responsibility, reusable pieces (`world/parts`, `world/furniture`).
- `.tsx` files export only components (React HMR). Data and logic in `.ts`.
- Global state in Zustand slices (`src/game/slices/`). Per-frame state (player position) stays outside React (`player/playerBridge.ts`).
- Visible text in English. No emoji: icons come from `lucide-react`.
- Never take down the user's `npm run dev` (port 5220). For own tests: `npx vite --port 5221 --strictPort --bypass-lock`, checking first if it is already up.
- The user tests the visual. Prints only with `/print` or when they ask.
- `AGENTS.md` is an identical copy of this file: when changing one, copy to the other.

## Skills
`/feature` (something new), `/fix` (adjustment), `/fechar` (user tested: document and commit), `/print` (take prints of localhost).