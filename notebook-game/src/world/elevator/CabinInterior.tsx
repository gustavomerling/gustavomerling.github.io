import { CAR, type Floor } from '../../game/constants';
import { useGame } from '../../game/store';
import { signTexture } from '../materials/signs';
import { Part } from '../furniture/Part';
import { Mirror } from '../parts/Mirror';
import { CallButton } from './CallButton';
import { FloorDisplay } from './FloorDisplay';

const W = CAR.x1 - CAR.x0;
const D = CAR.z1 - CAR.z0;
const CX = (CAR.x0 + CAR.x1) / 2;
const CZ = (CAR.z0 + CAR.z1) / 2;
const STEEL = '#d7dadb';
const WOOD = '#6b4d38';

// Side walls: inner face and the direction to the inside.
const SIDES = [
  { z: CAR.z0, into: 1 },
  { z: CAR.z1, into: -1 },
] as const;

// Button panel on the south wall, near the door.
const PANEL_X = CAR.x0 + 0.35;
const PANEL_Z = CAR.z1 - 0.012;
const BUTTONS: { floor: Floor; y: number; mark: string; label: string }[] = [
  { floor: 'apt', y: 1.32, mark: '3', label: 'Press 3rd floor' },
  { floor: 'lobby', y: 1.08, mark: 'G', label: 'Press ground floor' },
];

// Finish of the cabin: carpet, wood and steel on the walls, mirror and button panel. Heights from the cabin floor.
export function CabinInterior() {
  const target = useGame((s) => s.elevator.target);
  const send = useGame((s) => s.sendElevator);
  return (
    <>
      <Part at={[CX, 0.004, CZ]} size={[W - 0.02, 0.008, D - 0.02]} color="#3a3d40" roughness={0.95} texture="carpet" />

      {/* wood below, steel seams above, on the side walls */}
      {SIDES.map(({ z, into }) => (
        <group key={z}>
          <Part at={[CX, 0.5, z + into * 0.006]} size={[W - 0.04, 0.72, 0.012]} color={WOOD} roughness={0.5} texture="grain" />
          <Part at={[CX, 0.07, z + into * 0.009]} size={[W - 0.02, 0.14, 0.018]} color="#5f6568" metalness={0.8} roughness={0.35} />
          {[-1 / 3, 1 / 3].map((f) => (
            <Part key={f} at={[CX + f * W * 0.98, 1.75, z + into * 0.002]} size={[0.008, 1.76, 0.004]} color="#4d5356" metalness={0.6} roughness={0.5} />
          ))}
          <Part at={[CX + 0.2, 0.92, z + into * 0.06]} size={[W - 0.7, 0.04, 0.04]} color={STEEL} metalness={0.9} roughness={0.2} radius={0.018} />
        </group>
      ))}

      {/* back wall (east): mirror facing the door, wood below and handrail */}
      <Mirror size={[1.7, 1.55]} position={[CAR.x1 - 0.012, 1.75, CZ]} rotationY={-Math.PI / 2} />
      <Part at={[CAR.x1 - 0.006, 0.5, CZ]} size={[0.012, 0.72, D - 0.04]} color={WOOD} roughness={0.5} texture="grain" />
      <Part at={[CAR.x1 - 0.009, 0.07, CZ]} size={[0.018, 0.14, D - 0.02]} color="#5f6568" metalness={0.8} roughness={0.35} />
      <Part at={[CAR.x1 - 0.06, 0.92, CZ]} size={[0.04, 0.04, D - 0.3]} color={STEEL} metalness={0.9} roughness={0.2} radius={0.018} />

      {/* button panel, facing north */}
      <Part at={[PANEL_X, 1.32, CAR.z1 - 0.005]} size={[0.24, 0.8, 0.01]} color="#b4babd" metalness={0.85} roughness={0.3} radius={0.004} />
      <FloorDisplay position={[PANEL_X, 1.6, CAR.z1 - 0.01]} rotationY={Math.PI} width={0.16} />
      {BUTTONS.map((b) => (
        <group key={b.floor}>
          <CallButton position={[PANEL_X, b.y, PANEL_Z]} rotationY={Math.PI} label={b.label} lit={target === b.floor} onPress={() => send(b.floor)} />
          <mesh position={[PANEL_X + 0.085, b.y, PANEL_Z]} rotation={[0, Math.PI, 0]}>
            <planeGeometry args={[0.035, 0.035]} />
            <meshStandardMaterial map={signTexture(b.mark, { ink: '#f2f2ee', back: '#26282a', ratio: 1, font: '700 {px}px Arial, sans-serif' })} roughness={0.5} />
          </mesh>
        </group>
      ))}
    </>
  );
}
