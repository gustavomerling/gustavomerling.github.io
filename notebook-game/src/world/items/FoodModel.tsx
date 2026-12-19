/** Sacola de entrega com a faixa vermelha do app. Origem no fundo. */
export function FoodModel() {
  return (
    <>
      <mesh position={[0, 0.14, 0]}>
        <boxGeometry args={[0.26, 0.28, 0.16]} />
        <meshStandardMaterial color="#c8a678" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.17, 0]}>
        <boxGeometry args={[0.262, 0.06, 0.162]} />
        <meshStandardMaterial color="#c8202e" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[0.12, 0.04, 0.01]} />
        <meshStandardMaterial color="#b0905f" roughness={0.95} />
      </mesh>
    </>
  );
}
