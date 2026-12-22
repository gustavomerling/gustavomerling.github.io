import { CAR, DOOR_H, FLOOR_Y, PORTAL_JAMB as JAMB, WALL_T, type Floor } from '../../game/constants';
import { Part } from '../furniture/Part';
import { FloorDisplay } from './FloorDisplay';

const DEPTH = 0.03;
const STEEL = '#8c9295';
const FACE = CAR.x0 - WALL_T / 2;
const MID = (CAR.doorZ0 + CAR.doorZ1) / 2;

// Steel frame around the elevator opening on a floor, sill and the display above it.
export function Portal({ floor }: { floor: Floor }) {
  const x = FACE - DEPTH / 2 + 0.005;
  return (
    <group position={[0, FLOOR_Y[floor], 0]}>
      {[CAR.doorZ0 - JAMB / 2, CAR.doorZ1 + JAMB / 2].map((z) => (
        <Part key={z} at={[x, DOOR_H / 2, z]} size={[DEPTH, DOOR_H, JAMB]} color={STEEL} metalness={0.8} roughness={0.35} />
      ))}
      <Part at={[x, DOOR_H + 0.05, MID]} size={[DEPTH, 0.1, CAR.doorZ1 - CAR.doorZ0 + JAMB * 2]} color={STEEL} metalness={0.8} roughness={0.35} />
      <Part at={[CAR.x0 - WALL_T / 4, 0.003, MID]} size={[WALL_T / 2 + 0.06, 0.006, CAR.doorZ1 - CAR.doorZ0]} color="#6d7275" metalness={0.8} roughness={0.4} />
      <FloorDisplay position={[FACE - 0.002, DOOR_H + 0.27, MID]} rotationY={-Math.PI / 2} />
    </group>
  );
}
