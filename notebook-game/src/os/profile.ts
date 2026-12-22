import type { OsProfile } from '../game/slices/os';

// Who owns the desktop: the player on the work notebook, Marina on the inherited one.
export function ownerName(profile: OsProfile, playerName: string | null) {
  return profile === 'work' ? playerName || 'Employee' : 'Marina';
}

export const PROFILE_LABEL: Record<OsProfile, string> = {
  work: 'Work profile',
  case: 'Inherited profile',
};
