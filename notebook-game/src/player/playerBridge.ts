import { Vector3 } from 'three';

// Mutable bridge between the Player (Rapier) and the game logic, without re-render.
export const playerBridge = {
  pos: new Vector3(),
  // Where the body looks (Y rotation) and the ground speed, for the player model.
  yaw: 0,
  speed: 0,
  // Counts the steps: one each time a foot lands (the sound follows it).
  steps: 0,
  // Counts E presses that ran an action (the body plays 'interact').
  interacts: 0,
  // Extra push (m) for the next frame, e.g. off the elevator doors as they close.
  push: { x: 0, z: 0 },
  pendingDy: 0,
  // Absolute teleport (feet) looking at `yawDeg`, applied on the next frame.
  pendingTo: null as { pos: [number, number, number]; yawDeg: number } | null,
  teleportBy(dy: number) {
    this.pendingDy += dy;
  },
  teleportTo(pos: [number, number, number], yawDeg: number) {
    this.pendingTo = { pos, yawDeg };
  },
};
