import { RigidBody } from '@react-three/rapier';
import { CAR, FLOOR_Y, WALL_H, WALL_T } from '../../game/constants';
import { useGame } from '../../game/store';
import { CallButton } from './CallButton';

const W = CAR.x1 - CAR.x0;
const D = CAR.z1 - CAR.z0;
const CX = (CAR.x0 + CAR.x1) / 2;
const CZ = (CAR.z0 + CAR.z1) / 2;
const METAL = '#8e9599';

/** Cabine do elevador, parada no andar atual. A viagem é um corte: a cabine e o jogador mudam de andar juntos. */
export function ElevatorCar() {
  const floor = useGame((s) => s.elevator.floor);
  const target = useGame((s) => s.elevator.target);
  const send = useGame((s) => s.sendElevator);
  const y = FLOOR_Y[floor];

  return (
    <>
      {/* key: recria os corpos fixos quando a cabine muda de andar */}
      <RigidBody key={floor} type="fixed" colliders="cuboid" position={[0, y, 0]}>
          <mesh position={[CX, -0.1, CZ]}>
            <boxGeometry args={[W, 0.2, D]} />
            <meshStandardMaterial color="#3b3d3f" roughness={0.6} />
          </mesh>
          <mesh position={[CX, WALL_H / 2, CAR.z0 - WALL_T / 2]}>
            <boxGeometry args={[W, WALL_H, WALL_T]} />
            <meshStandardMaterial color={METAL} metalness={0.7} roughness={0.35} />
          </mesh>
          <mesh position={[CX, WALL_H / 2, CAR.z1 + WALL_T / 2]}>
            <boxGeometry args={[W, WALL_H, WALL_T]} />
            <meshStandardMaterial color={METAL} metalness={0.7} roughness={0.35} />
          </mesh>
          <mesh position={[CAR.x1 + WALL_T / 2, WALL_H / 2, CZ]}>
            <boxGeometry args={[WALL_T, WALL_H, D + WALL_T * 2]} />
            <meshStandardMaterial color={METAL} metalness={0.7} roughness={0.35} />
          </mesh>
      </RigidBody>
      <group position={[0, y, 0]}>
      <mesh position={[CX, WALL_H + 0.05, CZ]}>
        <boxGeometry args={[W, 0.1, D]} />
        <meshStandardMaterial color="#d9dcdc" emissive="#f2f5ff" emissiveIntensity={0.6} />
      </mesh>
      <pointLight position={[CX, WALL_H - 0.3, CZ]} intensity={3} distance={4} decay={1.6} color="#eaf0ff" />
      {/* painel na parede sul, perto da porta, virado para o norte */}
      <CallButton
        position={[CAR.x0 + 0.35, 1.3, CAR.z1 - 0.01]}
        rotationY={Math.PI}
        label="Apertar 3º andar"
        lit={target === 'apt'}
        onPress={() => send('apt')}
      />
      <CallButton
        position={[CAR.x0 + 0.35, 1.05, CAR.z1 - 0.01]}
        rotationY={Math.PI}
        label="Apertar térreo"
        lit={target === 'lobby'}
        onPress={() => send('lobby')}
      />
      </group>
    </>
  );
}
