import type { PointerEvent } from 'react';
import { X } from 'lucide-react';
import { clueIdOf, factIdOf, pinSize, type Pin } from '../../../game/board';
import { findNode } from '../../../game/clues';
import { findFact } from '../../../game/facts';
import type { StoryData } from '../../../game/story';
import { useGame } from '../../../game/store';
import { SOURCE_ICONS } from '../../menu/discoveryIcons';

interface BoardCardProps {
  pin: Pin;
  story: StoryData;
  selected: boolean;
  used: boolean;
  onPointerDown: (e: PointerEvent) => void;
  onClick: () => void;
}

/** A document (opens to read) or a note with one fact (answers a question). */
export function BoardCard({ pin, story, selected, used, onPointerDown, onClick }: BoardCardProps) {
  const unpin = useGame((s) => s.unpin);
  const node = findNode(story, clueIdOf(pin.id) ?? '');
  const fact = findFact(story, factIdOf(pin.id) ?? '');
  if (!node && !fact) return null;
  const { w, h } = pinSize(pin.id);
  const Icon = node ? SOURCE_ICONS[node.source] : null;
  const name = node ? node.title : fact!.text;

  return (
    <div className={`board-card ${node ? 'is-clue' : 'is-fact'}${selected ? ' is-selected' : ''}${used ? ' is-used' : ''}`} style={{ left: pin.x, top: pin.y, width: w, height: h }}>
      <button type="button" className="board-card-main" onPointerDown={onPointerDown} onClick={onClick} title={name} aria-pressed={fact ? selected : undefined}>
        {Icon && node ? (
          <>
            <Icon size={20} strokeWidth={2.2} aria-hidden />
            <strong>{node.title}</strong>
            <small>Read again</small>
          </>
        ) : (
          <>
            <small>{fact!.label}</small>
            <strong className={fact!.text.length > 34 ? 'is-long' : undefined}>{fact!.text}</strong>
          </>
        )}
      </button>
      <button type="button" className="board-unpin" onClick={() => unpin(pin.id)} aria-label={`Take ${name} off the board`}>
        <X size={15} strokeWidth={3} aria-hidden />
      </button>
    </div>
  );
}
