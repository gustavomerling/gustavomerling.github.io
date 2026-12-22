// Tells real mouse movement from the jumps some browsers report while the mouse is locked: one event worth half a
// screen, often followed by another that goes back. Untreated, each one turns the camera up to half a turn.

/** Movement of one event always taken as real, at 60 frames per second (slower frames gather more of it). */
const CALM = 90;
/** Never real, even when repeated. */
const ABSURD = 700;
/** How many times the recent movement an event may be before it needs the next one to agree. */
const LEAP = 6;
const FRAME = 1 / 60;

export type Motion = [dx: number, dy: number];

export function createMouseFilter() {
  let usual = 0; // recent size of an event
  let doubt: Motion | null = null; // a leap waiting for the next event
  let slow = 1; // how much slower than 60 fps the game runs

  return {
    /** Call every frame with its duration, in seconds. */
    frame(dt: number) {
      slow = Math.min(4, Math.max(1, dt / FRAME));
    },
    reset() {
      usual = 0;
      doubt = null;
    },
    /** The movement to apply, or null when the event must be ignored. A sudden flick only arrives one event later. */
    next(dx: number, dy: number): Motion | null {
      const size = Math.hypot(dx, dy);
      if (size > ABSURD * slow) {
        doubt = null;
        return null;
      }
      if (size <= Math.max(CALM * slow, usual * LEAP)) {
        usual = usual * 0.7 + size * 0.3;
        doubt = null;
        return [dx, dy];
      }
      const before = doubt;
      doubt = [dx, dy];
      if (!before) return null;
      const was = Math.hypot(...before);
      const agrees = (before[0] * dx + before[1] * dy) / (was * size) > 0.6 && size < was * 3 && was < size * 3;
      if (!agrees) return null;
      usual = size;
      doubt = null;
      return [dx + before[0], dy + before[1]];
    },
  };
}
