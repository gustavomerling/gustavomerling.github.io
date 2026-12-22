import { useState } from 'react';
import { readSave } from '../../game/save';
import { useGame } from '../../game/store';
import { Label } from '../kit/Label';
import { LabelRow } from '../kit/LabelRow';
import { Masthead } from '../kit/Masthead';
import { ClearData } from './ClearData';

/** The label of the box: from nobody, to the player. */
export function MainMenu() {
  const playerName = useGame((s) => s.playerName);
  const setMenuScreen = useGame((s) => s.setMenuScreen);
  const continueGame = useGame((s) => s.continueGame);
  const [save] = useState(readSave);

  return (
    <Label foot={<ClearData />}>
      <Masthead>
        <dl>
          <div>
            <dt>From</dt>
            <dd aria-label="Nobody" />
          </div>
          <div>
            <dt>To</dt>
            <dd>
              {playerName}
              <button type="button" className="label-link" onClick={() => setMenuScreen('name')}>
                Change
              </button>
            </dd>
          </div>
        </dl>
      </Masthead>
      <nav className="label-rows">
        {save && (
          <LabelRow primary onClick={continueGame} note={`Day ${save.day}`}>
            Continue
          </LabelRow>
        )}
        <LabelRow primary={!save} onClick={() => setMenuScreen('difficulty')}>
          New game
        </LabelRow>
        <LabelRow onClick={() => setMenuScreen('graphics')}>Graphics</LabelRow>
      </nav>
    </Label>
  );
}
