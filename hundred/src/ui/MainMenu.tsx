import { useState } from 'react';
import { Dices, CircleQuestionMark, Play } from 'lucide-react';
import { GAME_NAME, tr, type Lang } from '../i18n';
import { LangToggle } from './LangToggle';
import { randomSeed } from './seed';

/** Tela inicial: título, semente do mundo, idioma e começar. O mapa passeia ao fundo. */
export function MainMenu(p: { seed: string; lang: Lang; onLang(l: Lang): void; onStart(seed: string): void; onHelp(): void }) {
  const [value, setValue] = useState(p.seed);
  const start = () => p.onStart(value.trim() || randomSeed());
  return (
    <div className="overlay menu-screen">
      <div className="menu-card">
        <h1 className="title">{GAME_NAME}</h1>
        <span className="tagline">{tr('uma vila de blocos', 'a village of blocks')}</span>
        <p className="subtitle">
          {tr(
            'Solte humanos num mundo de blocos e ajude a vila a sobreviver: fogo, pesca, casas, prédios, tochas e caminhos.',
            'Drop humans into a world of blocks and help the village survive: fire, fishing, houses, buildings, torches and paths.',
          )}
        </p>
        <label className="field">
          <span>{tr('Semente do mundo', 'World seed')}</span>
          <div className="row">
            <input value={value} onChange={(e) => setValue(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && start()} aria-label={tr('Semente', 'Seed')} />
            <button className="btn ghost icon" title={tr('Semente aleatória', 'Random seed')} aria-label={tr('Semente aleatória', 'Random seed')} onClick={() => setValue(randomSeed())}>
              <Dices size={18} />
            </button>
          </div>
        </label>
        <button className="btn primary big" onClick={start}>
          <Play size={18} /> {tr('Novo jogo', 'New game')}
        </button>
        <button className="btn ghost" onClick={p.onHelp}>
          <CircleQuestionMark size={16} /> {tr('Como jogar', 'How to play')}
        </button>
        <LangToggle lang={p.lang} onLang={p.onLang} />
      </div>
    </div>
  );
}
