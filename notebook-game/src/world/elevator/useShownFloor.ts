import { useEffect, useState } from 'react';
import { ELEVATOR_TIMING, type Floor } from '../../game/constants';
import { useGame } from '../../game/store';

const LEVELS = ['G', '1', '2', '3'];
const LEVEL: Record<Floor, number> = { lobby: 0, apt: LEVELS.length - 1 };

/** What the elevator display shows: the floor, counting level by level during the trip, and the direction. */
export function useShownFloor(): { label: string; dir: -1 | 0 | 1 } {
  const floor = useGame((s) => s.elevator.floor);
  const target = useGame((s) => s.elevator.target);
  const [passed, setPassed] = useState(0);
  const levels = target ? Math.abs(LEVEL[target] - LEVEL[floor]) : 0;

  useEffect(() => {
    setPassed(0);
    if (!levels) return;
    const ids = Array.from({ length: levels - 1 }, (_, i) =>
      setTimeout(() => setPassed(i + 1), (ELEVATOR_TIMING.doors + (ELEVATOR_TIMING.travel * (i + 1)) / levels) * 1000),
    );
    return () => ids.forEach(clearTimeout);
  }, [levels, floor]);

  const dir = !target || !levels ? 0 : LEVEL[target] > LEVEL[floor] ? 1 : -1;
  return { label: LEVELS[LEVEL[floor] + dir * (dir ? passed : 0)], dir };
}
