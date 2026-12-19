import { Part } from '../furniture/Part';

const KRAFT = '#c8a678';

/** Sacola de papel do delivery, boca dobrada e grampeada, com o adesivo vermelho do app. Origem no fundo. */
export function FoodModel() {
  return (
    <>
      <Part at={[0, 0.13, 0]} size={[0.26, 0.26, 0.16]} color={KRAFT} roughness={0.95} radius={0.006} />
      <Part at={[0, 0.28, 0]} size={[0.25, 0.05, 0.03]} color="#bd9b6c" roughness={0.95} radius={0.006} rot={[0.1, 0, 0]} />
      <Part at={[0, 0.3, 0.014]} size={[0.025, 0.012, 0.004]} color="#cfd3d6" metalness={0.8} roughness={0.3} />
      <Part at={[0, 0.15, 0.081]} size={[0.13, 0.08, 0.003]} color="#c8202e" roughness={0.6} />
      <Part at={[0, 0.15, 0.0828]} size={[0.07, 0.018, 0.001]} color="#f4f0ea" roughness={0.6} />
      {/* nota fiscal presa ao lado */}
      <Part at={[0.131, 0.17, 0]} size={[0.002, 0.11, 0.06]} color="#f4f2ec" roughness={1} />
    </>
  );
}
