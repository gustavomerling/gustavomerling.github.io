/** Xícara de café. Origem no fundo. */
export function CupModel() {
  return (
    <>
      <mesh position={[0, 0.045, 0]}>
        <cylinderGeometry args={[0.042, 0.034, 0.09, 16]} />
        <meshStandardMaterial color="#f1f1ee" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.085, 0]}>
        <cylinderGeometry args={[0.038, 0.038, 0.004, 16]} />
        <meshStandardMaterial color="#3b2416" roughness={0.3} />
      </mesh>
      <mesh position={[0.052, 0.05, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.018, 0.005, 6, 12]} />
        <meshStandardMaterial color="#f1f1ee" roughness={0.4} />
      </mesh>
    </>
  );
}
