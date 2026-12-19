import { Vector3 } from 'three';

// Ponte mutável entre o Player (Rapier) e a lógica do jogo, sem re-render.
export const playerBridge = {
  pos: new Vector3(),
  /** Para onde o corpo olha (rotação Y) e a velocidade no chão, para o modelo do jogador. */
  yaw: 0,
  speed: 0,
  pendingDy: 0,
  /** Teleporte absoluto (pés) com o olhar para `yawDeg`, aplicado no próximo quadro. */
  pendingTo: null as { pos: [number, number, number]; yawDeg: number } | null,
  teleportBy(dy: number) {
    this.pendingDy += dy;
  },
  teleportTo(pos: [number, number, number], yawDeg: number) {
    this.pendingTo = { pos, yawDeg };
  },
};
