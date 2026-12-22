import { emptyDraft } from '../../brands/sites/apps/reporta/reportDraft';
import { clampSpot, freeSpot, PHOTO, pinSize, type BoardLink, type Pin, type PinId } from '../board';
import { findNode } from '../clues';
import { answerOf, findFact } from '../facts';
import type { ReportBlank } from '../report';
import type { Slice } from './types';

export interface BoardSlice {
  // What the player put on the whiteboard, and the facts connected to questions.
  pins: Pin[];
  links: BoardLink[];
  // Cards added since the board was last seen.
  boardNew: number;
  // The note was read: the board knows who is missing and what to find out.
  caseOpened: boolean;
  openCase: () => void;
  pinClue: (clueId: string) => void;
  // The document a fact comes from goes to the board with it.
  pinFact: (clueId: string, factId: string) => void;
  movePin: (id: PinId, x: number, y: number) => void;
  unpin: (id: PinId) => void;
  // Answers a question with a fact: the police report is written along.
  connect: (factId: string, blank: ReportBlank) => void;
  disconnect: (blank: ReportBlank) => void;
  seeBoard: () => void;
}

export const createBoardSlice: Slice<BoardSlice> = (set, get) => {
  const has = (id: PinId) => get().pins.some((p) => p.id === id);
  const put = (id: PinId, near: { x: number; y: number }) =>
    set((s) => ({ pins: [...s.pins, { id, ...freeSpot(s.pins, id, near) }], boardNew: s.boardNew + 1 }));
  const answer = (blank: ReportBlank, value: string, links: BoardLink[]) => {
    const { reportDraft, currentStory, playerName } = get();
    set({ links, reportDraft: { ...(reportDraft ?? emptyDraft(playerName ?? 'You', currentStory)), [blank]: value } });
  };

  return {
    pins: [],
    links: [],
    boardNew: 0,
    caseOpened: false,

    openCase: () => {
      if (!has('clue:letter')) put('clue:letter', { x: PHOTO.x, y: PHOTO.y + PHOTO.h + 40 });
      set({ caseOpened: true });
    },

    pinClue: (clueId) => {
      const node = findNode(get().currentStory, clueId);
      if (!node || has(`clue:${clueId}`)) return;
      put(`clue:${clueId}`, { x: PHOTO.x + PHOTO.w + 60, y: PHOTO.y + 20 });
      get().showToast(`On the board: ${node.title}`, 'pin');
    },

    pinFact: (clueId, factId) => {
      const story = get().currentStory;
      const node = findNode(story, clueId);
      const fact = story ? findFact(story, factId) : undefined;
      if (!node || !fact || has(`fact:${factId}`)) return;
      if (!has(`clue:${clueId}`)) put(`clue:${clueId}`, { x: PHOTO.x + PHOTO.w + 60, y: PHOTO.y + 20 });
      const source = get().pins.find((p) => p.id === `clue:${clueId}`)!;
      put(`fact:${factId}`, { x: source.x + pinSize(source.id).w + 48, y: source.y + 10 });
      get().showToast(`On the board: ${fact.text}`, 'pin');
    },

    movePin: (id, x, y) => set((s) => ({ pins: s.pins.map((p) => (p.id === id ? { ...p, ...clampSpot(id, x, y) } : p)) })),

    unpin: (id) => {
      for (const link of get().links) if (id === `fact:${link.fact}`) get().disconnect(link.blank);
      set((s) => ({ pins: s.pins.filter((p) => p.id !== id) }));
    },

    connect: (factId, blank) => {
      const story = get().currentStory;
      const fact = story ? findFact(story, factId) : undefined;
      if (!fact) return;
      answer(blank, answerOf(fact, blank), [...get().links.filter((l) => l.blank !== blank), { fact: factId, blank }]);
    },

    disconnect: (blank) => answer(blank, '', get().links.filter((l) => l.blank !== blank)),

    seeBoard: () => set({ boardNew: 0 }),
  };
};
