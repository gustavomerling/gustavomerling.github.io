import { ClueText } from '../../device/ClueText';

/** A note of the victim that matters to the case: to read, not to edit, with its facts as links. */
export function NoteReader({ name, content }: { name: string; content: string }) {
  return (
    <>
      <div className="app-toolbar">
        <strong className="notes-name">{name}</strong>
        <span className="notes-state">Read only</span>
      </div>
      <div className="notes-text">
        {content.split('\n').map((line, i) => (
          <p key={i}>{line ? <ClueText text={line} /> : '\u00a0'}</p>
        ))}
      </div>
    </>
  );
}
