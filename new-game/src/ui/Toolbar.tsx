import { Axe, Eraser, Flame, Footprints, MousePointer2, Pickaxe, UserPlus } from 'lucide-react';
import type { ReactNode } from 'react';
import type { ToolKind } from '../game/config';

export const TOOLS: { id: ToolKind; key: string; label: string; hint: string; icon: ReactNode }[] = [
  { id: 'select', key: '1', label: 'Selecionar', hint: 'Clique num humano para ver o inventário', icon: <MousePointer2 size={22} /> },
  { id: 'human', key: '2', label: 'Humano', hint: 'Clique num tile livre para soltar um humano', icon: <UserPlus size={22} /> },
  { id: 'chop', key: '3', label: 'Cortar', hint: 'Clique numa árvore para marcar o corte', icon: <Axe size={22} /> },
  { id: 'mine', key: '4', label: 'Minerar', hint: 'Clique num bloco de pedra para marcar', icon: <Pickaxe size={22} /> },
  { id: 'path', key: '5', label: 'Caminho', hint: 'Arraste para pintar caminho (1 pedra) ou ponte sobre a água (2 madeiras)', icon: <Footprints size={22} /> },
  { id: 'torch', key: '6', label: 'Tocha', hint: 'Clique onde quer uma tocha (1 galho + 1 madeira)', icon: <Flame size={22} /> },
  { id: 'erase', key: '7', label: 'Apagar', hint: 'Arraste para tirar marcações', icon: <Eraser size={22} /> },
];

export function Toolbar({ tool, onTool }: { tool: ToolKind; onTool(t: ToolKind): void }) {
  const active = TOOLS.find((t) => t.id === tool)!;
  return (
    <div className="toolbar-wrap">
      <div className="tool-hint">{active.hint}</div>
      <div className="toolbar panel" role="toolbar" aria-label="Ferramentas">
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
