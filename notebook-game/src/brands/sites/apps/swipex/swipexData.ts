/**
 * Swipex (Iron Vault) demo data: one credit card, the open invoice and
 * the purchases that build it.
 */

export interface SwipexPurchase {
  id: string;
  merchant: string;
  date: string;
  category: string;
  amount: number;
}

export interface SwipexInvoice {
  month: string;
  total: number;
  status: 'Paid';
}

export const SWIPEX_CARD = {
  last4: '4821',
  expiry: '08/29',
  limit: 8000,
  dueDate: '03/20',
};

export const SWIPEX_PURCHASES: SwipexPurchase[] = [
  { id: 'p1', merchant: 'LastRide', date: '03/14', category: 'Transport', amount: 47.2 },
  { id: 'p2', merchant: 'Baixa Hotel', date: '03/12', category: 'Travel', amount: 420 },
  { id: 'p3', merchant: 'DeadFood', date: '03/11', category: 'Food', amount: 68.9 },
  { id: 'p4', merchant: 'Swipex Market', date: '03/09', category: 'Groceries', amount: 214.35 },
  { id: 'p5', merchant: 'Dutra Pharmacy', date: '03/07', category: 'Health', amount: 32.9 },
];

export const SWIPEX_PREVIOUS_INVOICES: SwipexInvoice[] = [
  { month: 'February 2026', total: 1204.1, status: 'Paid' },
  { month: 'January 2026', total: 986.5, status: 'Paid' },
];

export function formatBRL(value: number): string {
  return `R$ ${Math.abs(value).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
