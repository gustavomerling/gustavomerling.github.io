import { clueLines, findNode, storyClues } from '../../../../game/clues';
import { useGame } from '../../../../game/store';

/** Everything the player already read, to consult while writing the report. */
export function CaseNotes() {
  const story = useGame((s) => s.currentStory);
  const found = useGame((s) => s.cluesFound);
  const nodes = found.flatMap((id) => findNode(story, id) ?? []);

  return (
    <div className="bs-rep-notes">
      <p className="bs-gh-muted">
        Clues found: {nodes.length} of {storyClues(story).length}
      </p>
      {nodes.length === 0 && <p className="bs-gh-empty bs-gh-card">Nothing yet. The notebook in the box is where to look.</p>}
      {nodes.map((node) => (
        <article key={node.id} className="bs-gh-card bs-rep-note-card">
          <h3>{node.title}</h3>
          <span className="bs-gh-muted">{node.location}</span>
          {clueLines(node).map((line, i) => (
            <p key={i}>{line || '\u00a0'}</p>
          ))}
        </article>
      ))}
    </div>
  );
}
