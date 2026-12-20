// Wordmark of each brand.
// The monopoly keeps a house font for its own name. Each app sets its own name
// in its own font, weight and case, so the app reads as a separate product.
// Stacks use fonts that ship with Windows and macOS, with plain fallbacks.

export interface Wordmark {
  /** Font name shown on the page. */
  family: string;
  /** Full CSS stack. */
  stack: string;
  weight: number;
  tracking: string;
  transform: 'none' | 'uppercase' | 'lowercase';
  style: 'normal' | 'italic';
}

const SANS = 'sans-serif';
const MONO = 'monospace';
const SERIF = 'serif';

function w(
  family: string,
  stack: string,
  weight: number,
  tracking: string,
  transform: Wordmark['transform'] = 'none',
  style: Wordmark['style'] = 'normal',
): Wordmark {
  return { family, stack, weight, tracking, transform, style };
}

export const BRAND_WORDMARKS: Record<string, Wordmark> = {
  // Oblivion (tech): clean system lettering, each app picks a different cut.
  'computer-os': w('Corbel', `Corbel, 'Segoe UI', ${SANS}`, 600, '-0.01em'),
  'mobile-os': w('Century Gothic', `'Century Gothic', Futura, 'Segoe UI', ${SANS}`, 500, '0.02em'),
  browser: w('Helvetica Neue', `'Helvetica Neue', Arial, ${SANS}`, 500, '-0.02em'),
  email: w('Trebuchet MS', `'Trebuchet MS', 'Segoe UI', ${SANS}`, 700, '0em'),
  maps: w('Lucida Sans Unicode', `'Lucida Sans Unicode', 'Segoe UI', ${SANS}`, 400, '0.01em'),
  calendar: w('Franklin Gothic', `'Franklin Gothic Medium', 'Arial Narrow', ${SANS}`, 700, '0.04em', 'uppercase'),
  cloud: w('Candara', `Candara, 'Segoe UI Light', ${SANS}`, 300, '0.05em'),
  search: w('Segoe UI', `'Segoe UI', system-ui, ${SANS}`, 500, '-0.015em'),
  spreadsheet: w('Tahoma', `Tahoma, Verdana, ${SANS}`, 600, '0.09em', 'uppercase'),
  calculator: w('Cascadia Mono', `'Cascadia Mono', Consolas, ${MONO}`, 700, '0.02em'),
  files: w('Calibri', `Calibri, 'Segoe UI', ${SANS}`, 600, '0em'),
  notes: w('Segoe Print', `'Segoe Print', 'Bradley Hand', cursive`, 400, '0em'),
  terminal: w('Consolas', `Consolas, 'Courier New', ${MONO}`, 400, '0em'),
  photos: w('Segoe UI Light', `'Segoe UI', 'Avenir Next', ${SANS}`, 300, '0.14em', 'uppercase'),

  // Glasshouse (social): friendly and soft lettering.
  messaging: w('Candara', `Candara, 'Trebuchet MS', ${SANS}`, 700, '0em'),
  'photo-social': w('Bahnschrift', `Bahnschrift, 'DIN Alternate', ${SANS}`, 600, '0.01em'),
  'general-social': w('Verdana', `Verdana, Geneva, ${SANS}`, 400, '-0.02em'),
  microblog: w('Arial Black', `'Arial Black', Impact, ${SANS}`, 800, '-0.03em'),
  professional: w('Segoe UI Semibold', `'Segoe UI', 'Helvetica Neue', ${SANS}`, 600, '0.01em'),
  dating: w('Comic Sans MS', `'Comic Sans MS', 'Segoe Print', cursive`, 400, '0.01em'),

  // Graveyard Shift (transport): heavy, moving lettering.
  'ride-hailing': w('Bahnschrift', `Bahnschrift, 'DIN Alternate', ${SANS}`, 600, '0.06em', 'uppercase'),
  'ride-hailing-alt': w('Trebuchet MS', `'Trebuchet MS', 'Segoe UI', ${SANS}`, 700, '0.01em', 'none', 'italic'),
  'food-delivery': w('Arial Rounded', `'Arial Rounded MT Bold', 'Trebuchet MS', ${SANS}`, 800, '0.02em'),

  // Iron Vault (finance): old, formal lettering.
  bank: w('Book Antiqua', `'Book Antiqua', 'Palatino Linotype', ${SERIF}`, 600, '0.02em'),
  'card-network': w('Arial', `Arial, 'Helvetica Neue', ${SANS}`, 500, '0.18em', 'uppercase'),

  // Daily Leak (media): editorial lettering.
  'news-portal': w('Georgia', `Georgia, 'Iowan Old Style', ${SERIF}`, 700, '-0.01em'),
  forum: w('Corbel', `Corbel, 'Segoe UI', ${SANS}`, 500, '0.01em'),
  'police-report': w('Arial Narrow', `'Arial Narrow', 'Liberation Sans Narrow', ${SANS}`, 700, '0.08em', 'uppercase'),
};

const FALLBACK: Wordmark = w('Segoe UI', `'Segoe UI', system-ui, ${SANS}`, 600, '0em');

export function wordmarkFor(brandId: string): Wordmark {
  return BRAND_WORDMARKS[brandId] ?? FALLBACK;
}

export function wordmarkStyle(mark: Wordmark) {
  return {
    fontFamily: mark.stack,
    fontWeight: mark.weight,
    letterSpacing: mark.tracking,
    textTransform: mark.transform === 'none' ? undefined : mark.transform,
    fontStyle: mark.style,
  } as const;
}

export function wordmarkSpec(mark: Wordmark): string {
  const caseName = mark.transform === 'uppercase' ? ', caps' : mark.transform === 'lowercase' ? ', lowercase' : '';
  return `${mark.family} ${mark.weight}${caseName}`;
}
