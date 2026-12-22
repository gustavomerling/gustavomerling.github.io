import { Model } from '../models/Model';
import { BLOCKS } from './streetPlan';

// The buildings around, with shops on the ground floor and windows that light up at night.
export function City() {
  return (
    <>
      {BLOCKS.map((b, i) => (
        <Model key={i} name={b.name} at={[b.x, 0, b.z]} rot={[0, (b.turn * Math.PI) / 180, 0]} colors={b.colors} ray={false} />
      ))}
    </>
  );
}
