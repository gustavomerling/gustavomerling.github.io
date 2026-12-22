import { DAY_STEPS } from '../../game/guide';
import { formatClock } from '../../game/routine';
import { useGame } from '../../game/store';
import { STEP_ICONS } from '../kit/stepIcons';

/** Day, time and where in the day the player is: Coffee, Work, Dinner, Investigate, Sleep. */
export function DayClock() {
  const day = useGame((s) => s.day);
  const clock = useGame((s) => formatClock(Math.floor(s.minutes / 5) * 5));
  const until = useGame((s) => (s.phase === 'investigate' ? formatClock(s.nightEnd) : null));
  const phase = useGame((s) => s.phase);
  const now = DAY_STEPS.findIndex((s) => s.phases.includes(phase));
  return (
    <div className="day-clock">
      <strong>
        Day {day} <time>{clock}</time>
      </strong>
      {now >= 0 && (
        <ol aria-label="Steps of the day">
          {DAY_STEPS.map(({ id, label }, i) => {
            const Icon = STEP_ICONS[id];
            return (
              <li key={id} className={i < now ? 'is-done' : i === now ? 'is-now' : undefined} aria-current={i === now ? 'step' : undefined}>
                <Icon size={17} strokeWidth={2.4} aria-hidden />
                <span>{label}</span>
              </li>
            );
          })}
        </ol>
      )}
      {until && <small>Awake until {until}</small>}
    </div>
  );
}
