import { CircleQuestionMark, House, Play, RotateCcw } from 'lucide-react';
import { tr, type Lang } from '../i18n';
import { LangToggle } from './LangToggle';

export function PauseMenu(p: { seed: string; lang: Lang; onLang(l: Lang): void; onResume(): void; onRestart(): void; onMenu(): void; onHelp(): void }) {
  return (
    <div className="overlay dim" onClick={p.onResume}>
      <div className="menu-card small" onClick={(e) => e.stopPropagation()}>
        <h2>{tr('Pausado', 'Paused')}</h2>
        <p className="muted">{tr('Mundo', 'World')}: {p.seed}</p>
        <button className="btn primary big" onClick={p.onResume}>
          <Play size={18} /> {tr('Continuar', 'Continue')}
        </button>
        <button className="btn" onClick={p.onRestart}>
          <RotateCcw size={16} /> {tr('Recomeçar este mundo', 'Restart this world')}
        </button>
        <button className="btn" onClick={p.onHelp}>
          <CircleQuestionMark size={16} /> {tr('Como jogar', 'How to play')}
        </button>
        <button className="btn ghost" onClick={p.onMenu}>
          <House size={16} /> {tr('Menu inicial', 'Main menu')}
        </button>
        <LangToggle lang={p.lang} onLang={p.onLang} />
      </div>
    </div>
  );
}
