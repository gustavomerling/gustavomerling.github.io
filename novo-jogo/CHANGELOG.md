# Changelog

## Unreleased

- Step 7c: visual of the gelatin and the tool. The blob is translucent with a varnish sheen and a faint blue glow. While a blob is stored in the tool, the tank liquid rises and turns goo blue; it returns to normal when the blob is fired.

- Step 7b: gelatin with the tool. Hold the right mouse button to pull the blob toward the tool (within a 20° aim cone, up to 8 m). When it reaches the tool it is stored inside and disappears; one blob at a time. Left click fires the stored blob from the nozzle along the aim, back in its resting shape. The player does not push the blob while it is being pulled.

- Step 7a: blue gelatin blob (softbody). A sphere of mass points joined by springs, with internal pressure, so it bounces, wobbles and deforms on the floor. The player is stopped by its surface and pushes it with their walking speed. The blob is lighter to push (mass 0.4) and is no longer hidden by frustum culling when it moves. It does not react to the tool yet (step 7b).

- Removed the pedestal: the tool floats at eye level at the start. The liquid in the tank tilts with A/D movement (spring with some wobble, capped at 20°), opposite to the direction of motion.

- Removed all water and the pool (steps 5–6h4 dropped): the floor is a plain plane with the white grid, and the main scene renders directly without the water renderer. The fluid tool model and its LCD/controls stay as they are, with no suck/pour. The central mechanic is now goos, gelatins and softbodies (step 7, to be defined).

- Step 6e: the pool is made of balls. Each drop poured from the tool becomes a physical ball that stays in the game: it bounces on dry floor, sinks into the pool and piles up with the others. Balls are bigger (3.5 cm radius). The water surface shader is removed. Controls swapped: suck with the right mouse button, pour with the left one.

- Step 6d: water jet collides with the floor. A drop that hits dry floor bounces once, loses energy and disappears shortly after, like a splash. Drops that hit the pool water still stop there.

- Step 6b: pouring water. Hold the right mouse button with the tool in hand and a jet leaves the nozzle, aimed at the crosshair and falling with gravity. The tank level drops until empty, and the trigger pulls while pouring. Drops disappear on hitting the floor or the pool water. The pool does not change volume yet.

- Step 6a: sucking water. Hold the left mouse button with the tool in hand, aiming at the pool (up to 6 m), and the tank level rises to the top. The trigger pulls while filling. A crosshair sits at the center of the screen, drawn in the 3D scene so the tool and walls cover it.

- Step 5: pool in the sandbox. A 6 × 5 m basin, 1.2 m deep, that the player can walk into (the player's height follows the floor, down in the pool and up at the edge). The water is a moving surface with background waves and ripples when walking inside. The sky and fog are white, the grid is white and the floor is light grey.

- Step 4b: movement polish. The tool in hand lags behind the camera (inertia) and no longer bobs while walking. Mouse look is smoothed, and WASD accelerates and stops gradually. The liquid in the tank stays level with the world when the tool tilts: its surface is rebuilt every frame from the tank volume cut by a horizontal plane, also on the `/weapon` viewer.

- Step 4a: in game, Esc pauses (the tool moves in front of the camera with the LCD showing Resume; the player does not move). Resume brings the tool back to the hand like Play. Holding Tab shows the left side of the tool close to the camera and frees the cursor. Physical controls are clickable during pause and with Tab held: D-pad and OK drive the LCD, knob 1 also moves its selection, knobs and switches turn and light their LED.

- Step 4: the game starts with the fluid tool on a pedestal, the camera right against its back (LCD menu). Clicking Play on the LCD with the cursor sends the tool to the player's right hand, where it follows the camera. No movement before Play. Before Play the LCD menu shows only Play (after it, Pause/Resume).

- Step 3.5 and 3.6: LCD Email app (mock list of 4 messages, tap or D-pad to open, back to the list) and Dashboard app (4 indicators and an 8-hour water level bar chart, mock data). Hovering the mouse over the LCD selects the item under the pointer (no activation); clicking still activates.
- Step 3.4: LCD calculator app with a 5-row keypad (digits, + - * /, C, ., =), chained operations and "Error" on division by zero. Touch taps the keys; knob 1 moves the selection, button 1 presses it, button 2 goes back to HOME and button 3 still pauses.
- Step 3.4a: the 3 rear buttons are replaced by a round D-pad (up, right, down, left) with OK in the center. The LCD is navigable with it only: arrows move the selection (grid on HOME and calculator), OK activates, and left goes back when there is nothing to the left. Pause stays in the game menu. Button presses are no longer dropped while the part's animation is still running.
- Step 3.4a (refinement): D-pad redrawn in dark tones, with arrow icons on each sector and an "OK" label in the center. The OK button is no longer orange, sits on a light ring that separates it from the sectors, and the whole pad is about 25% smaller.
- Step 1: project base with Vite 8 + React 19, hello world page, dev server on port 5173 with no-store cache policy, and build/lint scripts.
- Step 1.5: confirmed the hello world page renders on the Gustavo's running Vite server at localhost:5173.
- Step 2: empty scene with grid floor (Three.js), WASD movement, mouse look with pointer lock, sprint (Shift), crouch (C, hold) and jump (Space). Mouse look uses relative movement only while locked.
- Project documentation created: GDD, roadmap, decisions log.
- Step 3: fluid tool model built in code (body with rounded edges, details and sockets; handle with orange trigger; transparent tank and nozzle with liquid level). Added `/weapon` route to rotate and inspect the model.
- Step 3 (details): fluid tool gets 2 knobs and 2 switches on the left side, one air vent per side at 80% of body height, and a rear LCD with a status bar, 4 shortcut tiles and 3 round buttons below it. Knobs, switches and buttons use rounded geometry.
- Step 3.1: `/weapon` viewer is interactive. Hover highlights and names a part; click nozzle and storage (spin, detach, reattach with counter-spin), switches (flip + LED), knobs (13 positions, 0 to 12, LED), trigger (pull) and buttons (press + LED).
- Step 3 (refinements): air vents rebuilt as recessed openings with a frame and 7 angled louvers per side, same pattern on both sides. Switches made taller. Knobs get a circular scale with numbers 1 to 12 (open gap at the bottom holding the LED). Switches, knobs and rear buttons each get an LED and a placeholder label.
- Step 3.2: air vents are now 14 flat black slots per side and on top, flush with the body (no recess, frame or louvers).
- Step 3.3: rear LCD is a basic OS drawn on a canvas: home screen with 4 apps (Clock, Calculator, Email, Dashboard) with icons, status bar with the time, tap to open an app and "< HOME" to go back. Clock app shows the time; the other apps show "Coming soon". Taps are clicks on the `/weapon` viewer and do not animate parts.
- Step 3.3a: the LCD's home screen is now the game menu: Pause/Resume, Level (Sandbox), Options (sound, narrator voice), Credits and Apps (opens the basic OS). Knob 1 moves the selection, button 1 selects, button 2 goes back, button 3 pauses/resumes; taps also work.
