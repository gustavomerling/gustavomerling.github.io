import type { Collider } from './types';

const COLOR = '#4ade80';

// Wireframe of a bone collider plus a dot on the joint (debug view).
export function ColliderShape({ collider: c }: { collider: Collider }) {
  const mat = <meshBasicMaterial color={COLOR} wireframe transparent opacity={0.55} depthTest={false} />;
  return (
    <>
      <mesh renderOrder={2}>
        <sphereGeometry args={[0.018, 8, 6]} />
        <meshBasicMaterial color="#facc15" depthTest={false} />
      </mesh>
      {c.kind === 'capsule' && (
        <mesh position={[0, ((c.axis === 'down' ? -1 : 1) * c.length) / 2, 0]} renderOrder={1}>
          <capsuleGeometry args={[c.radius, Math.max(0.001, c.length - c.radius * 2), 3, 8]} />
          {mat}
        </mesh>
      )}
      {c.kind === 'sphere' && (
        <mesh position={c.center} renderOrder={1}>
          <sphereGeometry args={[c.radius, 10, 8]} />
          {mat}
        </mesh>
      )}
      {c.kind === 'box' && (
        <mesh position={c.center} renderOrder={1}>
          <boxGeometry args={c.size} />
          {mat}
        </mesh>
      )}
    </>
  );
}
