import type { OsProfile } from '../game/slices/os';

// Sample name of the preview route; in the game the received notebook is of whoever sent the box.
export const DEMO_SENDER = 'Marina';

export function ownerName(profile: OsProfile, playerName: string | null, sender: string | undefined) {
  return profile === 'work' ? playerName || 'Employee' : sender ?? DEMO_SENDER;
}

export const PROFILE_LABEL: Record<OsProfile, string> = {
  work: 'Work profile',
  case: 'Received notebook',
};
