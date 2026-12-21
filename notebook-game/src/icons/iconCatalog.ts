// Every icon shown on /icons: monopolies, brands and system apps.
// Each entry offers 3 options: A current icon (no letters), B detailed initial in the family tile,
// C a new concept drawing in the family tile (src/icons/alt).
import { SELECTED_BRANDS } from '../brands/brandsSelection';
import type { MonopolyId } from '../brands/languages';
import { houseFor, paletteFor } from '../brands/palettes';
import { wordmarkFor } from '../brands/wordmarks';
import type { SystemIconId } from '../designSystem/tokens';

export type IconKind = 'monopoly' | 'brand' | 'system';
export type IconOption = 'A' | 'B' | 'C' | 'R';

export const OPTION_LABELS: Record<IconOption, string> = {
  A: 'Current',
  B: 'Initial',
  C: 'New concept',
  R: 'Refined',
};

/**
 * Final picks (12/21/2026), already applied to the real icons, so option A now shows them.
 * Round 1 chose B/C or kept A; round 2 replaced every kept A with its refined version (R).
 */
export const ROUND1_DECIDED: Record<string, IconOption> = {
  'monopoly:tech': 'C',
  'brand:browser': 'C',
  'brand:maps': 'C',
  'brand:spreadsheet': 'C',
  'brand:calculator': 'C',
  'brand:notes': 'C',
  'monopoly:social': 'C',
  'brand:messaging': 'C',
  'brand:photo-social': 'C',
  'brand:general-social': 'C',
  'brand:microblog': 'C',
  'brand:professional': 'C',
  'brand:card-network': 'C',
  'monopoly:media': 'C',
  'brand:news-portal': 'B',
  'system:phone': 'C',
  'system:camera': 'C',
  'system:settings': 'C',
  'system:mailgame': 'C',
  'system:design': 'C',
  'brand:computer-os': 'R',
  'brand:mobile-os': 'R',
  'brand:email': 'R',
  'brand:calendar': 'R',
  'brand:cloud': 'R',
  'brand:search': 'R',
  'brand:files': 'R',
  'brand:terminal': 'R',
  'brand:photos': 'R',
  'brand:dating': 'R',
  'monopoly:transport': 'R',
  'brand:ride-hailing': 'R',
  'brand:ride-hailing-alt': 'R',
  'brand:food-delivery': 'R',
  'monopoly:finance': 'R',
  'brand:bank': 'R',
  'brand:forum': 'R',
  'brand:police-report': 'R',
};

/** Options offered for an entry in round 2 (empty when round 1 already decided it). */
export function roundTwoOptions(key: string): IconOption[] {
  return ROUND1_DECIDED[key] ? [] : ['A', 'R'];
}

export interface IconEntry {
  /** Unique key on the page, e.g. brand:email. */
  key: string;
  kind: IconKind;
  /** brandId, monopolyId or system icon id. */
  id: string;
  name: string;
  /** Family whose tile options B and C use. */
  family: MonopolyId;
  /** [tint, light, core, deep, accent]. */
  palette: string[];
  initials: string;
  font: string;
  weight: number;
}

export interface IconGroup {
  title: string;
  note?: string;
  entries: IconEntry[];
}

const HOUSE_FONTS: Record<MonopolyId, { font: string; weight: number }> = {
  tech: { font: "'Segoe UI', system-ui, sans-serif", weight: 700 },
  social: { font: "ui-rounded, 'Trebuchet MS', 'Segoe UI', sans-serif", weight: 800 },
  transport: { font: "'Arial Narrow', Bahnschrift, 'Segoe UI', sans-serif", weight: 800 },
  finance: { font: "'Book Antiqua', 'Palatino Linotype', Georgia, serif", weight: 700 },
  media: { font: "Georgia, 'Iowan Old Style', serif", weight: 700 },
};

const MONOPOLY_EXTRA: Record<MonopolyId, { initials: string }> = {
  tech: { initials: 'L' },
  social: { initials: 'G' },
  transport: { initials: 'LM' },
  finance: { initials: 'E' },
  media: { initials: 'DL' },
};

const BRAND_EXTRA: Record<string, { initials: string }> = {
  'computer-os': { initials: 'OS' },
  'mobile-os': { initials: 'Mo' },
  browser: { initials: 'B' },
  email: { initials: 'Le' },
  maps: { initials: 'Ma' },
  calendar: { initials: 'D' },
  cloud: { initials: 'Cl' },
  search: { initials: 'SP' },
  spreadsheet: { initials: 'S' },
  calculator: { initials: 'Ca' },
  files: { initials: 'F' },
  notes: { initials: 'N' },
  terminal: { initials: '>_' },
  photos: { initials: 'G' },
  messaging: { initials: 'c' },
  'photo-social': { initials: 'Ex' },
  'general-social': { initials: 'Fr' },
  microblog: { initials: 'P' },
  professional: { initials: 'ca.' },
  dating: { initials: 's' },
  'ride-hailing': { initials: 'LR' },
  'ride-hailing-alt': { initials: 'LC' },
  'food-delivery': { initials: 'T' },
  bank: { initials: 'EB' },
  'card-network': { initials: 'D' },
  'news-portal': { initials: 'H' },
  forum: { initials: 'f' },
  'police-report': { initials: 'R' },
};

/** System apps (Phone, Settings...) are offered as Legacy apps in options B and C. */
const SYSTEM_ENTRIES: { id: SystemIconId; name: string; initials: string; palette: string[] }[] = [
  { id: 'phone', name: 'Phone', initials: 'Ph', palette: ['#DCFCE7', '#86EFAC', '#16A34A', '#14532D', '#16A34A'] },
  { id: 'camera', name: 'Camera', initials: 'Cm', palette: ['#E2E8F0', '#CBD5E1', '#475569', '#0F172A', '#475569'] },
  { id: 'settings', name: 'Settings', initials: 'Se', palette: ['#E2E8F0', '#CBD5E1', '#64748B', '#1E293B', '#64748B'] },
  { id: 'mailgame', name: 'Email game', initials: 'EG', palette: ['#DBEAFE', '#93C5FD', '#2563EB', '#1E3A8A', '#2563EB'] },
  { id: 'design', name: 'Design System', initials: 'DS', palette: ['#EDE9FE', '#C4B5FD', '#7C3AED', '#3B0764', '#7C3AED'] },
];

function buildGroups(): IconGroup[] {
  const groups: IconGroup[] = SELECTED_BRANDS.map((m) => {
    const family = m.monopolyId as MonopolyId;
    const house = HOUSE_FONTS[family];
    const monopoly: IconEntry = {
      key: `monopoly:${family}`,
      kind: 'monopoly',
      id: family,
      name: m.monopolyName,
      family,
      palette: houseFor(family).colors,
      initials: MONOPOLY_EXTRA[family].initials,
      font: house.font,
      weight: house.weight,
    };
    const brands: IconEntry[] = m.brands.map((b) => {
      const mark = wordmarkFor(b.brandId);
      const extra = BRAND_EXTRA[b.brandId];
      return {
        key: `brand:${b.brandId}`,
        kind: 'brand',
        id: b.brandId,
        name: b.chosen.name,
        family,
        palette: paletteFor(b.brandId),
        initials: extra.initials,
        font: mark.stack,
        weight: Math.max(700, mark.weight),
      };
    });
    return { title: m.monopolyName, entries: [monopoly, ...brands] };
  });

  groups.push({
    title: 'System apps',
    note: 'Options B and C put these on the Legacy tile, so picking them makes the app part of Legacy.',
    entries: SYSTEM_ENTRIES.map((s) => ({
      key: `system:${s.id}`,
      kind: 'system',
      id: s.id,
      name: s.name,
      family: 'tech',
      palette: s.palette,
      initials: s.initials,
      font: HOUSE_FONTS.tech.font,
      weight: HOUSE_FONTS.tech.weight,
    })),
  });
  return groups;
}

export const ICON_GROUPS: IconGroup[] = buildGroups();
export const ICON_ENTRY_COUNT = ICON_GROUPS.reduce((n, g) => n + g.entries.length, 0);
