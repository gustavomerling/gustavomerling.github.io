import { BriefcaseBusiness } from 'lucide-react';
import { formatMoney, TASK_PAY } from '../../game/economy';
import { useGame } from '../../game/store';
import { WORK_TASKS } from '../../game/workTasks';
import { WorkTask } from './WorkTask';
import './work.css';

// Task of the shift, on top of everything: one at a time, and it only leaves when delivered.
export function WorkPopup() {
  const open = useGame((s) => s.workOpen);
  const index = useGame((s) => s.workIndex);
  const tasks = useGame((s) => s.workTasks);
  const deliver = useGame((s) => s.deliverTask);
  if (!open || !tasks[index]) return null;
  const id = tasks[index];
  const task = WORK_TASKS[id];

  return (
    <div className="work-veil">
      <section className="work-popup" role="dialog" aria-label={task.title}>
        <header className="work-popup-head">
          <BriefcaseBusiness size={15} aria-hidden />
          <div>
            <strong>{task.title}</strong>
            <span>{task.brief}</span>
          </div>
          <span className="work-popup-step">
            Task {index + 1} of {tasks.length} · up to {formatMoney(TASK_PAY)}
          </span>
        </header>
        <div className="work-popup-body">
          <WorkTask id={id} onDeliver={deliver} />
        </div>
      </section>
    </div>
  );
}
