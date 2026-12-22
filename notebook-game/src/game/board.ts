// The whiteboard of the case: where things sit and which lines connect them. Pure data, no React.
import { clueKey, findNode } from './clues';
import { answerOf, clueOpenedBy, factsOfClue, findFact } from './facts';
import { questionsFor } from './questions';
import type { ReportBlank, ReportDraft } from './report';
import type { StoryData } from './story';

/** `clue:<node>` is a whole document, `fact:<id>` is a note with one fact. */
export type PinId = `clue:${string}` | `fact:${string}`;
export interface Pin {
  id: PinId;
  x: number;
  y: number;
}

/** A fact the player connected to a question. */
export interface BoardLink {
  fact: string;
  blank: ReportBlank;
}

// Board pixels; the screen scales the whole board.
export const BOARD = { w: 1440, h: 780 } as const;
export const PHOTO = { x: 44, y: 34, w: 158, h: 206 } as const;
export const SHEET = { x: 1034, y: 30, w: 372, head: 104, foot: 116 } as const;
/** Strip at the bottom for hints and unpinned documents: cards stay above it. */
export const STRIP = 52;
const CLUE_SIZE = { w: 184, h: 78 };
const FACT_SIZE = { w: 164, h: 84 };
const EDGE = 20;
const GAP = 16;

export const clueIdOf = (id: PinId) => (id.startsWith('clue:') ? id.slice(5) : null);
export const factIdOf = (id: PinId) => (id.startsWith('fact:') ? id.slice(5) : null);
export const pinSize = (id: PinId) => (id.startsWith('clue:') ? CLUE_SIZE : FACT_SIZE);

/** Keeps a card inside the free area, left of the report sheet. */
export function clampSpot(id: PinId, x: number, y: number) {
  const { w, h } = pinSize(id);
  return {
    x: Math.max(EDGE, Math.min(SHEET.x - w - EDGE, x)),
    y: Math.max(EDGE, Math.min(BOARD.h - STRIP - h - EDGE / 2, y)),
  };
}

/** Free spot closest to `near`: new cards never land on top of others. */
export function freeSpot(pins: Pin[], id: PinId, near: { x: number; y: number }) {
  const size = pinSize(id);
  const taken = [PHOTO, ...pins.map((p) => ({ x: p.x, y: p.y, ...pinSize(p.id) }))];
  let best = clampSpot(id, near.x, near.y);
  let bestCost = Infinity;
  for (let y = EDGE; y <= BOARD.h - STRIP - size.h - EDGE / 2; y += 12) {
    for (let x = EDGE; x <= SHEET.x - size.w - EDGE * 2; x += 12) {
      const cost = Math.hypot(x - near.x, y - near.y);
      if (cost >= bestCost) continue;
      if (taken.some((t) => x < t.x + t.w + GAP && x + size.w + GAP > t.x && y < t.y + t.h + GAP && y + size.h + GAP > t.y)) continue;
      best = { x, y };
      bestCost = cost;
    }
  }
  return best;
}

/** Height of one question on the sheet: they share the space, up to a comfortable size. */
export function rowHeight(count: number) {
  return Math.min(74, (BOARD.h - SHEET.y * 2 - SHEET.head - SHEET.foot) / count);
}

export function questionAnchor(index: number, count: number) {
  const h = rowHeight(count);
  return { x: SHEET.x + 15, y: SHEET.y + SHEET.head + h * index + h / 2 };
}

export type LineKind = 'source' | 'opens' | 'answer';
export interface BoardLine {
  key: string;
  kind: LineKind;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

const middle = (p: Pin) => ({ x: p.x + pinSize(p.id).w / 2, y: p.y + pinSize(p.id).h / 2 });

/** Where the line of an answer leaves the note. */
export const factAnchor = (p: Pin) => ({ x: p.x + pinSize(p.id).w, y: p.y + pinSize(p.id).h / 2 });

/** A link only holds while the report still says what the fact says. */
export function linkHolds(story: StoryData, draft: ReportDraft | null, link: BoardLink) {
  const fact = findFact(story, link.fact);
  return !!fact && draft?.[link.blank] === answerOf(fact, link.blank);
}

/**
 * Every fact is tied to the first document on the board that mentions it; `focus` (the selected
 * fact) shows all of them.
 */
export function boardLines(story: StoryData, pins: Pin[], links: BoardLink[], draft: ReportDraft | null, focus?: PinId | null): BoardLine[] {
  const lines: BoardLine[] = [];
  const tied = new Set<string>();
  const at = new Map(pins.map((p) => [p.id, p]));
  const add = (kind: LineKind, key: string, a: { x: number; y: number }, b: { x: number; y: number }) =>
    lines.push({ key: `${kind}:${key}`, kind, x1: a.x, y1: a.y, x2: b.x, y2: b.y });

  for (const pin of pins) {
    const node = findNode(story, clueIdOf(pin.id) ?? '');
    if (node) {
      for (const fact of factsOfClue(story, node)) {
        const note = at.get(`fact:${fact.id}`);
        if (!note || (tied.has(fact.id) && note.id !== focus)) continue;
        tied.add(fact.id);
        add('source', `${pin.id}-${fact.id}`, middle(pin), middle(note));
      }
    }
    const opened = clueOpenedBy(factIdOf(pin.id) ?? '');
    const target = opened ? at.get(`clue:${opened}`) : undefined;
    if (target && clueKey(findNode(story, opened!)!)) add('opens', pin.id, middle(pin), middle(target));
  }

  const questions = questionsFor(story.difficulty);
  for (const link of links) {
    const note = at.get(`fact:${link.fact}`);
    const index = questions.findIndex((q) => q.blank === link.blank);
    if (note && index >= 0 && linkHolds(story, draft, link)) add('answer', link.blank, factAnchor(note), questionAnchor(index, questions.length));
  }
  return lines;
}
