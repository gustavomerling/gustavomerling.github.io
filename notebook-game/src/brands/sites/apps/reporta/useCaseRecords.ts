import { useMemo } from 'react';
import { useGame } from '../../../../game/store';
import { toRecord } from './reportDraft';
import type { ReportRecord } from './reportaData';

/** Reports the player already filed in this game, newest first, with what the precinct answered. */
export function useCaseRecords(): ReportRecord[] {
  const level = useGame((s) => s.currentStory?.difficulty ?? 'normal');
  const day = useGame((s) => s.day);
  const pending = useGame((s) => s.reportPending);
  const results = useGame((s) => s.reportResults);

  return useMemo(() => {
    const number = (n: number) => `BO-2026-${String(412 + n).padStart(4, '0')}`;
    const answered = results.map((r, i) => ({
      ...toRecord(r.draft, level, number(results.length - i), 'Closed', `day ${r.day - 1}`),
      time: 'night',
      outcome: `Answer of the precinct: ${r.correct} of ${r.total} facts confirmed.`,
    }));
    if (!pending) return answered;
    return [{ ...toRecord(pending, level, number(results.length + 1), 'Under review', `day ${day}`), time: 'night' }, ...answered];
  }, [level, day, pending, results]);
}
