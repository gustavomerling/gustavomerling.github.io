---
name: fechar
description: The user already tested and approved: updates the documentation, builds and commits the notebook-game adjustments. Use only when they type /fechar. Does not push.
---

# /fechar — document and commit

Typing `/fechar` is the approval. Do not ask for confirmation again.

Extra message: $ARGUMENTS

1. **Document.** Update the docs touched by the task (`docs/ARCHITECTURE.md`, `WORLD.md`, `CONTROLS.md`, `WORKFLOW.md`) and `CLAUDE.md` if a route or rule changed. Copy `CLAUDE.md` to `AGENTS.md` (the two are identical).
2. **Build.** In `notebook-game/`: `npm run build`. If it fails, fix before.
3. **Check.** `git status` and `git diff` only for `notebook-game/`. What goes in: the task files and the freshly built `dist/`. Never: `node_modules/`, `.shots/`, `.env`, credentials.
4. **Commit** in English: `notebook-game: <what changed>` (up to ~70 characters), optional body of 1–3 lines, and the `Co-Authored-By` line indicated by the system. `git add` with the listed paths (never `git add .`). No `--no-verify` or `--amend`.
5. **No push.** Show the hash and the first line, warn that you did not push and suggest 3 short next steps based on `docs/design.html`.