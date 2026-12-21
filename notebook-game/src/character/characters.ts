import type { CharacterDef } from './types';

// Player: 20% slimmer than the old blocky body (chest 0.4 → 0.32 m wide, girth 1 → 0.8).
const BASE_BODY = { height: 1.75, shoulder: 0.16, hip: 0.085, girth: 0.8 };

/** Every model of the game. Same skeleton, different measurements and look. */
export const CHARACTERS: CharacterDef[] = [
  {
    id: 'player',
    label: 'Player',
    body: BASE_BODY,
    look: { skin: '#c89a78', top: '#3d4b3f', bottom: '#2e3a52', shoe: '#e4e2dc', hair: '#2a1f1a', sleeves: 'long', legs: 'long', hairStyle: 'short', accent: '#34413a' },
  },
  {
    id: 'courier',
    label: 'Courier',
    body: { height: 1.8, shoulder: 0.19, hip: 0.1, girth: 1.08 },
    look: { skin: '#8d5f45', top: '#c8352b', bottom: '#2b2b2e', shoe: '#1d1d1f', hair: '#16110e', sleeves: 'short', legs: 'long', hairStyle: 'cap', accent: '#c8352b' },
  },
  {
    id: 'neighbor',
    label: 'Neighbor',
    body: { height: 1.64, shoulder: 0.15, hip: 0.1, girth: 0.92 },
    look: { skin: '#e2b896', top: '#d9cfb8', bottom: '#5a4a6b', shoe: '#6b4a34', hair: '#7a4b2a', sleeves: 'long', legs: 'shorts', hairStyle: 'bun' },
  },
  {
    id: 'receptionist',
    label: 'Receptionist',
    body: { height: 1.7, shoulder: 0.185, hip: 0.1, girth: 1.15 },
    look: { skin: '#b07f5c', top: '#1f2a3a', bottom: '#1f2a3a', shoe: '#111111', hair: '#9a9a96', sleeves: 'long', legs: 'long', hairStyle: 'bald', accent: '#e8e4da' },
  },
];

export const characterById = (id: string) => CHARACTERS.find((c) => c.id === id) ?? CHARACTERS[0];
