import { DAY_STEPS } from '../../game/guide';
import { STEP_ICONS } from './stepIcons';

/** The five steps of a day, with the reason of each one. */
export function DaySteps() {
  return (
    <ol className="day-steps">
      {DAY_STEPS.map(({ id, label, what }) => {
        const Icon = STEP_ICONS[id];
        return (
          <li key={id}>
            <Icon size={26} strokeWidth={2.2} aria-hidden />
            <strong>{label}</strong>
            <p>{what}</p>
          </li>
        );
      })}
    </ol>
  );
}
