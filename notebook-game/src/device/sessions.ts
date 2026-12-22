// On its owner's device every account is already signed in.
import type { MonopolyId } from '../brands/languages';
import { emailSlug } from '../brands/sites/apps/shared/account';
import { useGame } from '../game/store';
import type { DeviceOwner } from './deviceItems';

const DOMAINS: Record<MonopolyId, string> = {
  tech: 'legacy.mail',
  social: 'glasshouse.social',
  transport: 'transit.go',
  finance: 'estate.bank',
  media: 'daily.leak',
};

export function ownerDisplayName(owner: DeviceOwner) {
  const { playerName, currentStory } = useGame.getState();
  return owner === 'player' ? playerName ?? 'You' : currentStory?.sender ?? 'Marina';
}

export function ownerSessions(owner: DeviceOwner | null): Partial<Record<MonopolyId, string>> {
  if (!owner) return {};
  const slug = emailSlug(ownerDisplayName(owner));
  return Object.fromEntries(Object.entries(DOMAINS).map(([id, domain]) => [id, `${slug}@${domain}`]));
}
