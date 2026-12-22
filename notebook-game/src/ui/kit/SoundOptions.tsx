import type { SoundLevel } from '../../audio/levels';
import { useGame } from '../../game/store';
import { OptionRow } from './OptionRow';

const LEVELS: { value: SoundLevel; label: string }[] = [
  { value: 'off', label: 'Off' },
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

/** Volume of the whole game. */
export function SoundOptions() {
  const sound = useGame((s) => s.sound);
  const setSound = useGame((s) => s.setSound);
  return (
    <div className="label-rows">
      <OptionRow label="Sound" hint="Best with headphones" value={sound} options={LEVELS} onChange={setSound} />
    </div>
  );
}
