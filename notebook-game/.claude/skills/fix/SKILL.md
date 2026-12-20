---
name: fix
description: Adjusts or fixes something in notebook-game. Use when the user types /fix or reports a problem/adjustment. Smallest possible change; does not commit.
---

# /fix — adjustment

Requested adjustment: $ARGUMENTS

1. **Understand the symptom**: what happens, what should happen, where (room, corridor, reception, elevator).
2. **Find the cause**, not just the symptom, reading only the doc for the area (`CLAUDE.md` routes). To reproduce, `npm run shot -- --steps "...,state"` shows position, E hint, elevator and doors (see `docs/WORKFLOW.md`).
3. **Fix with the minimum**, keeping components small. Do not take the chance to refactor; mention other things at the end.
4. **Verify:** `npx tsc -p tsconfig.json`. Never take down the user's dev server.
5. **Stop.** No commit. End with the cause in one sentence, what changed (links), how to confirm and "When you approve, run /fechar."