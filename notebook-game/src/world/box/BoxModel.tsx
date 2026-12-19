import { Part } from '../furniture/Part';
import { BOX_SIZE } from './boxSize';

const CARDBOARD = '#b0875a';

/** Caixa de papelão com a emenda das abas, fita, etiqueta em branco e cantos gastos. Origem no fundo. */
export function BoxModel() {
  const [w, h, d] = BOX_SIZE;
  return (
    <>
      <Part at={[0, h / 2, 0]} size={[w, h, d]} color={CARDBOARD} roughness={0.95} radius={0.006} />
      {/* emenda das abas de cima */}
      <Part at={[0, h + 0.0005, 0]} size={[w - 0.01, 0.001, 0.004]} color="#7b5a38" roughness={1} />
      {/* fita no topo e descendo pelas laterais */}
      <Part at={[0, h + 0.0012, 0]} size={[w + 0.002, 0.0015, 0.06]} color="#c9b48d" roughness={0.45} />
      {[-1, 1].map((s) => (
        <Part key={s} at={[s * (w / 2 + 0.0008), h - 0.04, 0]} size={[0.0015, 0.08, 0.06]} color="#c9b48d" roughness={0.45} />
      ))}
      {/* etiqueta sem remetente */}
      <Part at={[w * 0.22, h + 0.002, -d * 0.25]} size={[0.14, 0.0015, 0.09]} color="#eeeeea" roughness={0.9} />
      {[0, 1, 2].map((i) => (
        <Part key={i} at={[w * 0.22 - 0.01, h + 0.003, -d * 0.25 - 0.02 + i * 0.018]} size={[0.09, 0.0005, 0.004]} color="#55595e" roughness={1} />
      ))}
      {/* setas "este lado para cima" */}
      <Part at={[-w * 0.3, h * 0.6, d / 2 + 0.0008]} size={[0.05, 0.07, 0.001]} color="#3c2a1a" roughness={1} />
    </>
  );
}
