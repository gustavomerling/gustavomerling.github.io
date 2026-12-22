import { useState } from 'react';
import { debugParams } from '../../game/debugParams';
import { questionsFor } from '../../game/questions';
import { readSave } from '../../game/save';
import { useGame } from '../../game/store';
import { generateStory, type Difficulty } from '../../game/story';
import { Label } from '../kit/Label';
import { DIFFICULTIES } from './difficulties';

/** How big the mystery is: the questions the report has to answer. */
export function DifficultyScreen() {
  const showStory = useGame((s) => s.showStory);
  const setMenuScreen = useGame((s) => s.setMenuScreen);
  const [save] = useState(readSave);

  // The preview tells the whole solution: only developers see it.
  const select = (level: Difficulty) => showStory(generateStory(level, useGame.getState().playerName), debugParams.devmode);

  return (
    <Label
      wide
      foot={
        <button type="button" className="label-link" onClick={() => setMenuScreen('main')}>
          Back
        </button>
      }
    >
      <h2 className="label-title is-small">How much do you want to find out?</h2>
      <p className="label-text">
        Every game is a new mystery. {save ? `Starting one replaces your save from day ${save.day}.` : 'A case takes a few in-game days.'}
      </p>
      <div className="label-rows">
        {DIFFICULTIES.map(({ id, label, desc }) => (
          <button key={id} type="button" className="label-row" onClick={() => select(id)}>
            <span className="level-name">{label}</span>
            <small className="level-desc">{desc}</small>
            <small className="level-count">{questionsFor(id).length} questions</small>
          </button>
        ))}
      </div>
    </Label>
  );
}
