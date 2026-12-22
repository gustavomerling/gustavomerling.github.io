// What the case asks: the blanks of the police report as plain questions, by difficulty.
import type { ReportBlank, ReportDraft } from './report';
import type { Difficulty, StoryData } from './story';

export interface Question {
  blank: ReportBlank;
  ask: string;
}

const LEVELS: Difficulty[] = ['easy', 'normal', 'hard', 'master'];

const QUESTIONS: [Difficulty, ReportBlank, string][] = [
  ['easy', 'what', 'What happened?'],
  ['easy', 'responsible', 'Who is responsible?'],
  ['normal', 'responsibleRole', 'Who were they to the victim?'],
  ['normal', 'reasons', 'What were the reasons?'],
  ['hard', 'date', 'When did it happen?'],
  ['hard', 'place', 'Where did it happen?'],
  ['hard', 'method', 'How was it done?'],
  ['hard', 'accomplice', 'Who helped?'],
  ['hard', 'accompliceRole', 'What does the helper do?'],
  ['master', 'falseClue', 'Who was wrongly suspected?'],
  ['master', 'currentLocation', 'Where is the victim now?'],
  ['master', 'proof', 'What proves it?'],
];

export function questionsFor(level: Difficulty): Question[] {
  return QUESTIONS.filter(([need]) => LEVELS.indexOf(need) <= LEVELS.indexOf(level)).map(([, blank, ask]) => ({ blank, ask }));
}

export function countAnswered(story: StoryData | null, draft: ReportDraft | null) {
  const questions = story ? questionsFor(story.difficulty) : [];
  return { answered: questions.filter((q) => draft?.[q.blank]?.trim()).length, total: questions.length };
}
