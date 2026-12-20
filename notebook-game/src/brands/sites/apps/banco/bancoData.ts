/**
 * Banco (Iron Vault) demo data: checking and savings balances, and the
 * statement that shows the author of every movement.
 */

export type BancoAccount = 'checking' | 'savings';

export interface BankMovement {
  id: string;
  title: string;
  /** Who sent or received the money — every movement has a name. */
  party: string;
  date: string;
  channel: string;
  /** In reais: positive is money in, negative is money out. */
  amount: number;
  account: BancoAccount;
}

export const BANCO_CHECKING_START = 3214.8;
export const BANCO_SAVINGS_START = 12480;
export const BANCO_BRANCH = '1234';
export const BANCO_ACCOUNT = '56789-0';
export const BANCO_SAVINGS_YIELD = '0.5% a month';

export const BANCO_MOVEMENTS: BankMovement[] = [
  {
    id: 'm1',
    title: 'Instant sent',
    party: 'Henrique Salles',
    date: '03/14',
    channel: 'Instant',
    amount: -15400,
    account: 'checking',
  },
  {
    id: 'm2',
    title: 'Baixa Hotel',
    party: 'Swipex debit',
    date: '03/12',
    channel: 'Card purchase',
    amount: -420,
    account: 'checking',
  },
  {
    id: 'm3',
    title: 'Salary deposit',
    party: 'Vale Logistics',
    date: '03/09',
    channel: 'Wire',
    amount: 4100,
    account: 'checking',
  },
  {
    id: 'm4',
    title: 'Savings deposit',
    party: 'To savings',
    date: '03/05',
    channel: 'Transfer',
    amount: -800,
    account: 'checking',
  },
  {
    id: 'm5',
    title: 'Deposit from checking',
    party: 'From checking',
    date: '03/05',
    channel: 'Transfer',
    amount: 800,
    account: 'savings',
  },
  {
    id: 'm6',
    title: 'Electricity bill',
    party: 'Lumen Power',
    date: '03/04',
    channel: 'Bill',
    amount: -186.4,
    account: 'checking',
  },
  {
    id: 'm7',
    title: 'Savings yield',
    party: 'Iron Vault',
    date: '03/01',
    channel: 'Yield',
    amount: 62.1,
    account: 'savings',
  },
];

export function formatBRL(value: number): string {
  return `R$ ${Math.abs(value).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/** Parses "150.00" or "150,00" into a positive amount, or null. */
export function parseAmount(raw: string): number | null {
  const normalized = raw.trim().replace(',', '.');
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) return null;
  const value = Number(normalized);
  return value > 0 ? value : null;
}
