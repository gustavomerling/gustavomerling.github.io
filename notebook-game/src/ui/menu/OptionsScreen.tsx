import { useGame } from '../../game/store';
import { GraphicsOptions } from '../kit/GraphicsOptions';
import { Label } from '../kit/Label';
import { SoundOptions } from '../kit/SoundOptions';

export function OptionsScreen() {
  const setMenuScreen = useGame((s) => s.setMenuScreen);
  return (
    <Label
      wide
      foot={
        <button type="button" className="label-link" onClick={() => setMenuScreen('main')}>
          Back
        </button>
      }
    >
      <h2 className="label-title is-small">Options</h2>
      <SoundOptions />
      <GraphicsOptions />
    </Label>
  );
}
