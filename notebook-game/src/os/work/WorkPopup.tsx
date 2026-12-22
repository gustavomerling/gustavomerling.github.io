import { ArcadeCabinet } from '../../arcade/ArcadeCabinet';
import { MAX_LEVEL } from '../../arcade/types';
import { formatMoney, TASK_PAY, taskPay } from '../../game/economy';
import { useGame } from '../../game/store';
import { usePaused } from '../../game/usePaused';
import './work.css';

const reward = (score: number) => `You earn ${formatMoney(taskPay(score))} of ${formatMoney(TASK_PAY)}`;

// Task of the shift, on top of everything: one at a time, and it only leaves when delivered.
export function WorkPopup() {
  const open = useGame((s) => s.workOpen);
  const index = useGame((s) => s.workIndex);
  const tasks = useGame((s) => s.workTasks);
  const day = useGame((s) => s.day);
  const deliver = useGame((s) => s.deliverTask);
  const setPlaying = useGame((s) => s.setWorkPlaying);
  const paused = usePaused();
  if (!open || !tasks[index]) return null;

  return (
    <div className="work-veil">
      <ArcadeCabinet
        key={index}
        id={tasks[index]}
        level={Math.min(day, MAX_LEVEL)}
        note={`Task ${index + 1} of ${tasks.length}`}
        paused={paused}
        reward={reward}
        doneLabel="Deliver"
        onPlaying={setPlaying}
        onDone={deliver}
      />
    </div>
  );
}
