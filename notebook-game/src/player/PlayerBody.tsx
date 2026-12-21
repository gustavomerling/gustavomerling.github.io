import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group } from 'three';
import { PLAYER, PLAYER_LAYER } from '../game/constants';
import { useGame } from '../game/store';
import { Animator } from '../character/animator';
import { Character } from '../character/Character';
import { characterById } from '../character/characters';
import { playerBridge } from './playerBridge';
import { pickGait } from '../character/gait';

const DEF = characterById('player');

/**
 * Player body. Stays on PLAYER_LAYER: the first-person camera does not see it,
 * but mirrors and shadows do. Clips follow speed, held item and E presses.
 */
export function PlayerBody() {
  const root = useRef<Group>(null);
  const animator = useMemo(() => new Animator(), []);
  const seenInteracts = useRef(playerBridge.interacts);

  useLayoutEffect(() => {
    root.current?.traverse((o) => o.layers.set(PLAYER_LAYER));
  });

  useFrame(() => {
    const g = root.current;
    if (!g) return;
    const s = useGame.getState();
    g.visible = !s.seat;
    if (!g.visible) return;
    g.position.copy(playerBridge.pos);
    g.rotation.y = playerBridge.yaw;
    const gait = pickGait(playerBridge.speed, PLAYER.walk, PLAYER.run);
    animator.setBase(gait.clip);
    animator.timeScale = gait.timeScale;
    animator.setOverlay(s.held ? 'hold' : null);
    if (playerBridge.interacts !== seenInteracts.current) {
      seenInteracts.current = playerBridge.interacts;
      animator.play('interact');
    }
  });

  return (
    <group ref={root} userData={{ noRay: true }}>
      <Character def={DEF} animator={animator} />
    </group>
  );
}
