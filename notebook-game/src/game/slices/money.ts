import { START_BALANCE } from '../economy';
import type { Slice } from './types';

export interface LedgerEntry {
  id: string;
  day: number;
  title: string;
  party: string;
  channel: 'Wire' | 'Card purchase';
  // Positive is money in, negative is money out.
  amount: number;
}

export interface MoneySlice {
  balance: number;
  // Newest first. Shown in the player's Estate Bank.
  ledger: LedgerEntry[];
  earn: (title: string, party: string, amount: number) => void;
  // false when the balance is not enough.
  spend: (title: string, party: string, amount: number) => boolean;
}

export const createMoneySlice: Slice<MoneySlice> = (set, get) => {
  const add = (entry: Omit<LedgerEntry, 'id' | 'day'>) =>
    set((s) => ({
      balance: Math.round((s.balance + entry.amount) * 100) / 100,
      ledger: [{ ...entry, id: `g${s.ledger.length + 1}`, day: s.day }, ...s.ledger],
    }));
  return {
    balance: START_BALANCE,
    ledger: [],
    earn: (title, party, amount) => add({ title, party, amount, channel: 'Wire' }),
    spend: (title, party, amount) => {
      if (get().balance < amount) return false;
      add({ title, party, amount: -amount, channel: 'Card purchase' });
      return true;
    },
  };
};
