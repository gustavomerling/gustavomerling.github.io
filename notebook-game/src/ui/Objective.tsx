import { CircleDot } from 'lucide-react';
import { useShallow } from 'zustand/react/shallow';
import { useGame } from '../game/store';
import { objectiveOf } from '../game/objective';

/** O próximo passo da rotina, no canto de cima à direita. */
export function Objective() {
  const { text, key } = useGame(useShallow(objectiveOf));
  const day = useGame((s) => s.day);
  return (
    <div className="objective">
      <div className="objective-day">Dia {day}</div>
      <div className="objective-text">
        <CircleDot size={14} />
        <span>{text}</span>
        {key && <kbd>{key}</kbd>}
      </div>
    </div>
  );
}
