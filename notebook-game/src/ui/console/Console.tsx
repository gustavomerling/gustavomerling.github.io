import { useEffect, useRef, useState } from 'react';
import { Terminal } from 'lucide-react';
import { useGame } from '../../game/store';
import { lockPointer, unlockPointer } from '../../game/pointerLock';
import { isTyping } from '../../interaction/typing';
import './console.css';

// Command console: opens with ' (quote), closes with Esc and runs the text on Enter.
export function Console() {
  const open = useGame((s) => s.consoleOpen);
  const log = useGame((s) => s.consoleLog);
  const runCommand = useGame((s) => s.runCommand);
  const input = useRef<HTMLInputElement>(null);
  const output = useRef<HTMLDivElement>(null);
  const [text, setText] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat) return;
      const s = useGame.getState();
      if (!s.consoleOpen) {
        if (e.code !== 'Quote' && e.key !== "'") return;
        if (isTyping() || s.fade) return;
        e.preventDefault();
        unlockPointer();
        s.setConsoleOpen(true);
      } else if (e.code === 'Escape') {
        e.preventDefault();
        s.setConsoleOpen(false);
        if (s.playing && !s.menuScreen) lockPointer();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (open) input.current?.focus();
    else setText('');
  }, [open]);

  useEffect(() => {
    const el = output.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [log, open]);

  if (!open) return null;
  return (
    <div className="console">
      <div className="console-head">
        <Terminal size={14} />
        <span>Console</span>
        <span className="console-hint">Esc closes</span>
      </div>
      <div className="console-log" ref={output}>
        {log.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
      </div>
      <form
        className="console-form"
        onSubmit={(e) => {
          e.preventDefault();
          runCommand(text);
          setText('');
        }}
      >
        <span className="console-prompt">&gt;</span>
        <input
          ref={input}
          value={text}
          onChange={(e) => setText(e.target.value)}
          spellCheck={false}
          autoComplete="off"
          aria-label="Command"
        />
      </form>
    </div>
  );
}
