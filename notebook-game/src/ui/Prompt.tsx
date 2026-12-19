import { useGame } from '../game/store';

/** Dica do E no centro, logo abaixo da mira. */
export function Prompt() {
  const prompt = useGame((s) => s.prompt);
  const seated = useGame((s) => !!s.seat);
  if (!prompt || seated) return null; // sentado, a tela fica limpa (E continua levantando)
  return (
    <div className="prompt">
      <kbd>E</kbd>
      <span>{prompt}</span>
    </div>
  );
}
