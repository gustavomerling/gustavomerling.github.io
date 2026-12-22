import { Plus } from 'lucide-react';
import { SHEET, STRIP } from '../../../game/board';
import { findNode } from '../../../game/clues';
import { countAnswered } from '../../../game/questions';
import type { StoryData } from '../../../game/story';
import { useGame } from '../../../game/store';

/** Bottom of the board: what to do next here, and the documents already read that are not on it. */
export function BoardStrip({ story, picking }: { story: StoryData; picking: boolean }) {
  const pins = useGame((s) => s.pins);
  const links = useGame((s) => s.links);
  const found = useGame((s) => s.cluesFound);
  const draft = useGame((s) => s.reportDraft);
  const pinClue = useGame((s) => s.pinClue);
  const loose = found.filter((id) => !pins.some((p) => p.id === `clue:${id}`)).flatMap((id) => findNode(story, id) ?? []);
  const facts = pins.some((p) => p.id.startsWith('fact:'));
  const { answered, total } = countAnswered(story, draft);

  let hint = 'Drag a note onto the question it answers.';
  if (picking) hint = 'Now click the question it answers.';
  else if (pins.length < 2 && !loose.length) hint = 'The answers are in the notebook that came in the box.';
  else if (!facts) hint = 'Open a document and click its highlighted words to make notes.';
  else if (answered === total) hint = 'Every question has an answer. File the report.';
  else if (links.length) hint = 'Keep reading: the notebook has more.';

  return (
    <div className="board-strip" style={{ height: STRIP, width: SHEET.x - 40 }}>
      <p role="status">{hint}</p>
      {loose.length > 0 && (
        <ul aria-label="Read, not on the board">
          {loose.map((node) => (
            <li key={node.id}>
              <button type="button" onClick={() => pinClue(node.id)}>
                <Plus size={15} strokeWidth={3} aria-hidden /> {node.title}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
