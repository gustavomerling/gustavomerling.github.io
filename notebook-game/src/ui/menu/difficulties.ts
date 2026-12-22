import type { Difficulty } from '../../game/story';

export const DIFFICULTIES: { id: Difficulty; label: string; desc: string }[] = [
  { id: 'easy', label: 'Easy', desc: 'What happened and who did it.' },
  { id: 'normal', label: 'Normal', desc: 'Also why, and who they were to the victim.' },
  { id: 'hard', label: 'Hard', desc: 'Also when, where, how and who helped.' },
  { id: 'master', label: 'Master', desc: 'Also a false suspect, the proof and where they are now.' },
];
