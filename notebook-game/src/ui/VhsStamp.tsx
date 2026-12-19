import { useState } from 'react';
import { Play } from 'lucide-react';
import { useGame } from '../game/store';
import { formatClock } from '../game/routine';

const MONTHS = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];

/** Carimbo de fita no canto: PLAY, hora do jogo e a data (o dia 1 é a data de hoje). */
export function VhsStamp() {
  const minutes = useGame((s) => s.minutes);
  const day = useGame((s) => s.day);
  const [start] = useState(() => new Date());
  const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + day - 1);
  return (
    <>
      <div className="vhs-stamp top-left">
        <Play size={18} fill="currentColor" strokeWidth={0} />
        <span>PLAY</span>
      </div>
      <div className="vhs-stamp bottom-left">
        <div>{formatClock(minutes, true)}</div>
        <div>{`${MONTHS[date.getMonth()]}. ${String(date.getDate()).padStart(2, '0')} ${date.getFullYear()}`}</div>
      </div>
    </>
  );
}
