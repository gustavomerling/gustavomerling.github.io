import { Languages } from 'lucide-react';
import type { Lang } from '../i18n';

/** Escolha do idioma (PT / EN). */
export function LangToggle(p: { lang: Lang; onLang(l: Lang): void }) {
  return (
    <div className="lang" role="group" aria-label="Idioma / Language">
      <Languages size={18} className="muted" />
      {(['pt', 'en'] as Lang[]).map((l) => (
        <button key={l} className={`btn ghost ${p.lang === l ? 'on' : ''}`} aria-pressed={p.lang === l} onClick={() => p.onLang(l)}>
          {l === 'pt' ? 'Português' : 'English'}
        </button>
      ))}
    </div>
  );
}
