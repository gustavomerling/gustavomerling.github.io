import { useEffect, useState } from 'react';
import { RigidBody } from '@react-three/rapier';
import { CAR, ELEVATOR_TIMING, FLOOR_Y, WALL_H, WALL_T } from '../../game/constants';
import { useGame } from '../../game/store';
import { CallButton } from './CallButton';
import { Mirror } from '../parts/Mirror';
import { CeilingLight } from '../parts/CeilingLight';
import { Part } from '../furniture/Part';

const W = CAR.x1 - CAR.x0;
const D = CAR.z1 - CAR.z0;
const CX = (CAR.x0 + CAR.x1) / 2;
const CZ = (CAR.z0 + CAR.z1) / 2;
const METAL = '#8e9599';

/** Cabine do elevador, parada no andar atual. A viagem é um corte: a cabine e o jogador mudam de andar juntos. */
export function ElevatorCar() {
  const floor = useGame((s) => s.elevator.floor);
  const target = useGame((s) => s.elevator.target);
  const doorsOpen = useGame((s) => s.elevator.doorsOpen);
  const send = useGame((s) => s.sendElevator);
  const y = FLOOR_Y[floor];

  // espelho só reflete com as portas abertas; ao fechar, espera as folhas chegarem ao fim
  const [mirrorOn, setMirrorOn] = useState(doorsOpen);
  useEffect(() => {
    if (doorsOpen) {
      setMirrorOn(true);
      return;
    }
    const id = setTimeout(() => setMirrorOn(false), ELEVATOR_TIMING.slide * 1000);
    return () => clearTimeout(id);
  }, [doorsOpen]);

  return (
    <>
      {/* key: recria os corpos fixos quando a cabine muda de andar */}
      <RigidBody key={floor} type="fixed" colliders="cuboid" position={[0, y, 0]}>
          <mesh position={[CX, -0.1, CZ]} receiveShadow>
            <boxGeometry args={[W, 0.2, D]} />
            <meshStandardMaterial color="#3b3d3f" roughness={0.6} />
          </mesh>
          <mesh position={[CX, WALL_H / 2, CAR.z0 - WALL_T / 2]} castShadow receiveShadow>
            <boxGeometry args={[W, WALL_H, WALL_T]} />
            <meshStandardMaterial color={METAL} metalness={0.7} roughness={0.35} />
          </mesh>
          <mesh position={[CX, WALL_H / 2, CAR.z1 + WALL_T / 2]} castShadow receiveShadow>
            <boxGeometry args={[W, WALL_H, WALL_T]} />
            <meshStandardMaterial color={METAL} metalness={0.7} roughness={0.35} />
          </mesh>
          <mesh position={[CAR.x1 + WALL_T / 2, WALL_H / 2, CZ]} castShadow receiveShadow>
            <boxGeometry args={[WALL_T, WALL_H, D + WALL_T * 2]} />
            <meshStandardMaterial color={METAL} metalness={0.7} roughness={0.35} />
          </mesh>
      </RigidBody>
      <group position={[0, y, 0]}>
      {/* teto grosso e por cima das paredes, fazendo sombra: senão o sol entra na cabine */}
      <mesh position={[CX + WALL_T / 2, WALL_H + 0.2, CZ]} castShadow receiveShadow>
        <boxGeometry args={[W + WALL_T, 0.4, D + WALL_T * 2]} />
        <meshStandardMaterial color="#c9cccc" metalness={0.5} roughness={0.4} />
      </mesh>
      <CeilingLight position={[CX, WALL_H, CZ]} intensity={3} />
      {/* piso de borracha e espelho na parede do fundo (leste), olhando para a porta */}
      <Part at={[CX, 0.004, CZ]} size={[W - 0.02, 0.008, D - 0.02]} color="#202224" roughness={0.95} />
      <Mirror size={[1.7, 1.75]} position={[CAR.x1 - 0.012, 1.65, CZ]} rotationY={-Math.PI / 2} enabled={mirrorOn} />
      {/* corrimãos */}
      <Part at={[CAR.x1 - 0.06, 0.92, CZ]} size={[0.04, 0.04, D - 0.3]} color="#d7dadb" metalness={0.9} roughness={0.2} radius={0.018} />
      {[CAR.z0 + 0.06, CAR.z1 - 0.06].map((z) => (
        <Part key={z} at={[CX + 0.15, 0.92, z]} size={[W - 0.6, 0.04, 0.04]} color="#d7dadb" metalness={0.9} roughness={0.2} radius={0.018} />
      ))}
      {/* painel na parede sul, perto da porta, virado para o norte */}
      <CallButton
        position={[CAR.x0 + 0.35, 1.3, CAR.z1 - WALL_T / 2 - 0.01]}
        rotationY={Math.PI}
        label="Apertar 3º andar"
        lit={target === 'apt'}
        onPress={() => send('apt')}
      />
      <CallButton
        position={[CAR.x0 + 0.35, 1.05, CAR.z1 - WALL_T / 2 - 0.01]}
        rotationY={Math.PI}
        label="Apertar térreo"
        lit={target === 'lobby'}
        onPress={() => send('lobby')}
      />
      </group>
    </>
  );
}
