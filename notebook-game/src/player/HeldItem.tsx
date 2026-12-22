import { useLayoutEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group, Vector3 } from 'three';
import { useGame } from '../game/store';
import { ItemModel } from '../world/items/ItemModel';
import { HELD_OFFSET } from './heldPose';

const v = new Vector3();
const dir = new Vector3();

// The item in hand: follows the camera and does not collide. `userData.noRay` removes it from the E ray.
export function HeldItem() {
  const held = useGame((s) => s.held);
  const bodyOn = useGame((s) => s.graphics.body);
  const ref = useRef<Group>(null);

  // Without the body the item would cast a shadow of its own, floating.
  useLayoutEffect(() => {
    ref.current?.traverse((o) => {
      o.castShadow = bodyOn;
    });
  }, [held, bodyOn]);

  useFrame(({ camera }) => {
    const g = ref.current;
    if (!g || !held) return;
    v.copy(HELD_OFFSET[held]).applyQuaternion(camera.quaternion);
    g.position.copy(camera.position).add(v);
    camera.getWorldDirection(dir);
    g.rotation.set(0, Math.atan2(-dir.x, -dir.z), 0);
  });
  if (!held) return null;
  return (
    <group ref={ref} userData={{ noRay: true }}>
      <ItemModel id={held} />
    </group>
  );
}
