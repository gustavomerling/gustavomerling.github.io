// Procedural generation of the game's story.

import { generateDiscoveryChain } from './discovery';

export type Difficulty = 'easy' | 'normal' | 'hard' | 'master';

export interface StoryData {
  difficulty: Difficulty;
  sender: string;
  senderGender: 'male' | 'female';
  relationship: string;
  place: string;
  date: string;
  password: string;
  passwordHint: string;
  
  // What happened
  whatHappened: string;
  whatHappenedFirst: string;
  
  // Villain
  villain: string;
  villainGender: 'male' | 'female';
  villainProfession: string;
  
  // Reasons (medium+)
  reasons?: string[];
  
  // Extra context (hard+)
  when?: string;
  where?: string;
  whereCoords?: { lat: number; lng: number }; // coordinates for Maps
  method?: string;
  accomplice?: { name: string; profession: string; gender: 'male' | 'female' };
  
  // False clue (master+)
  falseClue?: { suspect: string; truth: string };
  
  // Current location and proof (master+)
  currentLocation?: string;
  decisiveProof?: string;
  
  // Discovery chain (where each piece of info is revealed)
  discoveryChain?: import('./discovery').DiscoveryChain;
}

export const NAMES = {
  male: ['Carlos', 'Rafael', 'Miguel', 'Bruno', 'Andre', 'Pedro', 'Lucas', 'Gabriel', 'Daniel', 'Rodrigo'],
  female: ['Marina', 'Julia', 'Ana', 'Beatriz', 'Clara', 'Laura', 'Sofia', 'Fernanda', 'Carla', 'Renata'],
};

export const RELATIONSHIPS = {
  male: [
    { text: 'brother', reveals: 'family' },
    { text: 'cousin', reveals: 'family' },
    { text: 'best friend', reveals: 'friendship' },
    { text: 'ex-boyfriend', reveals: 'past relationship' },
    { text: 'coworker', reveals: 'work' },
    { text: 'neighbor', reveals: 'neighborhood' },
  ],
  female: [
    { text: 'sister', reveals: 'family' },
    { text: 'cousin', reveals: 'family' },
    { text: 'best friend', reveals: 'friendship' },
    { text: 'ex-girlfriend', reveals: 'past relationship' },
    { text: 'coworker', reveals: 'work' },
    { text: 'neighbor', reveals: 'neighborhood' },
  ],
};

const PLACES = [
  'Old Farm', 'Mountain House', 'Shell Beach', 'Lake Cabin',
  'Santa Rita Ranch', 'Country House', 'Mountain Refuge', 'Pine Village',
];

export const WHAT_HAPPENED = [
  { third: { male: 'changed his name and moved to another country', female: 'changed her name and moved to another country' }, first: 'changed my name and moved to another country' },
  { third: { male: 'faked his own death and lives under another name', female: 'faked her own death and lives under another name' }, first: 'faked my own death and live under another name' },
  { third: { male: 'discovered a fraud and had to disappear', female: 'discovered a fraud and had to disappear' }, first: 'discovered a fraud and had to disappear' },
  { third: { male: 'fled a debt to loan sharks', female: 'fled a debt to loan sharks' }, first: 'fled a debt to loan sharks' },
  { third: { male: 'left everything behind by choice', female: 'left everything behind by choice' }, first: 'left everything behind by choice' },
  { third: { male: 'was forced to disappear due to threats', female: 'was forced to disappear due to threats' }, first: 'was forced to disappear due to threats' },
  { third: { male: 'discovered a dangerous secret', female: 'discovered a dangerous secret' }, first: 'discovered a dangerous secret' },
];

export const REASONS = [
  'money', 'blackmail', 'jealousy', 'an inheritance',
  'fear of being exposed', 'revenge', 'protecting someone else',
  'gambling debt', 'discovered fraud', 'family secret',
];

export const VILLAINS = {
  male: ['Henrique Salles', 'Otavio Braga', 'Murilo Campos', 'Ricardo Fonseca', 'Alberto Neves'],
  female: ['Vanda Moreira', 'Leticia Nunes', 'Sandra Costa', 'Patricia Lima', 'Monica Vieira'],
};

export const PROFESSIONS = [
  { male: 'accountant', female: 'accountant' },
  { male: 'building manager', female: 'building manager' },
  { male: 'lawyer', female: 'lawyer' },
  { male: 'boss', female: 'boss' },
  { male: 'former partner', female: 'former partner' },
  { male: 'doctor', female: 'doctor' },
  { male: 'psychologist', female: 'psychologist' },
  { male: 'bank manager', female: 'bank manager' },
  { male: 'nurse', female: 'nurse' },
  { male: 'teacher', female: 'teacher' },
  { male: 'therapist', female: 'therapist' },
];

export const DATES = ['March 14', 'August 2', 'October 23', 'January 9', 'June 30', 'December 17'];

export const LOCATIONS = [
  { text: 'in the building parking lot', coords: { lat: -23.5505, lng: -46.6333 } },
  { text: 'at the bus station', coords: { lat: -23.5255, lng: -46.6392 } },
  { text: 'in the apartment itself', coords: { lat: -23.5629, lng: -46.6544 } },
  { text: 'at the subway exit', coords: { lat: -23.5475, lng: -46.6361 } },
  { text: 'at a downtown cafe', coords: { lat: -23.5505, lng: -46.6333 } },
  { text: 'at the office', coords: { lat: -23.5614, lng: -46.6558 } },
];

export const METHODS = [
  'erasing bank records',
  'forging a signature',
  'using a fake account',
  'altering contracts',
  'cloning documents',
  'intercepting emails',
  'manipulating digital files',
];

export const FALSE_SUSPECTS = [
  { suspect: 'an ex with a history of threats', truth: 'was out of the country and has an alibi' },
  { suspect: 'a coworker who lied about their whereabouts', truth: 'lied for another personal reason' },
  { suspect: 'an anonymous threatening account', truth: 'was just a common internet scam' },
  { suspect: 'a neighbor with strange behavior', truth: 'suffered the same scam' },
];

export const CURRENT_LOCATIONS = [
  'Portugal', 'Argentina', 'inland Minas', 'Canada',
  'Chile', 'Spain', 'southern Brazil', 'Uruguay',
];

export const DECISIVE_PROOFS = [
  'the hidden spreadsheet "Backup_2019"',
  'a two-minute voice message',
  'the hidden folder "Old_photos"',
  'the browser history from March 14',
  'the deleted emails from the secondary account',
  'the international transfer record',
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickN<T>(arr: T[], n: number): T[] {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, n);
}

function generatePassword(difficulty: Difficulty, place: string): { password: string; hint: string } {
  const words = place.split(' ');
  
  if (difficulty === 'easy') {
    const pwd = words.map(w => w[0]).join('').toUpperCase();
    const hintWords = words.map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
    return {
      password: pwd,
      hint: `Remember the initials: ${hintWords}.`,
    };
  } else if (difficulty === 'normal') {
    const pwd = words.map(w => w[0] + w[w.length - 1]).join('').toUpperCase();
    return {
      password: pwd,
      hint: `First and last letter of each word that marked our lives: ${place}.`,
    };
  } else {
    const initials = words.map(w => w[0]).join('').toUpperCase();
    const year = 2010 + Math.floor(Math.random() * 15);
    const pwd = initials + year;
    return {
      password: pwd,
      hint: `The initials of "${place}" followed by the year everything changed (${year}).`,
    };
  }
}

/** The missing person never shares the player's first name. */
export function generateStory(difficulty: Difficulty, playerName?: string | null): StoryData {
  const senderGender = Math.random() < 0.5 ? 'female' : 'male';
  const own = playerName?.trim().split(' ')[0].toLowerCase();
  const sender = pick((senderGender === 'female' ? NAMES.female : NAMES.male).filter((n) => n.toLowerCase() !== own));
  const relationshipData = pick(senderGender === 'male' ? RELATIONSHIPS.male : RELATIONSHIPS.female);
  const place = pick(PLACES);
  const date = `${Math.floor(Math.random() * 28) + 1}/${Math.floor(Math.random() * 12) + 1}/2024`;
  const { password, hint } = generatePassword(difficulty, place);
  
  const whatHappenedEntry = pick(WHAT_HAPPENED);
  const whatHappened = senderGender === 'female' ? whatHappenedEntry.third.female : whatHappenedEntry.third.male;
  const whatHappenedFirst = whatHappenedEntry.first;
  const villainGender = Math.random() < 0.5 ? 'female' : 'male';
  const villain = pick(villainGender === 'female' ? VILLAINS.female : VILLAINS.male);
  const professionData = pick(PROFESSIONS);
  const villainProfession = villainGender === 'male' ? professionData.male : professionData.female;
  
  const base: StoryData = {
    difficulty,
    sender,
    senderGender,
    relationship: relationshipData.text,
    place,
    date,
    password,
    passwordHint: hint,
    whatHappened,
    whatHappenedFirst,
    villain,
    villainGender,
    villainProfession,
  };
  
  // Medium: adds reasons and villain's profession (5 blanks)
  if (difficulty === 'normal' || difficulty === 'hard' || difficulty === 'master') {
    const numReasons = 2 + Math.floor(Math.random() * 2);
    base.reasons = pickN(REASONS, numReasons);
  }
  
  // Hard: adds date, place, method and accomplice (9 blanks)
  if (difficulty === 'hard' || difficulty === 'master') {
    base.when = pick(DATES);
    const locationData = pick(LOCATIONS);
    base.where = locationData.text;
    base.whereCoords = locationData.coords;
    base.method = pick(METHODS);
    
    const accGender = Math.random() < 0.5 ? 'female' : 'male';
    const accProfData = pick(PROFESSIONS);
    base.accomplice = {
      name: pick((accGender === 'female' ? VILLAINS.female : VILLAINS.male).filter((n) => n !== villain)),
      profession: accGender === 'male' ? accProfData.male : accProfData.female,
      gender: accGender,
    };
  }
  
  // Master: adds false clue, current location and decisive proof (14 blanks)
  if (difficulty === 'master') {
    base.falseClue = pick(FALSE_SUSPECTS);
    base.currentLocation = pick(CURRENT_LOCATIONS);
    base.decisiveProof = pick(DECISIVE_PROOFS);
  }
  
  // Discovery chain
  const discoveryChain = generateDiscoveryChain(base);
  base.discoveryChain = discoveryChain;
  
  return base;
}

export function formatStory(story: StoryData): string[] {
  const { sender, relationship, place, date, passwordHint, whatHappened, villain, villainProfession } = story;
  const firstName = sender.split(' ')[0];
  
  const lines = [
    `You receive a box with no sender. Inside, a locked notebook and a handwritten note.`,
    ``,
    `"If this box reached you, it is because I could not come back."`,
    ``,
    `The signature is from **${sender}**, your **${relationship}**. You have not spoken in years.`,
    ``,
    `The last time you saw each other was in **${place}**, on **${date}**.`,
    ``,
    `The note ends with an enigmatic phrase: "${passwordHint}"`,
    ``,
    `Notebook password: **${story.password}**`,
    ``,
    `---`,
    ``,
    `**Case summary:**`,
    ``,
  ];
  
  // Easy: 2 blanks (culprit and what happened)
  if (story.difficulty === 'easy') {
    lines.push(
      `The culprit is **${villain}**.`,
      ``,
      `**${sender}** disappeared because **${whatHappened}**.`
    );
  }
  // Medium: 5 blanks (+ reasons and profession)
  else if (story.difficulty === 'normal') {
    const reasonsList = story.reasons!.map(r => `**${r}**`).join(', ');
    lines.push(
      `**${sender}** disappeared because **${whatHappened}**, for ${story.reasons!.length} reasons: ${reasonsList}.`,
      ``,
      `The culprit is **${villain}**, **${villainProfession}** of **${firstName}**.`
    );
  }
  // Hard: 9 blanks (+ date, place, method and accomplice)
  else if (story.difficulty === 'hard') {
    const reasonsList = story.reasons!.map(r => `**${r}**`).join(', ');
    lines.push(
      `**${sender}** disappeared on **${story.when}**, **${story.where}**, because **${whatHappened}**, for ${story.reasons!.length} reasons: ${reasonsList}.`,
      ``,
      `The culprit is **${villain}**, **${villainProfession}** of **${firstName}**, who acted **${story.method}**, with help from **${story.accomplice!.name}**, **${story.accomplice!.profession}**.`
    );
  }
  // Master: 14 blanks (+ false clue, current location and proof)
  else {
    const reasonsList = story.reasons!.map(r => `**${r}**`).join(', ');
    lines.push(
      `**${sender}** disappeared on **${story.when}**, **${story.where}**, because **${whatHappened}**, for ${story.reasons!.length} reasons: ${reasonsList}.`,
      ``,
      `The culprit is **${villain}**, **${villainProfession}** of **${firstName}**, who acted **${story.method}**, with help from **${story.accomplice!.name}**, **${story.accomplice!.profession}**.`,
      ``,
      `Everyone suspected **${story.falseClue!.suspect}**, but they are innocent because **${story.falseClue!.truth}**.`,
      ``,
      `Today **${firstName}** is in **${story.currentLocation}**, and the decisive proof is in **${story.decisiveProof}**.`
    );
  }
  
  return lines;
}
