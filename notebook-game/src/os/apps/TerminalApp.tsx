import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useGame } from '../../game/store';
import { formatClock } from '../../game/routine';
import { FILE_SYSTEMS, childByName, findNode, folderPath, type FsFolder } from '../data/files';

type Line = { text: string; dim?: boolean };

const HELP: Line[] = [
  { text: 'Comandos disponíveis:' },
  { text: '  help            esta lista' },
  { text: '  ls [pasta]      lista arquivos' },
  { text: '  cd <pasta|..>   entra numa pasta' },
  { text: '  cat <arquivo>   mostra o conteúdo' },
  { text: '  pwd             pasta atual' },
  { text: '  whoami          usuário atual' },
  { text: '  date            data e hora do jogo' },
  { text: '  perfil          notebook atual' },
  { text: '  echo <texto>    repete o texto' },
  { text: '  neofetch        resumo do sistema' },
  { text: '  clear           limpa a tela' },
];

/** Terminal fictício: só lê o sistema de arquivos do jogo, sem tocar no computador de verdade. */
export function TerminalApp() {
  const profile = useGame((s) => s.osProfile);
  const day = useGame((s) => s.day);
  const minutes = useGame((s) => s.minutes);
  const root = FILE_SYSTEMS[profile];
  const [cwdId, setCwdId] = useState(root.id);
  const [lines, setLines] = useState<Line[]>([{ text: 'Terminal do Caixa sem remetente. Digite "help".', dim: true }]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setCwdId(root.id);
    setLines([{ text: 'Terminal do Caixa sem remetente. Digite "help".', dim: true }]);
    setHistory([]);
  }, [root]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' });
  }, [lines]);

  const trail = folderPath(root, cwdId) ?? [root];
  const cwd = (findNode(root, cwdId)?.kind === 'folder' ? findNode(root, cwdId) : root) as FsFolder;
  const prompt = `${profile === 'work' ? 'trabalho' : 'marina'}:${trail.map((f) => f.name).join('/')}$`;

  const run = (raw: string) => {
    const trimmed = raw.trim();
    const out: Line[] = [{ text: `${prompt} ${trimmed}` }];
    if (!trimmed) {
      setLines((l) => [...l, { text: '' }]);
      return;
    }
    const [cmd, ...args] = trimmed.split(/\s+/);
    const arg = args.join(' ');
    const push = (...next: Line[]) => setLines((l) => [...l, ...out, ...next]);

    switch (cmd.toLowerCase()) {
      case 'help':
        push(...HELP);
        break;
      case 'clear':
        setLines([]);
        break;
      case 'ls': {
        const target = arg ? childByName(cwd, arg) : cwd;
        if (!target) push({ text: `ls: "${arg}" não encontrado` });
        else if (target.kind === 'file') push({ text: target.name });
        else if (!target.children.length) push({ text: '(vazio)' });
        else
          push(
            ...target.children.map((c) => ({
              text: c.kind === 'folder' ? `${c.name}/` : c.name,
              dim: c.kind === 'folder',
            })),
          );
        break;
      }
      case 'cd': {
        if (!arg || arg === '~' || arg === '/') {
          setCwdId(root.id);
          push({ text: '' });
        } else if (arg === '..') {
          const parent = trail.length > 1 ? trail[trail.length - 2] : root;
          setCwdId(parent.id);
          push({ text: '' });
        } else {
          const target = childByName(cwd, arg);
          if (target?.kind === 'folder') {
            setCwdId(target.id);
            push({ text: '' });
          } else {
            push({ text: `cd: "${arg}" não é uma pasta` });
          }
        }
        break;
      }
      case 'cat': {
        if (!arg) {
          push({ text: 'uso: cat <arquivo>' });
          break;
        }
        const target = childByName(cwd, arg);
        if (target?.kind === 'file') push(...target.content.split('\n').map((text) => ({ text })));
        else push({ text: `cat: "${arg}" não encontrado` });
        break;
      }
      case 'pwd':
        push({ text: `/${trail.map((f) => f.name).join('/')}` });
        break;
      case 'whoami':
        push({ text: profile === 'work' ? 'voce' : 'marina' });
        break;
      case 'date':
        push({ text: `Dia ${day} — ${formatClock(minutes)}` });
        break;
      case 'perfil':
        push({ text: profile === 'work' ? 'notebook de trabalho (limpo)' : 'notebook herdado (bagunçado)' });
        break;
      case 'echo':
        push({ text: arg });
        break;
      case 'neofetch':
        push(
          { text: '  CaixaOS 0.1' },
          { text: `  perfil: ${profile === 'work' ? 'Trabalho' : 'Herdado'}` },
          { text: '  tela:   640 × 360' },
          { text: `  janelas abertas: ${useGame.getState().osWindows.length}` },
        );
        break;
      default:
        push({ text: `${cmd}: comando não encontrado. Digite "help".` });
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const raw = input;
    if (raw.trim()) setHistory((h) => [...h, raw.trim()]);
    setHistIdx(-1);
    setInput('');
    run(raw);
    inputRef.current?.focus();
  };

  return (
    <div className="app-terminal" onClick={() => inputRef.current?.focus()}>
      <div className="terminal-log">
        {lines.map((l, i) => (
          <div key={i} className={l.dim ? 'dim' : undefined}>
            {l.text || '\u00a0'}
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <form className="terminal-form" onSubmit={onSubmit}>
        <span className="terminal-prompt">{prompt}</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowUp' && history.length) {
              e.preventDefault();
              const idx = histIdx < 0 ? history.length - 1 : Math.max(0, histIdx - 1);
              setHistIdx(idx);
              setInput(history[idx]);
            } else if (e.key === 'ArrowDown' && histIdx >= 0) {
              e.preventDefault();
              const idx = histIdx + 1;
              if (idx >= history.length) {
                setHistIdx(-1);
                setInput('');
              } else {
                setHistIdx(idx);
                setInput(history[idx]);
              }
            }
          }}
          autoComplete="off"
          spellCheck={false}
          aria-label="Comando"
        />
      </form>
    </div>
  );
}
