import { FamilyTile } from '../tiles/FamilyTile';
import type { AltMarkProps } from '../alt/types';
import { useSvgId } from './useSvgId';

/** Forum, refined: same two thread bubbles with typing dots, now with paper gradients, a reply arrow, a header line and an upvote tick. */
export function ForumRefined({ size, palette, label }: AltMarkProps) {
  const uid = useSvgId();
  const paper = palette[0] ?? '#F5F0E6';
  const soft = palette[1] ?? '#C4B5FD';
  const purple = palette[2] ?? '#6D28D9';
  const deep = palette[3] ?? '#3B0764';
  const ochre = palette[4] ?? '#A16207';
  const front = 'M 18 20 H 37 A 6 6 0 0 1 43 26 V 40 A 6 6 0 0 1 37 46 H 25 L 17 52 L 18.6 46 A 6 6 0 0 1 12 40 V 26 A 6 6 0 0 1 18 20 Z';

  return (
    <FamilyTile family="media" palette={palette} size={size} label={label}>
      <defs>
        <linearGradient id={`fo-front-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#FFFDF7" />
          <stop offset="100%" stopColor={paper} />
        </linearGradient>
        <linearGradient id={`fo-back-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E4DAFE" />
          <stop offset="100%" stopColor={soft} />
        </linearGradient>
      </defs>
      {/* Reply bubble behind, with text lines and a reply arrow */}
      <path d="M 30 14 H 46 A 5 5 0 0 1 51 19 V 31 A 5 5 0 0 1 46 36 H 44 L 46 41 L 39 36 H 30 Z" fill={`url(#fo-back-${uid})`} opacity="0.9" />
      <path d="M 35.6 21.8 L 33.4 19.8 L 35.6 17.8 M 33.6 19.8 H 38.4 A 2.4 2.4 0 0 1 40.8 22.2" fill="none" stroke={deep} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
      <rect x="42.6" y="19" width="5" height="1.8" rx="0.9" fill={deep} opacity="0.45" />
      <rect x="34" y="25" width="12" height="1.8" rx="0.9" fill={deep} opacity="0.35" />
      {/* Front thread bubble */}
      <path d={front} fill="#000000" opacity="0.28" transform="translate(1 1.4)" />
      <path d={front} fill={`url(#fo-front-${uid})`} />
      <path d="M 14.4 26 A 4.6 4.6 0 0 1 18.6 21.6 H 30" fill="none" stroke="#ffffff" strokeWidth="1.2" strokeLinecap="round" opacity="0.9" />
      <circle cx="17.6" cy="26.2" r="2" fill={purple} opacity="0.5" />
      <rect x="21" y="25.3" width="10" height="1.8" rx="0.9" fill={deep} opacity="0.35" />
      {/* Typing dots */}
      <circle cx="20.5" cy="35" r="3" fill={purple} />
      <circle cx="27.5" cy="35" r="3" fill={purple} opacity="0.7" />
      <circle cx="34.5" cy="35" r="3" fill={ochre} />
      <circle cx="19.6" cy="34.1" r="0.9" fill="#ffffff" opacity="0.6" />
      {/* Upvote tick */}
      <path d="M 37.4 43.6 L 39.6 41 L 41.8 43.6 Z" fill={ochre} />
    </FamilyTile>
  );
}
