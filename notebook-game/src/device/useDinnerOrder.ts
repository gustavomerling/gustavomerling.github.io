import { useMemo } from 'react';
import { formatMoney } from '../game/economy';
import { useGame } from '../game/store';
import { useDevice } from './DeviceContext';

/** Takeout on the player's devices orders the real dinner of the day. null = demo app. */
export function useDinnerOrder() {
  const owner = useDevice();
  const arrived = useGame((s) => s.phase !== 'food' || !!s.placed.food);
  return useMemo(() => {
    if (owner !== 'player') return null;
    return {
      arrived,
      /** Returns why the order was refused, or null when the courier is on the way. */
      order: (total: number, restaurant: string): string | null => {
        const { phase, balance, orderFood } = useGame.getState();
        if (phase !== 'order') return phase === 'food' ? 'Dinner is already on the way.' : 'Not now: dinner comes after the shift.';
        if (balance < total) return `Not enough money. You have ${formatMoney(balance)}.`;
        return orderFood(total, restaurant) ? null : 'The order did not go through.';
      },
    };
  }, [owner, arrived]);
}
