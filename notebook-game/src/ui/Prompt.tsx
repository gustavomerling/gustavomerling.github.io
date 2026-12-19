import { useGame } from '../game/store';

/** Dica do E no centro, logo abaixo da mira. */
export function Prompt() {
  const prompt = useGame((s) => s.prompt);
  if (!prompt) return null;
  return (
    <div className="prompt">
      <kbd>E</kbd>
      <span>{prompt}</span>
    </div>
  );
}
