---
name: print
description: Takes screenshots of notebook-game running on the user's localhost (or on Claude's test server). Use when the user types /print or asks for a screenshot of some place in the game.
---

# /print — take screenshots

Request: $ARGUMENTS

1. **Server.** Check whether the user's is up: `netstat -ano | grep ":5220 " | grep LISTEN`. If it is, use `--url http://localhost:5220/`. If not, use your own on 5221 (check whether it is already up; if not, start it with `npx vite --port 5221 --strictPort --bypass-lock` in the background and leave it running). Never take down either of them.
2. **Shoot.** `npm run shot -- --spawn room|corridor|lobby|all` or `--pos x,y,z --yaw g --pitch g`, with `--steps` to press E, walk, turn and take several screenshots (details in `docs/WORKFLOW.md`). Output in `.shots/`.
3. **Look.** Open the PNGs with the image reading tool and check what was asked. Also report the console errors the script prints.
4. **Reply** short: what is seen, problems found and the file paths. Do not fix anything without the user asking (`/fix`).