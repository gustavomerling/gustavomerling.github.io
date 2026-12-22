/** The police report as it is being written: every blank of the form, by name. */
import { REPORT_BLANKS, type ReportBlank, type ReportDraft } from '../../../../game/report';
import type { StoryData } from '../../../../game/story';
import { REPORT_LEVEL_ORDER, REPORTA_PRECINCTS, type ReportLevel, type ReportRecord, type ReportStatus } from './reportaData';

export const hasTier = (level: ReportLevel, need: ReportLevel) =>
  REPORT_LEVEL_ORDER.indexOf(level) >= REPORT_LEVEL_ORDER.indexOf(need);

/** Blank form. In the game the case is already known: who disappeared and what kind of report it is. */
export function emptyDraft(reporter: string, story: StoryData | null): ReportDraft {
  const blank = Object.fromEntries(REPORT_BLANKS.map((k) => [k, ''])) as ReportDraft;
  return {
    ...blank,
    reporter,
    precinct: REPORTA_PRECINCTS[2],
    ...(story ? { subject: `Disappearance of ${story.sender}`, type: 'Missing person', who: story.sender } : {}),
  };
}

// Required blanks by level: name, smallest text accepted and how the error calls it.
const REQUIRED: [ReportLevel, ReportBlank, number, string][] = [
  ['easy', 'type', 3, 'type of occurrence'],
  ['easy', 'who', 2, 'who the report is about'],
  ['easy', 'what', 10, 'what happened'],
  ['easy', 'responsible', 2, 'who is responsible'],
  ['normal', 'reasons', 3, 'reasons'],
  ['normal', 'responsibleRole', 3, "the responsible's role"],
  ['hard', 'date', 3, 'date'],
  ['hard', 'place', 3, 'place'],
  ['hard', 'method', 3, 'method'],
  ['hard', 'accomplice', 2, 'accomplice'],
  ['hard', 'accompliceRole', 3, "the accomplice's role"],
  ['master', 'falseClue', 5, 'false clue'],
  ['master', 'currentLocation', 3, 'current location'],
  ['master', 'proof', 5, 'decisive proof'],
];

export function missingBlanks(draft: ReportDraft, level: ReportLevel): string[] {
  return REQUIRED.filter(([need, key, min]) => hasTier(level, need) && draft[key].trim().length < min).map(([, , , label]) => label);
}

/** Paragraphs of the filed record. */
function reportNarrative(draft: ReportDraft, level: ReportLevel): string[] {
  const d = Object.fromEntries(Object.entries(draft).map(([k, v]) => [k, v.trim()])) as ReportDraft;
  const lines = [`${d.who} ${d.what}.`];
  if (hasTier(level, 'normal')) lines.push(`Reasons: ${d.reasons}.`, `Responsible: ${d.responsible} (${d.responsibleRole} of ${d.who.split(' ')[0]}).`);
  else lines.push(`Responsible: ${d.responsible}.`);
  if (hasTier(level, 'hard')) lines.push(`Method: ${d.method}.`, `Accomplice: ${d.accomplice} (${d.accompliceRole}).`);
  if (hasTier(level, 'master')) lines.push(`False clue: ${d.falseClue}.`, `Current location: ${d.currentLocation}.`, `Decisive proof: ${d.proof}.`);
  return lines;
}

/** The report as it shows up in the public records. */
export function toRecord(draft: ReportDraft, level: ReportLevel, id: string, status: ReportStatus, date: string): ReportRecord {
  return {
    id,
    type: draft.type.trim(),
    status,
    date: hasTier(level, 'hard') ? draft.date.trim() : date,
    time: 'now',
    precinct: draft.precinct,
    location: draft.place.trim() || draft.subject.trim() || 'Not specified',
    reporter: draft.reporter.trim() || 'Anonymous',
    narrative: reportNarrative(draft, level),
  };
}
