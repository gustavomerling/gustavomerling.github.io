import { useGame } from '../../game/store';
import { Key } from '../kit/Key';

/** What E does with the thing in the center of the view. Seated, the hint is with the other keys. */
export function Prompt() {
  const prompt = useGame((s) => s.prompt);
  const seated = useGame((s) => !!s.seat);
  if (!prompt || seated) return null;
  return (
    <div className="prompt">
      <Key>E</Key> {prompt}
    </div>
  );
}
