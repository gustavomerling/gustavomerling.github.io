import { useId } from 'react';
import type { MonopolyId } from '../brands/languages';
import { MarkLetter } from '../brands/marks/MarkLetter';
import { letterSize } from './familyInk';

interface InitialArtProps {
  family: MonopolyId;
  /** [tint, light, core, deep, accent]. */
  palette: string[];
  initials: string;
  font: string;
  weight: number;
}

/**
 * Option B: the initial with the same depth as the bespoke marks.
 * Gradient letter, drop shadow, top highlight and the family's own ornament.
 */
export function InitialArt({ family, palette, initials, font, weight }: InitialArtProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const [tint, light, core, deep, accent] = palette;
  const size = letterSize(initials);
  const tracking = initials.length > 1 ? -0.5 : undefined;
  const cy = family === 'transport' || family === 'media' ? 30.5 : 32.5;
  const letter = (fill: string, dx = 0, dy = 0, extra: Record<string, unknown> = {}) => (
    <MarkLetter text={initials} cx={32 + dx} cy={cy + dy} size={size} font={font} weight={weight} tracking={tracking} fill={fill} {...extra} />
  );

  const grad: Record<MonopolyId, [string, string]> = {
    tech: [core, deep],
    social: ['#ffffff', tint],
    transport: [tint, light],
    finance: [tint, light],
    media: ['#FFFDF7', tint],
  };
  const shadow: Record<MonopolyId, string> = {
    tech: deep,
    social: deep,
    transport: '#000000',
    finance: '#05080F',
    media: '#000000',
  };

  return (
    <g>
      <defs>
        <linearGradient id={`ia-fill-${uid}`} x1="0" y1="0" x2="0.25" y2="1">
          <stop offset="0%" stopColor={grad[family][0]} />
          <stop offset="100%" stopColor={grad[family][1]} />
        </linearGradient>
        <clipPath id={`ia-top-${uid}`}>
          <rect x="0" y="0" width="64" height={cy - 1} />
        </clipPath>
      </defs>

      {/* Family ornament behind the letter */}
      {family === 'tech' && <circle cx="32" cy="32" r="19" fill={light} opacity="0.28" />}
      {family === 'finance' && (
        <g fill="none">
          <circle cx="32" cy="32" r="19.5" stroke={light} strokeWidth="1.6" opacity="0.85" />
          <circle cx="32" cy="32" r="16.8" stroke={light} strokeWidth="0.7" opacity="0.45" strokeDasharray="1.2 2.4" />
        </g>
      )}
      {family === 'media' && (
        <g fill={tint}>
          <rect x="14" y="14.5" width="30" height="1.8" rx="0.9" />
          <rect x="14" y="44.6" width="36" height="1.8" rx="0.9" />
          <rect x="14" y="48.4" width="22" height="1.1" rx="0.55" opacity="0.6" />
        </g>
      )}

      {/* Drop shadow, gradient body, top highlight */}
      {letter(shadow[family], 0.9, 1.4, { opacity: family === 'social' ? 0.35 : 0.45 })}
      {letter(`url(#ia-fill-${uid})`)}
      {letter('#ffffff', 0, 0, { clipPath: `url(#ia-top-${uid})`, opacity: family === 'tech' ? 0.18 : 0.28 })}

      {/* Accent pop */}
      {family === 'tech' && <circle cx="47" cy="45" r="3.4" fill={accent} />}
      {family === 'social' && <circle cx="47.5" cy="44" r="3.6" fill={accent} stroke="#ffffff" strokeWidth="1.2" />}
      {family === 'transport' && (
        <g>
          <rect x="13" y="47" width="9" height="3" rx="1.5" fill={light} />
          <rect x="27.5" y="47" width="9" height="3" rx="1.5" fill={core} />
          <rect x="42" y="47" width="9" height="3" rx="1.5" fill={accent} />
        </g>
      )}
      {family === 'finance' && <rect x="28" y="49.4" width="8" height="2.4" rx="1.2" fill={accent === light ? core : accent} />}
      {family === 'media' && <circle cx="46" cy="48.9" r="2" fill={accent} />}
    </g>
  );
}
