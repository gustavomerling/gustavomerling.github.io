import { useEffect, useRef, useState, type FormEvent } from 'react';
import { scrollInContainer } from '../../brands/sites/scrollWithinSite';
import { useGame } from '../../game/store';
import { formatClock } from '../../game/routine';
import { ClueText } from '../../device/ClueText';
import { PinBar } from '../../device/PinBar';
import { clueOfItem } from '../../device/deviceItems';
import { useClueLocked } from '../../device/useClue';
import { useFileSystem } from '../../device/useFileSystem';
import { DEMO_SENDER } from '../profile';
import { childByName, findNode, folderPath, type FsFolder } from '../data/files';

/** `clue`: the text belongs to this clue. `pin`: the line is its pin bar. */
type Line = { text: string; dim?: boolean; clue?: string; pin?: boolean };

const HELP: Line[] = [
  { text: 'Available commands:' },
  { text: '  help            this list' },
  { text: '  ls [folder]     lists files' },
  { text: '  cd <folder|..>  enters a folder' },
  { text: '  cat <file>      shows the content' },
  { text: '  unlock <file> <password or date>' },
  { text: '  history         what was typed here before' },
  { text: '  pwd             current folder' },
  { text: '  whoami          current user' },
  { text: '  date            game date and time' },
  { text: '  profile         current notebook' },
  { text: '  echo <text>     repeats the text' },
  { text: '  neofetch        system summary' },
  { text: '  clear           clears the screen' },
];

// What whoever used this notebook typed before: points at the files of the System folder, if any.
function pastCommands(root: FsFolder): Line[] {
  const system = root.children.find((c) => c.id === 'system');
  const files = system?.kind === 'folder' ? system.children : [];
  if (!files.length) return [{ text: '(empty)' }];
  return ['cd System', ...files.map((f) => `cat ${f.name}`), 'clear'].map((text, i) => ({ text: `  ${141 + i}  ${text}` }));
}

// Fictional terminal: only reads the game file system, does not touch the real computer.
export function TerminalApp() {
  const profile = useGame((s) => s.osProfile);
  const day = useGame((s) => s.day);
  const minutes = useGame((s) => s.minutes);
  const root = useFileSystem();
  const isLocked = useClueLocked();
  const user = useGame((s) => (s.currentStory?.sender ?? DEMO_SENDER).toLowerCase());
  const [cwdId, setCwdId] = useState(root.id);
  const [lines, setLines] = useState<Line[]>([{ text: 'Legacy Terminal. Type "help".', dim: true }]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setCwdId(root.id);
    setLines([{ text: 'Legacy Terminal. Type "help".', dim: true }]);
    setHistory([]);
  }, [root]);

  useEffect(() => {
    if (endRef.current) scrollInContainer(endRef.current, { block: 'end' });
  }, [lines]);

  const trail = folderPath(root, cwdId) ?? [root];
  const cwd = (findNode(root, cwdId)?.kind === 'folder' ? findNode(root, cwdId) : root) as FsFolder;
  const prompt = `${profile === 'work' ? 'work' : user}:${trail.map((f) => f.name).join('/')}$`;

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
        if (!target) push({ text: `ls: "${arg}" not found` });
        else if (target.kind === 'file') push({ text: target.name });
        else if (!target.children.length) push({ text: '(empty)' });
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
            push({ text: `cd: "${arg}" is not a folder` });
          }
        }
        break;
      }
      case 'cat': {
        if (!arg) {
          push({ text: 'usage: cat <file>' });
          break;
        }
        const target = childByName(cwd, arg);
        if (target?.kind !== 'file') push({ text: `cat: "${arg}" not found` });
        else if (isLocked(target.id)) push({ text: `cat: ${target.name} is protected. Try: unlock ${target.name} <password>` });
        else {
          const clue = clueOfItem(target.id) ?? undefined;
          push(...target.content.split('\n').map((text) => ({ text, clue })), ...(clue ? [{ text: '', clue, pin: true }] : []));
          if (clue) useGame.getState().findClue(clue);
        }
        break;
      }
      case 'unlock': {
        const [name, ...key] = args;
        const target = name ? childByName(cwd, name) : null;
        const clue = target ? clueOfItem(target.id) : null;
        if (!target || !clue || !isLocked(target.id)) push({ text: name ? `unlock: "${name}" is not protected` : 'usage: unlock <file> <password>' });
        else if (useGame.getState().openClue(clue, key.join(' '))) push({ text: `${target.name} unlocked. Now: cat ${target.name}` });
        else push({ text: 'unlock: wrong password' });
        break;
      }
      case 'history':
        push(...pastCommands(root));
        break;
      case 'pwd':
        push({ text: `/${trail.map((f) => f.name).join('/')}` });
        break;
      case 'whoami':
        push({ text: profile === 'work' ? 'you' : user });
        break;
      case 'date':
        push({ text: `Day ${day} — ${formatClock(minutes)}` });
        break;
      case 'profile':
        push({ text: profile === 'work' ? 'work notebook (clean)' : 'inherited notebook (messy)' });
        break;
      case 'echo':
        push({ text: arg });
        break;
      case 'neofetch':
        push(
          { text: '  Legacy OS 1.0' },
          { text: `  profile: ${profile === 'work' ? 'Work' : 'Inherited'}` },
          { text: '  display: 1024 × 576' },
          { text: `  open windows: ${useGame.getState().osWindows.length}` },
        );
        break;
      default:
        push({ text: `${cmd}: command not found. Type "help".` });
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
            {l.clue && l.pin ? <PinBar clueId={l.clue} shown="all" /> : l.clue && l.text ? <ClueText clueId={l.clue} text={l.text} /> : l.text || '\u00a0'}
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
          aria-label="Command"
        />
      </form>
    </div>
  );
}
