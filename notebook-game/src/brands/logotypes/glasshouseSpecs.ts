import type { LogotypeSpec } from './specTypes';

const ROUNDED = "ui-rounded, 'Trebuchet MS', 'Segoe UI', sans-serif";
const SANS = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif";

export const GLASSHOUSE_MONOPOLY_SPEC: LogotypeSpec = {
  label: 'Glasshouse',
  font: ROUNDED,
  size: 25,
  tracking: '-0.01em',
  segments: [
    { text: 'Glass', color: '#3C1458', weight: 800 },
    { text: 'house', color: '#A821A0', weight: 400 },
  ],
  rule: { kind: 'overline', color: 'linear-gradient(90deg, #3C1458 0%, #D23CC8 100%)', dot: '#84CC16' },
};

export const GLASSHOUSE_BRAND_SPECS: Record<string, LogotypeSpec> = {
  messaging: {
    label: 'Chatto',
    font: ROUNDED,
    size: 28,
    tracking: '-0.02em',
    segments: [
      { text: 'chat', color: '#15803D', weight: 800 },
      { text: 'to', color: '#16A34A', weight: 500 },
    ],
    rule: { kind: 'dots', colors: ['#15803D', '#22C55E', '#84CC16'] },
  },
  'photo-social': {
    label: 'Picta',
    font: "'Bahnschrift', 'Segoe UI', sans-serif",
    size: 29,
    tracking: '0.01em',
    segments: [
      { text: 'Pic', color: '#86198F', weight: 800 },
      { text: 'ta', color: '#C026D3', weight: 500 },
    ],
    rule: { kind: 'inline-dot', color: '#F59E0B', size: 7 },
  },
  'general-social': {
    label: 'GhostFace',
    font: SANS,
    size: 25,
    tracking: '-0.025em',
    segments: [
      { text: 'Ghost', color: '#1E40AF', weight: 800 },
      { text: 'Face', color: '#4F46E5', weight: 400, opacity: 0.62 },
    ],
    rule: { kind: 'none' },
  },
  microblog: {
    label: 'Chirp',
    font: SANS,
    size: 27,
    tracking: '0.02em',
    uppercase: true,
    segments: [{ text: 'Chirp', color: '#075985', weight: 900 }],
    rule: { kind: 'solid', background: '#F97316', height: 4, width: '36%', align: 'right', radius: 2 },
  },
  professional: {
    label: 'Worknet',
    font: SANS,
    size: 25,
    tracking: '-0.01em',
    segments: [
      { text: 'Work', color: '#1E3A8A', weight: 800 },
      { text: 'net', color: '#0F766E', weight: 500 },
    ],
    rule: { kind: 'left-bar', top: '#1D4ED8', bottom: '#14B8A6' },
  },
  dating: {
    label: 'Matcha',
    font: ROUNDED,
    size: 27,
    tracking: '-0.01em',
    segments: [
      { text: 'mat', color: '#9D174D', weight: 800 },
      { text: 'cha', color: '#DB2777', weight: 500 },
    ],
    rule: { kind: 'wave', color: '#65A30D' },
  },
};
