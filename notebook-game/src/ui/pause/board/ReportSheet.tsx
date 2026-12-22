import { X } from 'lucide-react';
import { rowHeight, SHEET, BOARD } from '../../../game/board';
import { countAnswered, questionsFor } from '../../../game/questions';
import type { ReportBlank } from '../../../game/report';
import type { StoryData } from '../../../game/story';
import { useGame } from '../../../game/store';

interface ReportSheetProps {
  story: StoryData;
  /** A note is selected or being dragged: the questions wait for it. */
  picking: boolean;
  over: ReportBlank | null;
  onPick: (blank: ReportBlank) => void;
}

/** The police report on the board: every question of the case and the answer so far. */
export function ReportSheet({ story, picking, over, onPick }: ReportSheetProps) {
  const draft = useGame((s) => s.reportDraft);
  const disconnect = useGame((s) => s.disconnect);
  const pending = useGame((s) => !!s.reportPending);
  const last = useGame((s) => s.reportResults[0]);
  const openPhoneOn = useGame((s) => s.openPhoneOn);
  const questions = questionsFor(story.difficulty);
  const { answered, total } = countAnswered(story, draft);
  const row = rowHeight(questions.length);

  return (
    <section className={`sheet${picking ? ' is-picking' : ''}`} style={{ left: SHEET.x, top: SHEET.y, width: SHEET.w, height: BOARD.h - SHEET.y * 2 }}>
      <header style={{ height: SHEET.head }}>
        <h2>Police report</h2>
        <p>
          {answered} of {total} questions answered
        </p>
      </header>
      <ol>
        {questions.map(({ blank, ask }) => {
          const value = draft?.[blank]?.trim();
          return (
            <li key={blank} data-blank={blank} className={`${value ? 'has-answer' : ''}${over === blank ? ' is-over' : ''}`} style={{ height: row }}>
              <button type="button" onClick={() => onPick(blank)} disabled={!picking}>
                <span>{ask}</span>
                {value && <strong title={value}>{value}</strong>}
              </button>
              {value && (
                <button type="button" className="sheet-clear" onClick={() => disconnect(blank)} aria-label={`Clear the answer to: ${ask}`}>
                  <X size={16} strokeWidth={2.6} aria-hidden />
                </button>
              )}
            </li>
          );
        })}
      </ol>
      <footer style={{ height: SHEET.foot }}>
        {last && !pending && (
          <p className="sheet-result">
            Day {last.day}: police confirmed {last.correct} of {last.total}
          </p>
        )}
        {pending ? (
          <p>Filed. The police answer in the morning.</p>
        ) : (
          <button type="button" className={`ui-btn${answered === total ? '' : ' is-quiet'}`} onClick={() => openPhoneOn('web:reporta')}>
            Open the Report app
          </button>
        )}
      </footer>
    </section>
  );
}
