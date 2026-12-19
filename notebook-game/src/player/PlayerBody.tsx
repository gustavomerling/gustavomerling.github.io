import { useLayoutEffect, useRef, type RefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group } from 'three';
import { PLAYER_LAYER } from '../game/constants';
import { useGame } from '../game/store';
import { Part } from '../world/furniture/Part';
import { playerBridge } from './playerBridge';
import { BODY } from './bodyLook';

/**
 * Corpo do jogador. Fica na camada PLAYER_LAYER: a câmera em primeira pessoa não o vê,
 * mas espelhos e sombras sim. Olha para −z local; pernas e braços balançam ao andar.
 */
export function PlayerBody() {
  const root = useRef<Group>(null);
  const legL = useRef<Group>(null);
  const legR = useRef<Group>(null);
  const armL = useRef<Group>(null);
  const armR = useRef<Group>(null);
  const phase = useRef(0);
  const amp = useRef(0);

  useLayoutEffect(() => {
    root.current?.traverse((o) => o.layers.set(PLAYER_LAYER));
  });

  useFrame((_, rawDt) => {
    const g = root.current;
    if (!g) return;
    const s = useGame.getState();
    g.visible = !s.seat;
    if (!g.visible) return;
    const dt = Math.min(rawDt, 0.05);
    g.position.copy(playerBridge.pos);
    g.rotation.y = playerBridge.yaw;
    const sp = playerBridge.speed;
    amp.current += (Math.min(sp / 1.7, 1.3) - amp.current) * Math.min(1, dt * 8);
    phase.current += dt * sp * 3.4;
    const swing = Math.sin(phase.current) * 0.55 * amp.current;
    legL.current!.rotation.x = swing;
    legR.current!.rotation.x = -swing;
    armL.current!.rotation.x = -swing * 0.8;
    armR.current!.rotation.x = s.held ? 1.1 : swing * 0.8;
  });

  const { skin, hoodie, jeans, shoe, hair } = BODY;
  const leg = (side: number, ref: RefObject<Group | null>) => (
    <group ref={ref} position={[side * 0.1, 0.92, 0]}>
      <Part at={[0, -0.42, 0]} size={[0.15, 0.84, 0.16]} color={jeans} radius={0.05} />
      <Part at={[0, -0.87, -0.04]} size={[0.13, 0.09, 0.27]} color={shoe} radius={0.035} roughness={0.6} />
    </group>
  );
  const arm = (side: number, ref: RefObject<Group | null>) => (
    <group ref={ref} position={[side * 0.255, 1.43, 0]}>
      <Part at={[0, -0.29, 0]} size={[0.11, 0.6, 0.12]} color={hoodie} radius={0.05} />
      <mesh position={[0, -0.63, 0]} castShadow>
        <sphereGeometry args={[0.05, 12, 10]} />
        <meshStandardMaterial color={skin} roughness={0.7} />
      </mesh>
    </group>
  );

  return (
    <group ref={root} userData={{ noRay: true }}>
      {leg(-1, legL)}
      {leg(1, legR)}
      <Part at={[0, 1.18, 0]} size={[0.4, 0.58, 0.23]} color={hoodie} radius={0.08} />
      <Part at={[0, 1.42, 0.1]} size={[0.3, 0.12, 0.08]} color={hoodie} radius={0.04} />
      {arm(-1, armL)}
      {arm(1, armR)}
      <mesh position={[0, 1.5, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.055, 0.1, 12]} />
        <meshStandardMaterial color={skin} roughness={0.7} />
      </mesh>
      <mesh position={[0, 1.62, 0]} scale={[1, 1.12, 1]} castShadow>
        <sphereGeometry args={[0.105, 20, 16]} />
        <meshStandardMaterial color={skin} roughness={0.7} />
      </mesh>
      <mesh position={[0, 1.67, 0.018]} scale={[1.05, 0.95, 1.05]} castShadow>
        <sphereGeometry args={[0.108, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        <meshStandardMaterial color={hair} roughness={0.9} />
      </mesh>
      <Part at={[0, 1.61, -0.108]} size={[0.025, 0.04, 0.03]} color={skin} radius={0.01} roughness={0.7} />
    </group>
  );
}
