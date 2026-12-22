// Facts: the words of a clue the player can pin to the board and connect to a question.
import { clueKey, clueLines, storyClues } from './clues';
import type { DiscoveryNode } from './discovery';
import type { ReportBlank } from './report';
import type { StoryData } from './story';

export interface Fact {
  id: string;
  /** What the note on the board says. */
  text: string;
  /** What kind of thing it is, never what it answers. */
  label: string;
  /** How it shows up in the clues. */
  phrases: string[];
  /** Wording of the report for its own blank; any other blank gets `text`. */
  answer?: [ReportBlank, string];
}

const KEY = 'key:';

const role = (id: string, text: string): Fact => ({ id, text, label: 'Occupation', phrases: [text] });

/** Everything of this story that can be found written somewhere. */
function knownFacts(story: StoryData): Fact[] {
  const { accomplice, falseClue } = story;
  const facts: Fact[] = [
    { id: 'villain', text: story.villain, label: 'Name', phrases: [story.villain] },
    {
      id: 'what',
      text: story.whatHappened,
      label: 'Event',
      phrases: [story.whatHappenedFirst, story.whatHappened],
      answer: ['what', story.whatHappened],
    },
  ];
  if (accomplice) facts.push({ id: 'accomplice', text: accomplice.name, label: 'Name', phrases: [accomplice.name] });
  if (story.reasons) {
    const last = story.reasons.length - 1;
    const text = `${story.reasons.slice(0, last).join(', ')} and ${story.reasons[last]}`;
    facts.push({ id: 'reasons', text, label: 'Reasons', phrases: [text], answer: ['reasons', story.reasons.join(', ')] });
    facts.push(role('villainRole', story.villainProfession));
  }
  if (accomplice && accomplice.profession !== story.villainProfession) facts.push(role('accompliceRole', accomplice.profession));
  if (story.when) facts.push({ id: 'when', text: story.when, label: 'Date', phrases: [story.when] });
  if (story.where) facts.push({ id: 'where', text: story.where, label: 'Place', phrases: [story.where] });
  if (story.method) facts.push({ id: 'method', text: story.method, label: 'Method', phrases: [story.method] });
  if (falseClue) {
    const text = `${falseClue.suspect} (${falseClue.truth})`;
    facts.push({ id: 'falseClue', text, label: 'Suspect', phrases: [falseClue.suspect, falseClue.truth] });
  }
  if (story.currentLocation) facts.push({ id: 'currentLocation', text: story.currentLocation, label: 'Place', phrases: [story.currentLocation] });
  if (story.decisiveProof) facts.push({ id: 'proof', text: story.decisiveProof, label: 'Evidence', phrases: [story.decisiveProof] });
  return facts;
}

/** Passwords written in this clue. Dates that open something are already facts of their own. */
function keysIn(story: StoryData, node: DiscoveryNode): Fact[] {
  return storyClues(story)
    .filter((n) => n.lockedBy === node.id && n.lockKind === 'password' && clueKey(n))
    .map((n) => ({ id: `${KEY}${n.id}`, text: clueKey(n)!, label: n.lockLabel!.split(':')[0], phrases: [clueKey(n)!] }));
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export interface TextPiece {
  text: string;
  fact?: Fact;
}

/** Cuts a text at the facts it mentions, the longest phrase first. */
export function splitFacts(text: string, facts: Fact[]): TextPiece[] {
  const owner = new Map<string, Fact>();
  for (const fact of facts) for (const phrase of fact.phrases) if (!owner.has(phrase.toLowerCase())) owner.set(phrase.toLowerCase(), fact);
  if (!owner.size) return [{ text }];
  const phrases = [...owner.keys()].sort((a, b) => b.length - a.length).map(escape);
  const pattern = new RegExp(`(?<!\\w)(${phrases.join('|')})(?!\\w)`, 'gi');
  return text
    .split(pattern)
    .filter(Boolean)
    .map((piece) => ({ text: piece, fact: owner.get(piece.toLowerCase()) }));
}

/** Facts written in a clue, in reading order. */
export function factsOfClue(story: StoryData, node: DiscoveryNode): Fact[] {
  const candidates = [...keysIn(story, node), ...knownFacts(story)];
  const found = new Set(clueLines(node).flatMap((line) => splitFacts(line, candidates).flatMap((p) => p.fact ?? [])));
  return [...found];
}

export function findFact(story: StoryData, id: string): Fact | undefined {
  return knownFacts(story).find((f) => f.id === id) ?? storyClues(story).flatMap((n) => keysIn(story, n)).find((f) => f.id === id);
}

export const answerOf = (fact: Fact, blank: ReportBlank) => (fact.answer?.[0] === blank ? fact.answer[1] : fact.text);

/** Clue a password opens, or null for the other facts. */
export const clueOpenedBy = (factId: string) => (factId.startsWith(KEY) ? factId.slice(KEY.length) : null);
