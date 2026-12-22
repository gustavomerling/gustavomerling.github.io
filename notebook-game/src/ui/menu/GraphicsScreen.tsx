import { useGame } from '../../game/store';
import { GraphicsOptions } from '../kit/GraphicsOptions';
import { Label } from '../kit/Label';

export function GraphicsScreen() {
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
      <h2 className="label-title is-small">Graphics</h2>
      <GraphicsOptions />
    </Label>
  );
}
