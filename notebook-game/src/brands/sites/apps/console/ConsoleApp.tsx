import { useRef, useState } from 'react';
import { AppBrandRow } from '../AppBrandRow';

interface ConsoleAppProps {
  mobile: boolean;
  palette: string[];
}

interface Line {
  text: string;
  echo?: boolean;
}

const BANNER: Line[] = [
  { text: 'Oblivion Console — type "help" to begin.' },
  { echo: true, text: 'help' },
  { text: '  ls        list files        whoami     current account' },
  { text: '  date      today           echo ...   repeat text' },
  { text: '  clear     clear screen    exit       (ignored, like all good advice)' },
];

/** Console terminal preview with a tiny command set. */
export function ConsoleApp({ mobile, palette }: ConsoleAppProps) {
  const [lines, setLines] = useState<Line[]>(BANNER);
  const [draft, setDraft] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const run = (raw: string) => {
    const cmd = raw.trim();
    const [name, ...rest] = cmd.split(/\s+/);
    const out: Line[] = [{ echo: true, text: cmd }];
    switch (name.toLowerCase()) {
      case 'help':
        out.push({ text: '  ls        list files        whoami     current account' });
        out.push({ text: '  date      today           echo ...   repeat text' });
        out.push({ text: '  clear     clear screen    exit       (ignored, like all good advice)' });
        break;
      case 'ls':
        out.push({ text: 'Documents  Pictures  Downloads  key-notes.txt' });
        break;
      case 'whoami':
        out.push({ text: 'signed-in (Oblivion account)' });
        break;
      case 'date':
        out.push({ text: new Date().toString() });
        break;
      case 'echo':
        out.push({ text: rest.join(' ') });
        break;
      case 'clear':
        setLines([]);
        return;
      case 'exit':
        out.push({ text: 'There is no exit. There is only the prompt.' });
        break;
      case '':
        break;
      default:
        out.push({ text: `${name}: command not found. Like hope.` });
    }
    setLines((prev) => [...prev, ...out]);
  };

  return (
    <div className={`bs-native${mobile ? ' bs-native--mobile' : ''}`}>
      <AppBrandRow brandId="terminal" name="Console" palette={palette} />
      <div
        className="bs-console"
        onClick={() => inputRef.current?.focus()}
        role="presentation"
      >
        {lines.map((line, i) =>
          line.echo ? (
            <p key={i} className="bs-console-echo">
              <span>&gt; </span>
              {line.text}
            </p>
          ) : (
            <p key={i}>{line.text}</p>
          ),
        )}
        <form
          className="bs-console-form"
          onSubmit={(e) => {
            e.preventDefault();
            run(draft);
            setDraft('');
          }}
        >
          <span aria-hidden>&gt;</span>
          <input
            ref={inputRef}
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            aria-label="Terminal input"
            autoComplete="off"
            spellCheck={false}
          />
        </form>
      </div>
    </div>
  );
}
