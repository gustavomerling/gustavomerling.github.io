import { useMemo, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useDevice } from '../device/DeviceContext';
import { formatMoney } from '../game/economy';
import { countAnswered } from '../game/questions';
import { useGame } from '../game/store';
import { INITIAL_NOTIFICATIONS, type MobileNotification } from './notifications';

/** Notifications of the phone: what happened in the game, or the demo ones on the preview route. */
export function useNotifications(): [MobileNotification[], () => void] {
  const inGame = useDevice() !== null;
  const [cleared, setCleared] = useState<string[]>([]);
  const { day, phase, ledger, reportResults } = useGame(
    useShallow((s) => ({ day: s.day, phase: s.phase, ledger: s.ledger, reportResults: s.reportResults })),
  );
  // 'ready': every question has an answer. 'open': there is a case and no report yet.
  const report = useGame((s) => {
    if (!s.caseOpened || s.reportPending) return null;
    const { answered, total } = countAnswered(s.currentStory, s.reportDraft);
    return answered === total ? 'ready' : s.reportResults.length ? null : 'open';
  });

  const all = useMemo(() => {
    if (!inGame) return INITIAL_NOTIFICATIONS;
    const list: MobileNotification[] = [];
    if (phase === 'order') {
      list.push({ id: `dinner-${day}`, brandId: 'food-delivery', open: 'web:deadfood', app: 'Takeout', title: 'Hungry?', body: 'Kitchens are open. A better dinner keeps you awake longer.', time: 'now' });
    }
    if (report) {
      list.push({
        id: `file-${report}`,
        brandId: 'police-report',
        open: 'web:reporta',
        app: 'Report',
        title: report === 'ready' ? 'Your report is ready' : 'Know what happened to someone?',
        body: report === 'ready' ? 'Every question has an answer. File it before you sleep.' : 'File a report here. The police answer the next morning.',
        time: 'now',
      });
    }
    const answer = reportResults[0];
    if (answer?.day === day) {
      list.push({ id: `report-${day}`, brandId: 'email', open: 'web:mailo', app: 'LeMail', title: 'Precinct 4', body: `Your report: ${answer.correct} of ${answer.total} facts confirmed.`, time: 'today' });
    }
    const last = ledger[0];
    if (last) {
      const sign = last.amount > 0 ? '+' : '-';
      list.push({ id: `bank-${last.id}`, brandId: 'bank', open: 'web:banco', app: 'Estate Bank', title: last.title, body: `${sign}${formatMoney(Math.abs(last.amount))} · ${last.party}`, time: `Day ${last.day}` });
    }
    return list;
  }, [inGame, day, phase, ledger, report, reportResults]);

  const list = useMemo(() => all.filter((n) => !cleared.includes(n.id)), [all, cleared]);
  return [list, () => setCleared(all.map((n) => n.id))];
}
