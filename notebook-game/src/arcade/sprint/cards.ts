// The board of the sprint: lists, and the tasks nobody wants.
export const LISTS = ['Backlog', 'To do', 'Doing', 'Review'] as const;

export const CARD_TITLES = [
  'Fix the printer', 'Fix the fix', 'Rename final_v3', 'Update the update', 'Book the big room', 'Reply to Sonia',
  'Move the logo left', 'Move the logo back', 'Clean the fridge', 'Ask for approval', 'Ask again', 'Archive 2019',
  'Order more chairs', 'Test in production', 'Water the plant', 'Merge the sheets', 'Print the email', 'Find the owner',
  'Close old tickets', 'Schedule a meeting', 'Cancel the meeting', 'Export to PDF', 'Make it pop', 'Check the budget',
  'Write the summary', 'Summarize it', 'Reset the router', 'Label the boxes', 'Return the badge', 'Count the pens',
];

export type CardKind = 'task' | 'checklist' | 'blocked' | 'urgent';
export const CARD_HITS: Record<CardKind, number> = { task: 1, checklist: 2, blocked: 3, urgent: 1 };

export type PerkKind = 'intern' | 'coffee' | 'extension';
export const PERKS: Record<PerkKind, { label: string; color: string }> = {
  intern: { label: 'Intern', color: '#4b8dff' },
  coffee: { label: 'Coffee', color: '#f0a43a' },
  extension: { label: '+5 s', color: '#36b37e' },
};
