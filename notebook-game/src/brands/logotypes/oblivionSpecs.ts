import type { LogotypeSpec } from './specTypes';

const SANS = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif";
const MONO = "'Cascadia Mono', Consolas, 'Courier New', monospace";

export const OBLIVION_MONOPOLY_SPEC: LogotypeSpec = {
  label: 'Legacy',
  font: SANS,
  size: 24,
  tracking: '0.16em',
  uppercase: true,
  segments: [{ text: 'Legacy', color: '#1A2744', weight: 800 }],
  rule: { kind: 'overline', color: '#3C6FE0', dot: '#E29A3C' },
};

export const OBLIVION_BRAND_SPECS: Record<string, LogotypeSpec> = {
  'computer-os': {
    label: 'Legacy OS',
    font: "Corbel, 'Segoe UI', sans-serif",
    size: 26,
    tracking: '-0.015em',
    segments: [
      { text: 'Legacy\u00A0', color: '#1E3A8A', weight: 700 },
      { text: 'OS', color: '#B45309', weight: 600 },
    ],
    rule: { kind: 'solid', background: 'linear-gradient(90deg, #F59E0B 0%, #FBBF24 100%)', height: 3.5, width: '38%', align: 'right' },
  },
  'mobile-os': {
    label: 'Legacy Mobile',
    font: "'Century Gothic', 'Segoe UI', sans-serif",
    size: 23,
    tracking: '0.02em',
    segments: [
      { text: 'Legacy\u00A0', color: '#075985', weight: 700 },
      { text: 'Mobile', color: '#0284C7', weight: 500 },
    ],
    rule: { kind: 'inline-dot', color: '#EC4899', size: 7 },
  },
  browser: {
    label: 'Legacy Browser',
    font: SANS,
    size: 23,
    tracking: '-0.02em',
    italic: true,
    segments: [
      { text: 'Legacy\u00A0', color: '#1E40AF', weight: 800 },
      { text: 'Browser', color: '#3B82F6', weight: 500 },
    ],
    rule: { kind: 'split', left: '#3B82F6', right: '#22D3EE', leftFlex: 2, rightFlex: 1, height: 3.2, skew: true },
  },
  email: {
    label: 'LeMail',
    font: "'Trebuchet MS', 'Segoe UI', sans-serif",
    size: 29,
    tracking: '-0.02em',
    segments: [
      { text: 'Le', color: '#D97706', weight: 800 },
      { text: 'Mail', color: '#991B1B', weight: 800 },
    ],
    rule: { kind: 'none' },
  },
  maps: {
    label: 'Legacy Maps',
    font: "'Lucida Sans Unicode', 'Segoe UI', sans-serif",
    size: 23,
    tracking: '0.01em',
    segments: [
      { text: 'Legacy\u00A0', color: '#0C4A6E', weight: 700 },
      { text: 'Maps', color: '#0284C7', weight: 400 },
    ],
    rule: { kind: 'dashed', color: '#0EA5E9', dot: '#22C55E' },
  },
  calendar: {
    label: 'Deadlines',
    font: "'Franklin Gothic Medium', 'Arial Narrow', sans-serif",
    size: 24,
    tracking: '0.08em',
    uppercase: true,
    segments: [
      { text: 'Dead', color: '#5B21B6', weight: 700 },
      { text: 'lines', color: '#8B5CF6', weight: 500 },
    ],
    rule: { kind: 'left-bar', top: '#8B5CF6', bottom: '#F59E0B' },
  },
  cloud: {
    label: 'Legacy Cloud',
    font: "Candara, 'Segoe UI', sans-serif",
    size: 23,
    tracking: '0.03em',
    segments: [
      { text: 'Legacy\u00A0', color: '#0369A1', weight: 400 },
      { text: 'Cloud', color: '#334155', weight: 700 },
    ],
    rule: { kind: 'brackets', color: '#38BDF8' },
  },
  search: {
    label: 'Search Party',
    font: SANS,
    size: 24,
    tracking: '-0.03em',
    segments: [
      { text: 'Search\u00A0', color: '#1E3A8A', weight: 800 },
      { text: 'Party', color: '#3B5BDB', weight: 500 },
    ],
    rule: { kind: 'inline-dot', color: '#DC2626', size: 7.5 },
  },
  spreadsheet: {
    label: 'Sheets',
    font: "Tahoma, Verdana, sans-serif",
    size: 25,
    tracking: '0.16em',
    uppercase: true,
    segments: [{ text: 'Sheets', color: '#166534', weight: 700 }],
    rule: { kind: 'step', colors: ['#166534', '#22C55E', '#4ADE80', '#334155'] },
  },
  calculator: {
    label: 'Calculator',
    font: MONO,
    size: 21,
    tracking: '0.04em',
    segments: [{ text: 'Calculator', color: '#334155', weight: 700 }],
    rule: { kind: 'overline', color: '#64748B', dot: '#F59E0B', width: '78%', align: 'left' },
  },
  files: {
    label: 'Files',
    font: "Calibri, 'Segoe UI', sans-serif",
    size: 28,
    tracking: '0.01em',
    segments: [{ text: 'Files', color: '#854D0E', weight: 700 }],
    rule: { kind: 'overline', color: '#0EA5E9', width: '48%', align: 'left' },
  },
  notes: {
    label: 'Notes',
    font: "'Segoe Print', 'Bradley Hand', cursive",
    size: 22,
    tracking: '0em',
    segments: [{ text: 'Notes', color: '#92400E', weight: 700 }],
    rule: { kind: 'wave', color: '#4D7C0F' },
  },
  terminal: {
    label: 'Terminal',
    font: MONO,
    size: 23,
    tracking: '0em',
    segments: [{ text: 'Terminal', color: '#1E293B', weight: 700 }],
    rule: { kind: 'cursor', color: '#22C55E' },
  },
  photos: {
    label: 'Gallery',
    font: SANS,
    size: 21,
    tracking: '0.16em',
    uppercase: true,
    segments: [
      { text: 'Gal', color: '#881337', weight: 300 },
      { text: 'lery', color: '#BE123C', weight: 800 },
    ],
    rule: { kind: 'brackets', color: '#E11D48' },
  },
};
