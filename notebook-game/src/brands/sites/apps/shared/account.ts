/** "gustavo.merling@…" → "Gustavo Merling" — the account's public name. */
export function accountDisplayName(account: string): string {
  const local = account
    .split('@')[0]
    .replace(/[._-]+/g, ' ')
    .trim();
  return local ? local.replace(/\b\w/g, (c) => c.toUpperCase()) : account;
}
