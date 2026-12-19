import { Vector3 } from 'three';

// Ponte mutável entre o Player (Rapier) e a lógica do jogo, sem re-render.
export const playerBridge = {
  pos: new Vector3(),
  pendingDy: 0,
  teleportBy(dy: number) {
    this.pendingDy += dy;
  },
};
