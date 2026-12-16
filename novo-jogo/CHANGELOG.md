# Changelog

## Unreleased

- Step 1: project base with Vite 8 + React 19, hello world page, dev server on port 5173 with no-store cache policy, and build/lint scripts.
- Step 1.5: confirmed the hello world page renders on the Gustavo's running Vite server at localhost:5173.
- Step 2: empty scene with grid floor (Three.js), WASD movement, mouse look with pointer lock, sprint (Shift), crouch (C, hold) and jump (Space). Mouse look uses relative movement only while locked.
- Project documentation created: GDD, roadmap, decisions log.
- Step 3: fluid tool model built in code (body with rounded edges, details and sockets; handle with orange trigger; transparent tank and nozzle with liquid level). Added `/weapon` route to rotate and inspect the model.
- Step 3 (details): fluid tool gets 2 knobs and 2 switches on the left side, one air vent per side at 80% of body height, and a rear LCD with a status bar, 4 shortcut tiles and 3 round buttons below it. Knobs, switches and buttons use rounded geometry.
