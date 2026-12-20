import { useGame } from '../game/store';

/** Black screen for the day change, with "Day N". */
export function Fade() {
  const fade = useGame((s) => s.fade);
  return (
    <div className={`fade${fade ? ' on' : ''}`}>
      <span>{fade}</span>
    </div>
  );
}
