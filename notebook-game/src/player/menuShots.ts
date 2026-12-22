// Where the camera is while a menu is open: the real apartment behind the label, drifting slowly.
import type { Camera } from 'three';
import type { MenuScreen } from '../game/slices/menu';
import type { Vec3 } from '../game/places';

interface Shot {
  eye: Vec3;
  target: Vec3;
  /** Meters the camera slides to each side. */
  drift: Vec3;
}

const HALLWAY: Shot = { eye: [5.1, 9.75, 1.35], target: [2.2, 9.42, 1.02], drift: [0.12, 0.03, 0.08] };

const INTRO_SHOTS: Shot[] = [
  { eye: [5.5, 10.55, -0.75], target: [7.05, 9.72, -2.05], drift: [0.14, 0.02, 0.08] },
  { eye: [6.9, 10.7, -0.5], target: [2.6, 9.5, -3.9], drift: [0.2, 0.03, 0.05] },
  { eye: [3.7, 9.62, 1.5], target: [2.45, 9.22, 0.45], drift: [0.1, 0.04, 0.05] },
  { eye: [5.0, 10.35, -2.7], target: [3.9, 9.8, -4.7], drift: [0.1, 0.02, 0.05] },
];

const shotOf = (screen: MenuScreen, page: number) => (screen === 'intro' ? INTRO_SHOTS[page] : undefined) ?? HALLWAY;

const PERIOD = 26;

export function applyMenuShot(camera: Camera, screen: MenuScreen, page: number, time: number) {
  const { eye, target, drift } = shotOf(screen, page);
  const k = Math.sin((time * Math.PI * 2) / PERIOD);
  camera.position.set(eye[0] + drift[0] * k, eye[1] + drift[1] * k, eye[2] + drift[2] * k);
  camera.lookAt(...target);
}
