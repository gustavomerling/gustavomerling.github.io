import { Part } from './Part';

// Loose sheets, a notebook and a pencil: the plan lifts them onto the desk with `lift`.
export function Papers() {
  return (
    <>
      <Part at={[0.01, 0.001, 0]} size={[0.21, 0.002, 0.29]} color="#e9e6dc" roughness={1} rot={[0, 0.12, 0]} />
      <Part at={[-0.01, 0.003, 0.01]} size={[0.21, 0.002, 0.29]} color="#f3f0e7" roughness={1} rot={[0, -0.08, 0]} />
      <Part at={[0.01, 0.011, 0.01]} size={[0.14, 0.014, 0.2]} color="#3d2a26" roughness={0.6} radius={0.003} rot={[0, 0.2, 0]} />
      <Part at={[0.05, 0.022, 0.02]} size={[0.008, 0.008, 0.14]} color="#c79a4b" roughness={0.4} rot={[0, 0.7, 0]} radius={0.003} />
    </>
  );
}
