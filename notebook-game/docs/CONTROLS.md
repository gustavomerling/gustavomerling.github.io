# Controls and player

| Key | Action |
|---|---|
| Esc | pause: case board, guide, options (sound and graphics), main menu |
| Tab | opens the case board and goes back to the game |
| W A S D / arrows | walk (1.7 m/s) |
| Shift | run (3.4 m/s) |
| Mouse | look |
| E | doors, elevator, pick up/place items, stick the note, open the box, coffee, sit at the notebook / stand up, eat, sleep; with the note open: keep it |
| C | open/close the phone (order on Takeout after the shift, file the report); while typing it is just a letter |
| ' | open the command console (Esc closes, Enter runs) |
| Click (seated or with the phone) | click with the screen cursor: shortcuts, buttons, windows (drag by the title bar), text fields; hover and mouse wheel (scroll) work under the cursor; highlighted words and the pin icon of a clue go to the case board |
| Mouse on the case board | drag cards; drop a fact on a question to answer it; click a document to read it |

- Player: 1.7 m capsule, radius 0.24 (slim enough for the doors) (`PLAYER` in `game/constants.ts`), eyes at 1.6 m, own collision (`player/bodyMotion.ts`) that slides along walls and door edges, steps over up to 20 cm and applies gravity.
- Console: `noclip` toggles the no-gravity, no-collision mode; `noroutine` unlocks the notebooks outside the routine (use at any time). In noclip, W/S flies in the look direction, A/D strafes, Space goes up, Ctrl goes down and Shift speeds up (`PLAYER.fly` / `PLAYER.flyRun`). Opening the console frees the mouse; closing it returns to the game.
- Light camera bob while walking, lowest when the foot lands, together with the sound of the step (`player/steps.ts`; stride in `PLAYER.stride`) and a soft dip when the elevator leaves and arrives, only for who is inside (`player/elevatorSway.ts`).
- Mouse: sudden jumps that the browser reports with the mouse locked are ignored (`game/mouseFilter.ts`), and the view stops at 88° up and down.
- Keys read by `event.code`: works on any keyboard layout.
- Seated at the notebook: camera locked, mouse moves the screen cursor (operating system at 1024 × 576), aim and E hint disappear. With a text field focused (password, Terminal, Notes), keys go to it and E becomes text; click outside to stand up with E.
- Work minigames: inbox is typed (E, C, Tab and ' belong to the game; Esc still pauses), sprint uses mouse and click, spreadsheet uses W A S D or arrows. Pausing freezes the round.
- Open note or phone locks walking.
- The game is saved every morning. While paused, the clock, the player and the notebook cursor wait.