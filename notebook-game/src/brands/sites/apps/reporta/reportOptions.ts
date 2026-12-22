/** Suggestions of the police report: everything a story can draw, plus a few wrong turns. */
import {
  CURRENT_LOCATIONS,
  DATES,
  DECISIVE_PROOFS,
  FALSE_SUSPECTS,
  LOCATIONS,
  METHODS,
  NAMES,
  PROFESSIONS,
  REASONS,
  RELATIONSHIPS,
  VILLAINS,
  WHAT_HAPPENED,
} from '../../../../game/story';

const sorted = (list: string[]) => [...new Set(list)].sort((a, b) => a.localeCompare(b));

export const REPORT_OPTIONS = {
  subjects: ['Disappearance', 'Theft', 'Fraud', 'Traffic accident', 'Vandalism', 'Break-in'],
  people: sorted([...NAMES.male, ...NAMES.female]),
  whatHappened: sorted(WHAT_HAPPENED.flatMap((w) => [w.third.male, w.third.female])),
  reasons: sorted(REASONS),
  responsible: [...sorted([...VILLAINS.male, ...VILLAINS.female]), 'Unknown'],
  roles: sorted([...PROFESSIONS.map((p) => p.male), ...[...RELATIONSHIPS.male, ...RELATIONSHIPS.female].map((r) => r.text)]),
  dates: DATES,
  places: sorted(LOCATIONS.map((l) => l.text)),
  methods: sorted(METHODS),
  falseClues: FALSE_SUSPECTS.map((f) => `${f.suspect} (${f.truth})`),
  currentLocations: sorted(CURRENT_LOCATIONS),
  proofs: sorted(DECISIVE_PROOFS),
};
