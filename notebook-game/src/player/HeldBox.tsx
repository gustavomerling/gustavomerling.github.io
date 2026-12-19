import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group, Vector3 } from 'three';
import { useGame } from '../game/store';
import { BoxModel } from '../world/box/BoxModel';

const OFFSET = new Vector3(0, -0.55, -0.62);
const v = new Vector3();
const dir = new Vector3();

/** A caixa nas mãos: segue a câmera e não colide. `userData.noRay` tira a caixa do raio do E. */
export function HeldBox() {
  const carried = useGame((s) => s.box.carried);
  const ref = useRef<Group>(null);
  useFrame(({ camera }) => {
    const g = ref.current;
    if (!g) return;
    v.copy(OFFSET).applyQuaternion(camera.quaternion);
    g.position.copy(camera.position).add(v);
    camera.getWorldDirection(dir);
    g.rotation.set(0, Math.atan2(-dir.x, -dir.z), 0);
  });
  if (!carried) return null;
  return (
    <group ref={ref} userData={{ noRay: true }}>
      <BoxModel />
    </group>
  );
}
