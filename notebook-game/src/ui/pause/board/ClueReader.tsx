import { clueLines } from '../../../game/clues';
import type { DiscoveryNode } from '../../../game/discovery';
import { ClueText } from '../../../device/ClueText';

/** A document of the board, open to read again. Its facts are still links. */
export function ClueReader({ node, onClose }: { node: DiscoveryNode; onClose: () => void }) {
  return (
    <div className="reader" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <article>
        <header>
          <h2>{node.title}</h2>
          <p>{node.location}</p>
        </header>
        <div className="reader-text">
          {clueLines(node).map((line, i) => (
            <p key={i}>{line ? <ClueText clueId={node.id} text={line} /> : '\u00a0'}</p>
          ))}
        </div>
        <button type="button" className="ui-btn" onClick={onClose} autoFocus>
          Back to the board
        </button>
      </article>
    </div>
  );
}
