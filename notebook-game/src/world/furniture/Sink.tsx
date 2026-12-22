import { useGame } from '../../game/store';
import { Mirror } from '../parts/Mirror';
import { Model } from '../models/Model';
import type { FootProps } from './types';

// Cabinet with sink and faucet, and the mirror on the back wall (smaller z).
export function Sink({ w, d }: FootProps) {
  const bathroomOpen = useGame((s) => !!s.openDoors['apt-bathroom']);
  return (
    <>
      <Model name="sink" scale={[w / 0.4, 1, d / 0.55]} />
      <Mirror size={[0.46, 0.62]} position={[0, 1.48, -d / 2 + 0.001]} enabled={bathroomOpen} />
    </>
  );
}
