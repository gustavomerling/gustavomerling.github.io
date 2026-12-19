import { useGame } from '../game/store';

const CONTROLS: [string, string][] = [
  ['W A S D', 'andar'],
  ['Shift', 'correr'],
  ['Mouse', 'olhar'],
  ['E', 'interagir'],
  ['C', 'celular'],
  ['Esc', 'pausar'],
];

/** Tela de início/pausa: o clique trava o mouse (pointer lock) e começa. */
export function StartOverlay() {
  const locked = useGame((s) => s.locked);
  if (locked) return null;
  return (
    <div className="overlay" id="start-overlay">
      <h1>Caixa sem remetente</h1>
      <p className="hint">Clique para jogar</p>
      <ul className="controls">
        {CONTROLS.map(([k, v]) => (
          <li key={k}>
            <kbd>{k}</kbd>
            <span>{v}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
