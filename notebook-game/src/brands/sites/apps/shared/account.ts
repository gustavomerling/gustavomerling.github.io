/** "Gustavo Merling" -> "gustavo.merling" — the account's email local part. */
export function emailSlug(name: string): string {
  const slug = name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '.')
    .replace(/^\.+|\.+$/g, '');
  return slug || 'you';
}

/** Remembered login email for a monopoly domain, from the player's name (falls back to "you"). */
export function rememberedAccountEmail(domain = 'oblivion.mail'): string {
  let name: string | null = null;
  try {
    name = localStorage.getItem('notebook-game-player-name');
  } catch {
    name = null;
  }
  return `${emailSlug(name ?? 'you')}@${domain}`;
}

/** "gustavo.merling@…" → "Gustavo Merling" — the account's public name. */
export function accountDisplayName(account: string): string {
  const local = account
    .split('@')[0]
    .replace(/[._-]+/g, ' ')
    .trim();
  return local ? local.replace(/\b\w/g, (c) => c.toUpperCase()) : account;
}
