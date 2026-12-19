import { BOX_SIZE } from './boxSize';

/** Caixa de papelão com fita. Origem no fundo da caixa. */
export function BoxModel() {
  const [w, h, d] = BOX_SIZE;
  return (
    <>
      <mesh position={[0, h / 2, 0]}>
        <boxGeometry args={[w, h, d]} />
        <meshStandardMaterial color="#b0875a" roughness={0.95} />
      </mesh>
      <mesh position={[0, h + 0.001, 0]}>
        <boxGeometry args={[0.07, 0.002, d + 0.002]} />
        <meshStandardMaterial color="#c9b48d" roughness={0.6} />
      </mesh>
      <mesh position={[0.12, h + 0.002, -0.1]}>
        <boxGeometry args={[0.14, 0.002, 0.09]} />
        <meshStandardMaterial color="#eeeeea" roughness={0.9} />
      </mesh>
    </>
  );
}
