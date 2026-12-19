import { Award, Play } from 'lucide-react';
import type { Objective } from '../game/config';
import { tr } from '../i18n';

/** Conquista: aparece (com o jogo pausado) a cada objetivo cumprido e conta o que o jogador fez. */
export function AchievementModal(p: { objective: Objective; done: number; total: number; onClose(): void }) {
  return (
    <div className="overlay dim">
      <div className="menu-card small end achievement" role="dialog" aria-modal="true" aria-labelledby="ach-title">
        <div className="end-icon">
          <Award size={44} />
        </div>
        <span className="ach-kicker">{tr('Conquista', 'Achievement')} · {p.done}/{p.total}</span>
        <h2 id="ach-title">{p.objective.feat}</h2>
        <p className="muted">
          {tr('Objetivo cumprido:', 'Objective complete:')} {p.objective.label}
          {p.objective.progress ? ` (${p.objective.progress})` : ''}
        </p>
        <button className="btn primary big" autoFocus onClick={p.onClose}>
          <Play size={18} /> {tr('Continuar', 'Continue')}
        </button>
      </div>
    </div>
  );
}
