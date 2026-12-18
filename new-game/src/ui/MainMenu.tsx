import { useState } from 'react';
import { Dices, CircleQuestionMark, Play } from 'lucide-react';
import { randomSeed } from './seed';

/** Tela inicial: título, semente do mundo e começar. O mapa passeia ao fundo. */
export function MainMenu({ seed, onStart, onHelp }: { seed: string; onStart(seed: string): void; onHelp(): void }) {
  const [value, setValue] = useState(seed);
  const start = () => onStart(value.trim() || randomSeed());
  return (
    <div className="overlay menu-screen">
      <div className="menu-card">
        <h1 className="title">Clareira</h1>
        <p className="subtitle">Solte humanos num mundo de blocos e ajude a vila a sobreviver: fogo, pesca, casas, tochas e caminhos.</p>
        <label className="field">
          <span>Semente do mundo</span>
          <div className="row">
            <input value={value} onChange={(e) => setValue(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && start()} aria-label="Semente" />
            <button className="btn ghost icon" title="Semente aleatória" aria-label="Semente aleatória" onClick={() => setValue(randomSeed())}>
              <Dices size={18} />
            </button>
          </div>
        </label>
        <button className="btn primary big" onClick={start}>
          <Play size={18} /> Novo jogo
        </button>
        <button className="btn ghost" onClick={onHelp}>
          <CircleQuestionMark size={16} /> Como jogar
        </button>
      </div>
    </div>
  );
}
