import { CASE_STEPS, CONTROLS, GOAL } from '../../game/guide';
import { useGame } from '../../game/store';
import { DaySteps } from '../kit/DaySteps';
import { Key } from '../kit/Key';

/** Everything the introduction said, to read again: goal, one day, from clue to report, keys. */
export function Guide() {
  const victim = useGame((s) => (s.caseOpened ? s.currentStory?.sender : null)) ?? 'whoever sent the box';
  return (
    <div className="guide">
      <h2>Find out what happened to {victim}.</h2>
      <p className="guide-goal">{GOAL} The game saves every morning.</p>
      <DaySteps />
      <div className="guide-columns">
        <section>
          <h3>From a clue to the report</h3>
          <dl>
            {CASE_STEPS.map(([name, what]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{what}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section>
          <h3>Keys</h3>
          <dl className="guide-keys">
            {CONTROLS.map(([keys, action]) => (
              <div key={action}>
                <dt>
                  {keys.map((k) => (
                    <Key key={k}>{k}</Key>
                  ))}
                </dt>
                <dd>{action}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}
