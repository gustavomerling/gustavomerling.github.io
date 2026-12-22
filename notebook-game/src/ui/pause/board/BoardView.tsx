import { useEffect, useMemo, useRef, useState } from 'react';
import { BOARD, boardLines, clueIdOf, factIdOf, linkHolds, PHOTO, type PinId } from '../../../game/board';
import { findNode } from '../../../game/clues';
import { useGame } from '../../../game/store';
import { ProcImage } from '../../../photos/ProcImage';
import { BoardCard } from './BoardCard';
import { BoardLines } from './BoardLines';
import { BoardStrip } from './BoardStrip';
import { ClueReader } from './ClueReader';
import { ReportSheet } from './ReportSheet';
import { useBoardDrag } from './useBoardDrag';
import { useBoardScale } from './useBoardScale';
import './board.css';

/** The whiteboard of the case: documents, the facts taken from them, and the questions they answer. */
export function BoardView() {
  const { box, scale } = useBoardScale();
  const story = useGame((s) => s.currentStory);
  const opened = useGame((s) => s.caseOpened);
  const pins = useGame((s) => s.pins);
  const links = useGame((s) => s.links);
  const draft = useGame((s) => s.reportDraft);
  const connect = useGame((s) => s.connect);
  const [selected, setSelected] = useState<PinId | null>(null);
  const [reading, setReading] = useState<string | null>(null);
  const board = useRef<HTMLDivElement>(null);

  const { wire, over, start, click } = useBoardDrag(board, scale, (id) => {
    if (clueIdOf(id)) setReading(clueIdOf(id));
    else setSelected((now) => (now === id ? null : id));
  });

  useEffect(() => useGame.getState().seeBoard(), [pins]);

  const lines = useMemo(() => (story ? boardLines(story, pins, links, draft, selected) : []), [story, pins, links, draft, selected]);
  const node = reading ? findNode(story, reading) : undefined;
  const fact = selected && pins.some((p) => p.id === selected) ? factIdOf(selected) : null;

  return (
    <div className="board-box" ref={box}>
      {!opened || !story ? (
        <p className="board-empty">The board is empty. Bring the box inside and read what came with it.</p>
      ) : (
        <div style={{ width: BOARD.w * scale, height: BOARD.h * scale }}>
          <div className="board" ref={board} style={{ width: BOARD.w, height: BOARD.h, transform: `scale(${scale})` }}>
            <BoardLines lines={lines} wire={wire} />
            <figure className="board-photo" style={{ left: PHOTO.x, top: PHOTO.y, width: PHOTO.w, height: PHOTO.h }}>
              <ProcImage kind="avatar" seed={story.sender} alt={`Photo of ${story.sender}`} />
              <figcaption>{story.sender}</figcaption>
            </figure>
            {pins.map((pin) => (
              <BoardCard
                key={pin.id}
                pin={pin}
                story={story}
                selected={pin.id === selected || wire?.pin.id === pin.id}
                used={links.some((l) => `fact:${l.fact}` === pin.id && linkHolds(story, draft, l))}
                onPointerDown={(e) => start(e, pin)}
                onClick={() => click(pin.id)}
              />
            ))}
            <ReportSheet
              story={story}
              picking={!!fact || !!wire}
              over={over}
              onPick={(blank) => {
                if (fact) connect(fact, blank);
                setSelected(null);
              }}
            />
            <BoardStrip story={story} picking={!!fact} />
            {node && <ClueReader node={node} onClose={() => setReading(null)} />}
          </div>
        </div>
      )}
    </div>
  );
}
