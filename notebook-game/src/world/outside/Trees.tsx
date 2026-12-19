import { TREES } from './layout';

/** Árvores simples: tronco e copa em três esferas achatadas. */
export function Trees() {
  return (
    <>
      {TREES.map(([x, z, h], i) => (
        <group key={i} position={[x, 0, z]} rotation={[0, i * 1.7, 0]}>
          <mesh position={[0, h * 0.25, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.1, 0.16, h * 0.5, 8]} />
            <meshStandardMaterial color="#4e3b2c" roughness={1} />
          </mesh>
          {[
            [0, 0.62, 0, 0.36],
            [0.35, 0.55, 0.2, 0.26],
            [-0.3, 0.7, -0.15, 0.27],
          ].map(([ox, oy, oz, r], k) => (
            <mesh key={k} position={[ox * h * 0.4, oy * h, oz * h * 0.4]} scale={[1, 0.8, 1]} castShadow receiveShadow>
              <icosahedronGeometry args={[r * h, 1]} />
              <meshStandardMaterial color={k === 1 ? '#3f6130' : '#35552a'} roughness={1} flatShading />
            </mesh>
          ))}
        </group>
      ))}
    </>
  );
}
