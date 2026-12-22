import { createContext, useContext, useMemo } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { useGame } from '../game/store';
import type { GameState } from '../game/slices/types';
import type { DeviceItems, DeviceKey, DeviceOwner } from './deviceItems';
import { neutral } from './neutral';
import { playerItems } from './playerItems';
import { victimClueItems } from './victimClues';
import { VICTIM_LIFE } from './victimLife';

/** Whose device is on screen. null = preview routes (/os, /mobile, /brands), with the demo content. */
export const DeviceContext = createContext<DeviceOwner | null>(null);
export const useDevice = () => useContext(DeviceContext);

const NONE: never[] = [];

// Public content everyone sees: the demo's everyday items stay, on top of what is authored here.
const PUBLIC: DeviceKey[] = ['topics', 'articles'];

function itemsFor(owner: DeviceOwner, s: Pick<GameState, 'reportResults' | 'ledger' | 'currentStory' | 'playerName'>): Partial<DeviceItems>[] {
  if (owner === 'player') return [playerItems(s)];
  return [s.currentStory ? victimClueItems(s.currentStory, s.playerName ?? 'You') : {}, VICTIM_LIFE];
}

/** Items of one app on this device, or the demo ones outside the game. */
export function useDeviceItems<K extends DeviceKey>(key: K, demo: DeviceItems[K]): DeviceItems[K] {
  const owner = useDevice();
  const state = useGame(
    useShallow((s) => ({ reportResults: s.reportResults, ledger: s.ledger, currentStory: s.currentStory, playerName: s.playerName })),
  );
  return useMemo(() => {
    if (!owner) return demo;
    const own = itemsFor(owner, state).flatMap((set) => (set[key] ?? []) as unknown[]);
    const rest = PUBLIC.includes(key) ? neutral(demo as unknown[]) : [];
    return [...own, ...rest] as DeviceItems[K];
  }, [owner, state, key, demo]);
}

/** Public demo list in the game: its everyday part plus what is authored for the game. */
export function usePublicItems<T>(demo: T[], authored: T[] = NONE): T[] {
  const owner = useDevice();
  return useMemo(() => (owner ? [...authored, ...neutral(demo)] : demo), [owner, demo, authored]);
}
