---
name: feature
description: Starts something new in notebook-game (Box with no sender). Use when the user types /feature or asks for a new feature. Does not commit; ends by asking for testing.
---

# /feature — something new

Request: $ARGUMENTS

1. **Understand.** If there is an obvious reading, follow it and say which one you took. Only ask what only the user knows. Check `docs/design.html` if the feature comes from the design document.
2. **Locate** via `CLAUDE.md` → read only the doc for the area (`docs/ARCHITECTURE.md`, `WORLD.md`, `CONTROLS.md`).
3. **Implement in small reusable components.** No monolithic file. `.tsx` only exports components; data and logic in `.ts`. New state becomes a slice in `src/game/slices/`. Text in English, icons from `lucide-react`, no emoji.
4. **Verify:** `npx tsc -p tsconfig.json` must pass. Never take down the user's `npm run dev` (5220). Screenshots only if the user asks (`/print`).
5. **Stop.** No commit. End with: what changed (links), the reading of the request, what to test at http://localhost:5220/ and "When you approve, run /fechar."