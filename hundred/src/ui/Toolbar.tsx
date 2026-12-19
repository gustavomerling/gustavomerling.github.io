import { MousePointer2, UserPlus } from 'lucide-react';
import type { ReactNode } from 'react';
import type { ToolKind } from '../game/config';
import { tr } from '../i18n';

/** Ferramentas da barra (o resto os humanos fazem sozinhos): `label` e `hint` são getters, lidos na hora de desenhar (seguem o idioma atual). */
export const TOOLS: { id: ToolKind; key: string; readonly label: string; readonly hint: string; icon: ReactNode }[] = [
  {
    id: 'select', key: '1', icon: <MousePointer2 size={22} />,
    get label() { return tr('Selecionar', 'Select'); },
    get hint() { return tr('Clique num humano para ver o inventário', 'Click a human to see their inventory'); },
  },
  {
    id: 'human', key: '2', icon: <UserPlus size={22} />,
    get label() { return tr('Humano', 'Human'); },
    get hint() { return tr('Clique num tile livre para soltar um humano', 'Click a free tile to drop a human'); },
  },
];

export function Toolbar({ tool, onTool }: { tool: ToolKind; onTool(t: ToolKind): void }) {
  const active = TOOLS.find((t) => t.id === tool)!;
  return (
    <div className="toolbar-wrap">
      <div className="tool-hint">{active.hint}</div>
      <div className="toolbar panel" role="toolbar" aria-label={tr('Ferramentas', 'Tools')}>
        {TOOLS.map((t) => (
          <button
            key={t.id}
            className={tool === t.id ? 'tool active' : 'tool'}
            aria-pressed={tool === t.id}
            aria-label={t.label}
            title={`${t.label} (${t.key})`}
            onClick={() => onTool(t.id)}
          >
            {t.icon}
            <span className="tool-key">{t.key}</span>
            <span className="tool-label">{t.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
