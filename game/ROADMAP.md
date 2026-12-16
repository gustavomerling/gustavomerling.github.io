# Hydro Shift — Roadmap

> Small steps only. Each unchecked item is meant to be one `/feature` step (one session, small diff), closed with `/fechar`.
> A milestone is **not** a single step: `/feature` always takes the next unchecked small item.

## M0 — Scaffold & docs (done)

- [x] M0.1 Vite + React + TypeScript scaffold in `game/` with three, R3F, drei, rapier, zustand; design doc, roadmap, README, `/feature` and `/fechar` skills.

## M1 — Walk-around blockout

- [x] M1.0 Headless screenshot script (Playwright Chromium) exposed as `npm run shot` → renders the running game (WebGL flags + wait) to `game/screenshots/<name>.png` (gitignored).
- [x] M1.1 `GameCanvas` with R3F `<Canvas>`, `Physics`, lights and a static floor; app shell renders it full-screen (verify with a headless screenshot).
- [x] M1.2 Chamber 01 geometry definition (`chamber01.ts`) with boxes for floor, walls, pool basin, tank, exit ledge; render as white lab panels.
- [ ] M1.3 First-person controller: pointer lock, mouse look, WASD, Shift sprint, Space jump, gravity + collision via Rapier kinematic character controller.
- [ ] M1.4 Chamber state & HUD shell: zustand store (`phase`, tank count), crosshair + tank gauge + control hints, `R` resets, `Esc` releases pointer.
- [ ] M1.5 Exit trigger + "Chamber Complete" overlay (finish condition wired to the exit volume).

## M2 — Fluid simulation (SPH worker)

- [ ] M2.1 SPH parameters module + particle pool typed arrays (`Float32Array` positions/velocities); seed particles as a resting pool.
- [ ] M2.2 Spatial hash neighbor search + PBF density/viscosity step in `sphWorker.ts` (no boundaries yet).
- [ ] M2.3 Static box boundaries in the solver from the chamber definition; particles settle in the pool basin.
- [ ] M2.4 Worker client: SAB when cross-origin isolated, transferable-buffer fallback; fixed 60 Hz stepping, latest buffer to main thread.
- [ ] M2.5 Debug water renderer: instanced spheres driven by worker buffer (kept as toggleable fallback).

## M3 — Water tool (gun)

- [ ] M3.1 Viewmodel nozzle mesh attached to camera with idle bob.
- [ ] M3.2 Suction: cone query on worker particles (range + half-angle), pull toward muzzle and capture up to tank capacity / rate.
- [ ] M3.3 Firing: consume tank units and spawn particles at muzzle with velocity + spread.
- [ ] M3.4 Tank gauge HUD wired to real tank count; empty/refill feedback; chamber reset refills pool & clears tank.
- [ ] M3.5 Tune gun feel (range, velocity, flow, capture rate) in `constants.ts` / `params.ts`.

## M4 — Screen-space water renderer

- [ ] M4.1 Particle pass: sphere-impostor instanced billboards writing eye-space depth to a render target.
- [ ] M4.2 Depth smoothing pass (separable bilateral blur, narrow + wide).
- [ ] M4.3 Normal reconstruction pass from smoothed depth.
- [ ] M4.4 Composite pass: refraction offset, Beer–Lambert absorption, Fresnel/specular; overlay over the R3F scene.
- [ ] M4.5 Glass tank material + tuning of water color/absorption; toggle between screen-space and debug renderer.

## M5 — Tank, float & pulley

- [ ] M5.1 Float rigid body on 1-DOF vertical rail inside the tank (Rapier).
- [ ] M5.2 Buoyancy: count/compute particles in the tank around the float → upward force; verify float rises with level and settles.
- [ ] M5.3 Pulley coupling: platform on vertical rails linked to float by ratio; cable/pulley visuals.
- [ ] M5.4 Solvability pass on Chamber 01: pool budget vs tank capacity, platform height, ledge jump reachability; tune constants.

## M6 — Polish (vertical slice complete)

- [ ] M6.1 Lab art pass on Chamber 01: panel seams, trim lights, signage, tank glass, exit doorway.
- [ ] M6.2 Complete overlay with chamber stats + "Play again" (`R`), pause overlay on `Esc`.
- [ ] M6.3 Performance pass: particle budget, worker step time, render targets; confirm 60 fps target on dev machine.
- [ ] M6.4 Edge cases: StrictMode double mount, pointer lock errors, resize, losing focus.
- [ ] M6.5 Final playtest checklist and slice sign-off.
