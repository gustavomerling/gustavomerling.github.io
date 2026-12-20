import type { LogotypeSpec } from './specTypes';

const SANS = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif";
const MONO = "'Cascadia Mono', Consolas, 'Courier New', monospace";

export const OBLIVION_MONOPOLY_SPEC: LogotypeSpec = {
  label: 'Oblivion',
  font: SANS,
  size: 24,
  tracking: '0.16em',
  uppercase: true,
  segments: [{ text: 'Oblivion', color: '#1A2744', weight: 800 }],
  rule: { kind: 'overline', color: '#3C6FE0', dot: '#E29A3C' },
};

export const OBLIVION_BRAND_SPECS: Record<string, LogotypeSpec> = {
  'computer-os': {
    label: 'Lumos',
    font: "Corbel, 'Segoe UI', sans-serif",
    size: 28,
    tracking: '-0.015em',
    segments: [
      { text: 'Lum', color: '#1E3A8A', weight: 700 },
      { text: 'os', color: '#B45309', weight: 600 },
    ],
    rule: { kind: 'solid', background: 'linear-gradient(90deg, #F59E0B 0%, #FBBF24 100%)', height: 3.5, width: '38%', align: 'right' },
  },
  'mobile-os': {
    label: 'Pockit',
    font: "'Century Gothic', 'Segoe UI', sans-serif",
    size: 27,
    tracking: '0.02em',
    segments: [
      { text: 'Poc', color: '#075985', weight: 700 },
      { text: 'kit', color: '#0284C7', weight: 500 },
    ],
    rule: { kind: 'inline-dot', color: '#EC4899', size: 7 },
  },
  browser: {
    label: 'Glide',
    font: SANS,
    size: 28,
    tracking: '-0.02em',
    italic: true,
    segments: [{ text: 'Glide', color: '#1E40AF', weight: 800 }],
    rule: { kind: 'split', left: '#3B82F6', right: '#22D3EE', leftFlex: 2, rightFlex: 1, height: 3.2, skew: true },
  },
  email: {
    label: 'Mailo',
    font: "'Trebuchet MS', 'Segoe UI', sans-serif",
    size: 29,
    tracking: '-0.02em',
    segments: [
      { text: 'Mail', color: '#991B1B', weight: 800 },
      { text: 'o', color: '#D97706', weight: 800 },
    ],
    rule: { kind: 'none' },
  },
  maps: {
    label: 'Wayfinder',
    font: "'Lucida Sans Unicode', 'Segoe UI', sans-serif",
    size: 23,
    tracking: '0.01em',
    segments: [
      { text: 'Way', color: '#0C4A6E', weight: 700 },
      { text: 'finder', color: '#0284C7', weight: 400 },
    ],
    rule: { kind: 'dashed', color: '#0EA5E9', dot: '#22C55E' },
  },
  calendar: {
    label: 'Sched',
    font: "'Franklin Gothic Medium', 'Arial Narrow', sans-serif",
    size: 26,
    tracking: '0.08em',
    uppercase: true,
    segments: [{ text: 'Sched', color: '#5B21B6', weight: 700 }],
    rule: { kind: 'left-bar', top: '#8B5CF6', bottom: '#F59E0B' },
  },
  cloud: {
    label: 'Skybox',
    font: "Candara, 'Segoe UI', sans-serif",
    size: 26,
    tracking: '0.03em',
    segments: [
      { text: 'Sky', color: '#0369A1', weight: 400 },
      { text: 'box', color: '#334155', weight: 700 },
    ],
    rule: { kind: 'brackets', color: '#38BDF8' },
  },
  search: {
    label: 'Seek',
    font: SANS,
    size: 29,
    tracking: '-0.03em',
    segments: [{ text: 'Seek', color: '#1E3A8A', weight: 800 }],
    rule: { kind: 'inline-dot', color: '#DC2626', size: 7.5 },
  },
  spreadsheet: {
    label: 'Grid',
    font: "Tahoma, Verdana, sans-serif",
    size: 25,
    tracking: '0.16em',
    uppercase: true,
    segments: [{ text: 'Grid', color: '#166534', weight: 700 }],
    rule: { kind: 'step', colors: ['#166534', '#22C55E', '#4ADE80', '#334155'] },
  },
  calculator: {
    label: 'Num',
    font: MONO,
    size: 27,
    tracking: '0.04em',
    segments: [{ text: 'Num', color: '#334155', weight: 700 }],
    rule: { kind: 'overline', color: '#64748B', dot: '#F59E0B', width: '78%', align: 'left' },
  },
  files: {
    label: 'Filer',
    font: "Calibri, 'Segoe UI', sans-serif",
    size: 28,
    tracking: '0.01em',
    segments: [{ text: 'Filer', color: '#854D0E', weight: 700 }],
    rule: { kind: 'overline', color: '#0EA5E9', width: '48%', align: 'left' },
  },
  notes: {
    label: 'Scribble',
    font: "'Segoe Print', 'Bradley Hand', cursive",
    size: 22,
    tracking: '0em',
    segments: [{ text: 'Scribble', color: '#92400E', weight: 700 }],
    rule: { kind: 'wave', color: '#4D7C0F' },
  },
  terminal: {
    label: 'Console',
    font: MONO,
    size: 24,
    tracking: '0em',
    segments: [{ text: 'Console', color: '#1E293B', weight: 700 }],
    rule: { kind: 'cursor', color: '#22C55E' },
  },
  photos: {
    label: 'LastPic',
    font: SANS,
    size: 21,
    tracking: '0.16em',
    uppercase: true,
    segments: [
      { text: 'Last', color: '#881337', weight: 300 },
      { text: 'Pic', color: '#BE123C', weight: 800 },
    ],
    rule: { kind: 'brackets', color: '#E11D48' },
  },
};
