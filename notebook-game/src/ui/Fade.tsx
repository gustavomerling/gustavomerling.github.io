import { useGame } from '../game/store';

/** Tela preta da troca de dia, com "Dia N". */
export function Fade() {
  const fade = useGame((s) => s.fade);
  return (
    <div className={`fade${fade ? ' on' : ''}`}>
      <span>{fade}</span>
    </div>
  );
}
