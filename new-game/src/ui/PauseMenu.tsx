import { CircleQuestionMark, House, Play, RotateCcw } from 'lucide-react';

export function PauseMenu(p: { seed: string; onResume(): void; onRestart(): void; onMenu(): void; onHelp(): void }) {
  return (
    <div className="overlay dim" onClick={p.onResume}>
      <div className="menu-card small" onClick={(e) => e.stopPropagation()}>
        <h2>Pausado</h2>
        <p className="muted">Mundo: {p.seed}</p>
        <button className="btn primary big" onClick={p.onResume}>
          <Play size={18} /> Continuar
        </button>
        <button className="btn" onClick={p.onRestart}>
          <RotateCcw size={16} /> Recomeçar este mundo
        </button>
        <button className="btn" onClick={p.onHelp}>
          <CircleQuestionMark size={16} /> Como jogar
        </button>
        <button className="btn ghost" onClick={p.onMenu}>
          <House size={16} /> Menu inicial
        </button>
      </div>
    </div>
  );
}
