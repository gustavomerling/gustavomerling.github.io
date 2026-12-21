import { useEffect, useMemo, useState } from 'react';
import { Check, ClipboardCopy, RotateCcw } from 'lucide-react';
import { ICON_GROUPS, ROUND1_DECIDED, type IconOption } from './iconCatalog';
import { loadSelection, saveSelection, selectionText, type IconSelection } from './iconSelection';
import { IconChoiceRow } from './IconChoiceRow';
import { usePageScroll } from './usePageScroll';
import './icons.css';

export function IconsPage() {
  usePageScroll();
  const [selection, setSelection] = useState<IconSelection>(() => loadSelection());
  const [copied, setCopied] = useState(false);

  useEffect(() => saveSelection(selection), [selection]);

  const text = useMemo(() => selectionText(selection), [selection]);
  const pending = ICON_GROUPS.flatMap((g) => g.entries).filter((e) => !ROUND1_DECIDED[e.key]).length;
  const done = Object.keys(selection).filter((k) => !ROUND1_DECIDED[k]).length;

  const pick = (key: string, option: IconOption) => setSelection((s) => ({ ...s, [key]: option }));

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="icons-page">
      <header className="icons-header">
        <div>
          <h1>Icon picker</h1>
          <p>
            Every icon is decided and applied (dashed cards show the final icon at 64 and 28). To open a new round, remove
            entries from ROUND1_DECIDED in iconCatalog.ts and they get radios again.
          </p>
        </div>
        <div className="icons-actions">
          <span className="icons-count">{done} / {pending} picked</span>
          <button type="button" onClick={copy}>
            {copied ? <Check size={14} /> : <ClipboardCopy size={14} />}
            {copied ? 'Copied' : 'Copy selection'}
          </button>
          <button type="button" className="icons-secondary" onClick={() => setSelection({})}>
            <RotateCcw size={14} /> Clear
          </button>
        </div>
      </header>

      {ICON_GROUPS.map((group) => (
        <section key={group.title} className="icons-group">
          <h2>{group.title}</h2>
          {group.note && <p className="icons-group-note">{group.note}</p>}
          <ul className="icons-grid">
            {group.entries.map((entry) => (
              <IconChoiceRow key={entry.key} entry={entry} picked={selection[entry.key]} onPick={(o) => pick(entry.key, o)} />
            ))}
          </ul>
        </section>
      ))}

      <section className="icons-group">
        <h2>Selection</h2>
        <p className="icons-group-note">This is what "Copy selection" copies. Paste it in the chat.</p>
        <textarea className="icons-output" readOnly value={text} rows={12} />
      </section>
    </div>
  );
}
