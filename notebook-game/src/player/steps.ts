import { MathUtils } from 'three';
import { PLAYER } from '../game/constants';
import { playerBridge } from './playerBridge';

const BOB = 0.025; // m, up and down
const MOVING = 0.1; // m/s

/** Counts the steps by the ground covered. Returns the height of the camera bob: lowest when the foot lands. */
export function createSteps() {
  let walked = 0.5; // in steps; the first foot lands half a step after leaving
  let sway = 0; // the bob comes and goes smoothly
  return (speed: number, dt: number) => {
    const moving = speed > MOVING;
    sway = MathUtils.damp(sway, moving ? 1 : 0, 9, dt);
    if (moving) {
      const [walk, run] = PLAYER.stride;
      const before = Math.floor(walked);
      walked += (speed * dt) / MathUtils.clamp(MathUtils.mapLinear(speed, PLAYER.walk, PLAYER.run, walk, run), walk, run);
      if (Math.floor(walked) !== before) playerBridge.steps++;
    } else if (sway < 0.01) walked = 0.5;
    return -Math.cos(walked * Math.PI * 2) * BOB * sway;
  };
}
