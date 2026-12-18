import { House, Play, RotateCcw, Skull, Trophy } from 'lucide-react';

/** Vitória (todos os objetivos) ou fim (todos os humanos morreram). */
export function EndModal(p: { won: boolean; day: number; onContinue(): void; onRestart(): void; onMenu(): void }) {
  return (
    <div className="overlay dim">
      <div className={`menu-card small end ${p.won ? 'win' : 'lose'}`}>
        <div className="end-icon">{p.won ? <Trophy size={40} /> : <Skull size={40} />}</div>
        <h2>{p.won ? 'A vila está de pé!' : 'A clareira ficou vazia'}</h2>
        <p className="muted">
          {p.won
            ? `Você cumpriu todos os objetivos no dia ${p.day}. Pode continuar construindo à vontade.`
            : `Todos os humanos morreram no dia ${p.day}. Dá para soltar outro e tentar de novo.`}
        </p>
        <button className="btn primary big" onClick={p.onContinue}>
          <Play size={18} /> Continuar jogando
        </button>
        <button className="btn" onClick={p.onRestart}>
          <RotateCcw size={16} /> Recomeçar este mundo
        </button>
        <button className="btn ghost" onClick={p.onMenu}>
          <House size={16} /> Menu inicial
        </button>
      </div>
    </div>
  );
}
