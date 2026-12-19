const CERAMIC = '#f1f1ee';

/** Xícara de café com a alça em pé do lado +x (à direita na mão). Origem no fundo. */
export function CupModel() {
  return (
    <>
      <mesh position={[0, 0.045, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.042, 0.033, 0.09, 24, 1, true]} />
        <meshStandardMaterial color={CERAMIC} roughness={0.35} side={2} />
      </mesh>
      <mesh position={[0, 0.003, 0]} castShadow>
        <cylinderGeometry args={[0.033, 0.03, 0.006, 24]} />
        <meshStandardMaterial color={CERAMIC} roughness={0.35} />
      </mesh>
      {/* café */}
      <mesh position={[0, 0.078, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.039, 24]} />
        <meshStandardMaterial color="#3b2416" roughness={0.2} />
      </mesh>
      {/* alça: meio anel vertical, aberto para dentro da xícara */}
      <mesh position={[0.039, 0.05, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
        <torusGeometry args={[0.022, 0.006, 8, 16, Math.PI]} />
        <meshStandardMaterial color={CERAMIC} roughness={0.35} />
      </mesh>
    </>
  );
}
