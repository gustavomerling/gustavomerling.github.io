import { GOAL } from '../../game/guide';
import { DaySteps } from '../kit/DaySteps';
import { Key } from '../kit/Key';

/** Last page of the introduction: the goal and one whole day, before the player is alone with it. */
export function HowItWorks({ onStart }: { onStart: () => void }) {
  return (
    <div className="menu-overlay is-dark">
      <section className="how">
        <h2>Find out what happened to whoever sent it.</h2>
        <p className="how-goal">
          You investigate at night. By day you work, because work pays for dinner. {GOAL}
        </p>
        <DaySteps />
        <button type="button" className="ui-btn how-start" onClick={onStart} autoFocus>
          Answer the door <Key>Space</Key>
        </button>
      </section>
    </div>
  );
}
