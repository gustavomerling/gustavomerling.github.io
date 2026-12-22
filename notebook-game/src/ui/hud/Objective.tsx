import { useShallow } from 'zustand/react/shallow';
import { objectiveOf } from '../../game/objective';
import { useGame } from '../../game/store';
import { Key } from '../kit/Key';
import { Compass } from './Compass';

/** What to do now and why, under the compass that shows where. */
export function Objective() {
  const { text, why, key } = useGame(useShallow(objectiveOf));
  const walking = useGame((s) => !s.seat && !s.modal);
  return (
    <div className="objective">
      {walking && <Compass />}
      <div key={text} className="objective-text" role="status">
        <strong>
          {text}
          {key && <Key>{key}</Key>}
        </strong>
        <p>{why}</p>
      </div>
    </div>
  );
}
