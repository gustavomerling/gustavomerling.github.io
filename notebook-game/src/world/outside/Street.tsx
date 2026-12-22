import { Model } from '../models/Model';
import { PROPS } from './streetPlan';

// Trees, cars and street furniture. All out of reach: the E ray goes through.
export function Street() {
  return (
    <>
      {PROPS.map((p, i) => (
        <Model key={i} name={p.name} at={p.at} rot={[0, ((p.turn ?? 0) * Math.PI) / 180, 0]} scale={p.scale} colors={p.colors} ray={false} />
      ))}
    </>
  );
}
