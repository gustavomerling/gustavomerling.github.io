// Five-color palette per brand. Neutral black and white are not part of the five.
// Every palette follows the same ladder, so the brands of one monopoly read as a family:
// 1 pale tint, 2 light tone, 3 brand color, 4 deep shade, 5 accent (a different hue).

export const BRAND_PALETTES: Record<string, string[]> = {
  // Oblivion: cool, flat, one warm or cyan accent.
  'computer-os': ['#FEF3C7', '#FBBF24', '#F59E0B', '#B45309', '#1E3A8A'],
  'mobile-os': ['#E0F2FE', '#7DD3FC', '#0EA5E9', '#075985', '#F472B6'],
  browser: ['#DBEAFE', '#93C5FD', '#3B82F6', '#1E40AF', '#22D3EE'],
  email: ['#FEE2E2', '#FCA5A5', '#EF4444', '#991B1B', '#F59E0B'],
  maps: ['#E0F2FE', '#67E8F9', '#0EA5E9', '#0C4A6E', '#22C55E'],
  calendar: ['#EDE9FE', '#C4B5FD', '#8B5CF6', '#5B21B6', '#F59E0B'],
  cloud: ['#F0F9FF', '#BAE6FD', '#38BDF8', '#0369A1', '#64748B'],
  search: ['#DBEAFE', '#60A5FA', '#2563EB', '#1E3A8A', '#DC2626'],
  spreadsheet: ['#DCFCE7', '#4ADE80', '#22C55E', '#166534', '#334155'],
  calculator: ['#F1F5F9', '#CBD5E1', '#64748B', '#334155', '#F59E0B'],
  files: ['#FEF9C3', '#FDE047', '#EAB308', '#A16207', '#0EA5E9'],
  notes: ['#FEF3C7', '#FCD34D', '#D97706', '#92400E', '#4D7C0F'],
  terminal: ['#F1F5F9', '#94A3B8', '#475569', '#1E293B', '#22C55E'],
  photos: ['#FFE4E6', '#FB7185', '#E11D48', '#881337', '#F59E0B'],

  // Glasshouse: high chroma, glass shine, near-neon accent.
  messaging: ['#DCFCE7', '#4ADE80', '#22C55E', '#15803D', '#A3E635'],
  'photo-social': ['#FAE8FF', '#E879F9', '#D946EF', '#86198F', '#FBBF24'],
  'general-social': ['#E0E7FF', '#818CF8', '#4F46E5', '#1E40AF', '#38BDF8'],
  microblog: ['#E0F2FE', '#38BDF8', '#0EA5E9', '#075985', '#F97316'],
  professional: ['#DBEAFE', '#60A5FA', '#1D4ED8', '#1E3A8A', '#14B8A6'],
  dating: ['#FCE7F3', '#F9A8D4', '#EC4899', '#9D174D', '#84CC16'],

  // Graveyard Shift: headlight, hazard paint, night asphalt.
  'ride-hailing': ['#F8E7C4', '#F5B942', '#E36A2C', '#2A241E', '#D7263D'],
  'ride-hailing-alt': ['#FFF4D6', '#F6C445', '#E09A12', '#6B3A12', '#1F6F8A'],
  'food-delivery': ['#FDE8C8', '#F0A05A', '#C5362B', '#6E1414', '#E2C56A'],

  // Iron Vault: steel, navy, gold.
  bank: ['#F5E6C8', '#C9A227', '#8B5E34', '#1E3A8A', '#16213E'],
  'card-network': ['#E0E7FF', '#A5B4FC', '#4F46E5', '#312E81', '#C9A227'],

  // Daily Leak: paper, ink, one warm stamp.
  'news-portal': ['#F5F0E6', '#D6C8AE', '#8C1D18', '#4A0E0E', '#B45309'],
  forum: ['#F5F0E6', '#C4B5FD', '#6D28D9', '#3B0764', '#A16207'],
  'police-report': ['#F5F0E6', '#BFDBFE', '#1E40AF', '#172554', '#B45309'],
};

export const PALETTE_ROLES = ['Tint', 'Light', 'Core', 'Deep', 'Accent'];

export interface HousePalette {
  mood: string;
  colors: string[];
}

/** House colors for the monopoly itself. Same ladder as the brands. */
export const MONOPOLY_PALETTES: Record<string, HousePalette> = {
  tech: {
    mood: 'Cold daylight, and one warm leak that should not still be here.',
    colors: ['#E6EDF7', '#B7C6DE', '#3C6FE0', '#1A2744', '#E29A3C'],
  },
  social: {
    mood: 'High chroma on purpose. The shine is the product.',
    colors: ['#F8E8F7', '#F0A8E0', '#D23CC8', '#3C1458', '#C6F25A'],
  },
  transport: {
    mood: 'Headlight cream, road rust, and the red that means stop.',
    colors: ['#F4E2C4', '#E7A04A', '#D4652C', '#241C16', '#E23B32'],
  },
  finance: {
    mood: 'Brass on navy. The green is what the ledger claims is left.',
    colors: ['#F6EBD3', '#E2C58A', '#B8893E', '#17233F', '#1E6B4A'],
  },
  media: {
    mood: 'Newsprint and masthead red. The ochre never quite wipes off.',
    colors: ['#F3EBDD', '#D8CBB6', '#8E1E1A', '#261612', '#C4842A'],
  },
};

/** Mix a hex color toward black (amount < 0) or white (amount > 0). */
export function shade(hex: string, amount: number): string {
  const value = hex.replace('#', '');
  const full = value.length === 3 ? value.split('').map((c) => c + c).join('') : value;
  const num = parseInt(full, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  const to = amount > 0 ? 255 : 0;
  const mix = (c: number) => Math.round(c + (to - c) * Math.abs(amount));
  return `#${[mix(r), mix(g), mix(b)].map((c) => c.toString(16).padStart(2, '0')).join('')}`;
}

export function paletteFor(brandId: string): string[] {
  return BRAND_PALETTES[brandId] ?? [];
}

export function houseFor(monopolyId: string): HousePalette {
  return MONOPOLY_PALETTES[monopolyId] ?? MONOPOLY_PALETTES.tech;
}

/** Relative luminance, 0–1, from a hex color. */
export function luma(hex: string): number {
  const value = hex.replace('#', '');
  const full = value.length === 3 ? value.split('').map((c) => c + c).join('') : value;
  const num = parseInt(full, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

function contrast(a: string, b: string): number {
  const lin = (v: number) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const l1 = lin(luma(a));
  const l2 = lin(luma(b));
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

/**
 * Preferred color when it clears `min` contrast against the tile.
 * Otherwise the fallback closest to a mid tone, so the mark stays a color
 * and does not jump to near-white.
 */
export function readable(tile: string, preferred: string, fallbacks: string[], min = 2.1): string {
  if (contrast(preferred, tile) >= min) return preferred;
  const pool = [preferred, ...fallbacks].filter((hex, i, all) => all.indexOf(hex) === i);
  const passing = pool.filter((hex) => contrast(hex, tile) >= min);
  const options = passing.length > 0 ? passing : pool;
  return options.reduce((best, hex) => (Math.abs(luma(hex) - 0.52) < Math.abs(luma(best) - 0.52) ? hex : best));
}
