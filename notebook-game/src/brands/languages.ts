// Visual language of each monopoly.
// Brands inside one monopoly share the shape, the stroke logic and a signature detail,
// so they look like one family. The brand color and the glyph give each brand its own face.

export type MonopolyId = 'tech' | 'social' | 'transport' | 'finance' | 'media';

export type TileShape = 'squircle' | 'disc' | 'slab' | 'vault' | 'seal';

export type SignatureKind = 'badge' | 'ring' | 'stripe' | 'frame' | 'ticks';

export type GlyphStyle = 'line' | 'glass' | 'bold' | 'engraved' | 'ink';

/** Flat color of the tile, used to keep a glyph readable on its own plate. */
export const TILE_FILL: Record<TileShape, string> = {
  squircle: '#ffffff',
  disc: '#ffffff',
  slab: '#12151c',
  vault: '#131b2b',
  seal: '#f5f0e6',
};

export interface LogoLanguage {
  id: MonopolyId;
  label: string;
  rule: string;
  accent: string;
  shape: TileShape;
  glyph: GlyphStyle;
  signature: SignatureKind;
  strokeWidth: number;
  wordmark: {
    font: string;
    weight: number;
    tracking: string;
    transform: 'none' | 'uppercase';
  };
}

export const LANGUAGES: Record<MonopolyId, LogoLanguage> = {
  tech: {
    id: 'tech',
    label: 'Flat OS squircle',
    rule: 'Clean white-to-tint squircle with a crisp multi-tone flat vector mark.',
    accent: '#3b82f6',
    shape: 'squircle',
    glyph: 'line',
    signature: 'badge',
    strokeWidth: 1.7,
    wordmark: { font: "'Segoe UI', system-ui, sans-serif", weight: 600, tracking: '-0.01em', transform: 'none' },
  },
  social: {
    id: 'social',
    label: 'Glossy glass disc',
    rule: 'High-chroma glass orb with inner rim and top sheen, crisp frosted white mark with one bright accent pop.',
    accent: '#d946ef',
    shape: 'disc',
    glyph: 'glass',
    signature: 'ring',
    strokeWidth: 1.5,
    wordmark: { font: "ui-rounded, 'Trebuchet MS', 'Segoe UI', sans-serif", weight: 600, tracking: '0em', transform: 'none' },
  },
  transport: {
    id: 'transport',
    label: 'Night shift asphalt',
    rule: 'Clean dark asphalt slab with a solid curb stripe and heavy headlight-cream and rust emblems.',
    accent: '#f59e0b',
    shape: 'slab',
    glyph: 'bold',
    signature: 'stripe',
    strokeWidth: 2.3,
    wordmark: { font: "'Arial Narrow', 'Segoe UI', sans-serif", weight: 800, tracking: '0.04em', transform: 'uppercase' },
  },
  finance: {
    id: 'finance',
    label: 'Armored brass & navy',
    rule: 'Deep chamfered plate, engraved double rim with corner hardware, layered metallic emblem, classical geometry.',
    accent: '#c9a227',
    shape: 'vault',
    glyph: 'engraved',
    signature: 'frame',
    strokeWidth: 1.8,
    wordmark: { font: "Georgia, 'Times New Roman', serif", weight: 600, tracking: '0.01em', transform: 'none' },
  },
  media: {
    id: 'media',
    label: 'Newsprint & press ink',
    rule: 'Aged paper plate, dashed registration frame and crop marks, layered ink emblem, broadsheet masthead type.',
    accent: '#8c1d18',
    shape: 'seal',
    glyph: 'ink',
    signature: 'ticks',
    strokeWidth: 1.9,
    wordmark: { font: "'Iowan Old Style', Georgia, serif", weight: 700, tracking: '0.02em', transform: 'uppercase' },
  },
};
