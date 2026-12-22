import { findNode, keyMatches, storyClues } from '../clues';
import { checkReport, type ReportDraft, type ReportResult } from '../report';
import { CLOCK } from '../routine';
import type { Slice } from './types';

export interface CaseSlice {
  // Clues already read, in order.
  cluesFound: string[];
  // Clues whose password or date was typed.
  cluesOpen: string[];
  // Report being written: kept between the phone, the notebook and the nights.
  reportDraft: ReportDraft | null;
  // Report waiting for the precinct: the answer comes in the morning.
  reportPending: ReportDraft | null;
  reportResults: ReportResult[];
  // Reading a new clue during the night takes time.
  findClue: (id: string) => void;
  openClue: (id: string, key: string) => boolean;
  setReportDraft: (draft: ReportDraft) => void;
  fileReport: (draft: ReportDraft) => boolean;
  // Morning: answers the pending report. true = case closed.
  answerReport: (day: number) => boolean;
}

export const createCaseSlice: Slice<CaseSlice> = (set, get) => ({
  cluesFound: [],
  cluesOpen: [],
  reportDraft: null,
  reportPending: null,
  reportResults: [],

  findClue: (id) => {
    const { currentStory, cluesFound, phase, seat, minutes, nightEnd, showToast } = get();
    if (cluesFound.includes(id) || !findNode(currentStory, id)) return;
    const reading = phase === 'investigate' && seat === 'case';
    set({
      cluesFound: [...cluesFound, id],
      ...(reading ? { minutes: Math.max(minutes, Math.min(minutes + CLOCK.clueCost, nightEnd - CLOCK.lastRead)) } : {}),
    });
    if (reading) showToast(`Clue ${cluesFound.length + 1} of ${storyClues(currentStory).length} read. It took part of the night.`, 'clue');
  },

  openClue: (id, key) => {
    const node = findNode(get().currentStory, id);
    if (!node || !keyMatches(node, key)) return false;
    set((s) => ({ cluesOpen: s.cluesOpen.includes(id) ? s.cluesOpen : [...s.cluesOpen, id] }));
    return true;
  },

  setReportDraft: (reportDraft) => set({ reportDraft }),

  fileReport: (draft) => {
    if (get().reportPending) return false;
    set({ reportDraft: draft, reportPending: draft });
    get().showToast('Report filed. The precinct answers in the morning.', 'mail');
    return true;
  },

  answerReport: (day) => {
    const { currentStory, reportPending } = get();
    if (!currentStory || !reportPending) return false;
    const result = { day, draft: reportPending, ...checkReport(currentStory, reportPending) };
    set((s) => ({ reportPending: null, reportResults: [result, ...s.reportResults] }));
    return result.correct === result.total;
  },
});
