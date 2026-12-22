// Checks the police report against the story.
import type { StoryData } from './story';

/** Every blank of the form, by name. */
export const REPORT_BLANKS = [
  'reporter', 'subject', 'type', 'precinct', 'who', 'what', 'responsible', 'reasons', 'responsibleRole', 'date', 'place',
  'method', 'accomplice', 'accompliceRole', 'falseClue', 'currentLocation', 'proof',
] as const;
export type ReportBlank = (typeof REPORT_BLANKS)[number];
export type ReportDraft = Record<ReportBlank, string>;

export interface ReportResult {
  /** Morning of the answer. */
  day: number;
  draft: ReportDraft;
  correct: number;
  total: number;
}

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
const same = (a: string, b: string) => norm(a) === norm(b);

function sameSet(typed: string, truth: string[]) {
  const list = typed.split(/,| and /).map(norm).filter(Boolean).sort();
  const want = truth.map(norm).sort();
  return list.length === want.length && list.every((v, i) => v === want[i]);
}

/** Only the blanks the difficulty asks for are checked. */
export function checkReport(story: StoryData, f: ReportDraft): Pick<ReportResult, 'correct' | 'total'> {
  const checks = [same(f.what, story.whatHappened), same(f.responsible, story.villain)];
  if (story.reasons) checks.push(sameSet(f.reasons, story.reasons), same(f.responsibleRole, story.villainProfession));
  if (story.when) checks.push(same(f.date, story.when));
  if (story.where) checks.push(same(f.place, story.where));
  if (story.method) checks.push(same(f.method, story.method));
  if (story.accomplice) {
    checks.push(same(f.accomplice, story.accomplice.name), same(f.accompliceRole, story.accomplice.profession));
  }
  if (story.falseClue) checks.push(same(f.falseClue, `${story.falseClue.suspect} (${story.falseClue.truth})`));
  if (story.currentLocation) checks.push(same(f.currentLocation, story.currentLocation));
  if (story.decisiveProof) checks.push(same(f.proof, story.decisiveProof));
  return { correct: checks.filter(Boolean).length, total: checks.length };
}
