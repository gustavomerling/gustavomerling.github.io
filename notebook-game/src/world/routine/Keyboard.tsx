import { Part } from '../furniture/Part';

const COLS = 14;
const ROWS = 5;
const KEY = 0.0175;

/** Teclado e trackpad do notebook aberto (em cima da base, teclas perto da dobradiça em −z). */
export function Keyboard() {
  const x0 = -((COLS - 1) * KEY) / 2;
  const z0 = -0.085;
  return (
    <>
      <Part at={[0, 0.0162, -0.048]} size={[0.27, 0.001, 0.094]} color="#1c1e21" roughness={0.9} />
      {Array.from({ length: COLS * ROWS }, (_, i) => {
        const c = i % COLS;
        const r = Math.floor(i / COLS);
        // barra de espaço: só no meio da última fileira
        if (r === ROWS - 1 && c > 4 && c < 9) return c === 5 ? <Part key={i} at={[x0 + 6.5 * KEY, 0.0172, z0 + r * KEY]} size={[KEY * 4 - 0.003, 0.0012, KEY - 0.003]} color="#2c2f33" roughness={0.7} /> : null;
        return <Part key={i} at={[x0 + c * KEY, 0.0172, z0 + r * KEY]} size={[KEY - 0.003, 0.0012, KEY - 0.003]} color="#2c2f33" roughness={0.7} />;
      })}
      <Part at={[0, 0.0162, 0.06]} size={[0.11, 0.0008, 0.07]} color="#8c9196" metalness={0.4} roughness={0.25} />
    </>
  );
}
