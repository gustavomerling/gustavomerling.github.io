import { House, Play, RotateCcw, Skull, Trophy } from 'lucide-react';
import { tr } from '../i18n';

/** Vitória (todos os objetivos) ou fim (todos os humanos morreram). */
export function EndModal(p: { won: boolean; day: number; onContinue(): void; onRestart(): void; onMenu(): void }) {
  return (
    <div className="overlay dim">
      <div className={`menu-card small end ${p.won ? 'win' : 'lose'}`}>
        <div className="end-icon">{p.won ? <Trophy size={40} /> : <Skull size={40} />}</div>
        <h2>{p.won ? tr('A vila está de pé!', 'The village stands!') : tr('A clareira ficou vazia', 'The clearing is empty')}</h2>
        <p className="muted">
          {p.won
            ? tr(`Você cumpriu todos os objetivos no dia ${p.day}. Pode continuar construindo à vontade.`, `You completed every objective on day ${p.day}. Feel free to keep building.`)
            : tr(`Todos os humanos morreram no dia ${p.day}. Dá para soltar outro e tentar de novo.`, `Every human died on day ${p.day}. You can drop another one and try again.`)}
        </p>
        <button className="btn primary big" onClick={p.onContinue}>
          <Play size={18} /> {tr('Continuar jogando', 'Keep playing')}
        </button>
        <button className="btn" onClick={p.onRestart}>
          <RotateCcw size={16} /> {tr('Recomeçar este mundo', 'Restart this world')}
        </button>
        <button className="btn ghost" onClick={p.onMenu}>
          <House size={16} /> {tr('Menu inicial', 'Main menu')}
        </button>
      </div>
    </div>
  );
}
