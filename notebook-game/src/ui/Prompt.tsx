import { useGame } from '../game/store';

// E hint in the center, just below the crosshair.
export function Prompt() {
  const prompt = useGame((s) => s.prompt);
  const seated = useGame((s) => !!s.seat);
  if (!prompt || seated) return null; // seated, the screen stays clean (E still stands up)
  return (
    <div className="prompt">
      <kbd>E</kbd>
      <span>{prompt}</span>
    </div>
  );
}
