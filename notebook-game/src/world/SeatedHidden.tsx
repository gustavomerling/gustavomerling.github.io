import type { ReactNode } from 'react';
import { useGame } from '../game/store';

// Hides its children while the player sits at a notebook. Only the visibility changes:
// physics bodies stay alive, so standing up restores everything without rebuilding.
export function SeatedHidden({ children }: { children: ReactNode }) {
  const seated = useGame((s) => s.seat !== null);
  return <group visible={!seated}>{children}</group>;
}
