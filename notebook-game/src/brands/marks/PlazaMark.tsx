import { useId } from 'react';
import type { BespokeMarkProps } from './types';

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/**
 * Plaza brand mark (forum — ForumBR analogue).
 * Palette: ['#F5F0E6', '#C4B5FD', '#6D28D9', '#3B0764', '#A16207']
 * Open town-square courtyard frame enclosing a silent ring of purple dots
 * around one active ochre poster dot.
 */
export function PlazaMark({ size = 68, bare = false, palette, label = 'Plaza' }: BespokeMarkProps) {
  const uid = safeId(useId());
  const paper = palette?.[0] ?? '#F5F0E6';
  const soft = palette?.[1] ?? '#C4B5FD';
  const purple = palette?.[2] ?? '#6D28D9';
  const deep = palette?.[3] ?? '#3B0764';
  const ochre = palette?.[4] ?? '#A16207';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label={`${label} mark`}
      style={{ display: 'block', flexShrink: 0 }}
    >
      <defs>
        <linearGradient id={`pz-paper-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#FAF7F0" />
          <stop offset="55%" stopColor={paper} />
          <stop offset="100%" stopColor="#E6DCF0" />
        </linearGradient>
        <linearGradient id={`pz-purple-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={purple} />
          <stop offset="100%" stopColor={deep} />
        </linearGradient>
      </defs>

      {!bare && (
        <g>
          <rect x="1" y="1" width="62" height="62" rx="12" fill={`url(#pz-paper-${uid})`} stroke={deep} strokeOpacity="0.18" strokeWidth="1.2" />
          <rect
            x="5.5"
            y="5.5"
            width="53"
            height="53"
            rx="8.2"
            fill="none"
            stroke={purple}
            strokeOpacity="0.22"
            strokeWidth="1.1"
            strokeDasharray="3 3"
          />
          <g stroke={ochre} strokeOpacity="0.45" strokeWidth="1.2" strokeLinecap="round">
            <path d="M9.5 13V9.5H13" fill="none" />
            <path d="M51 9.5H54.5V13" fill="none" />
            <path d="M9.5 51V54.5H13" fill="none" />
            <path d="M51 54.5H54.5V51" fill="none" />
          </g>
        </g>
      )}

      <g transform={bare ? 'translate(32 32) scale(1.16) translate(-32 -32)' : undefined}>
        {/* Architectural open square courtyard frame with bottom-center entry gap */}
        <path
          d="M 25.6 50.2 H 15.8 A 2 2 0 0 1 13.8 48.2 V 15.8 A 2 2 0 0 1 15.8 13.8 H 48.2 A 2 2 0 0 1 50.2 15.8 V 48.2 A 2 2 0 0 1 48.2 50.2 H 38.4"
          fill="none"
          stroke={`url(#pz-purple-${uid})`}
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Subtle lavender inner courtyard ring */}
        <circle cx="32" cy="32" r="10.4" fill="none" stroke={soft} strokeWidth="1.8" strokeDasharray="3 3" />

        {/* Four corner listener dots in deep royal purple */}
        {[
          [22.6, 22.6],
          [41.4, 22.6],
          [22.6, 41.4],
          [41.4, 41.4],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="3.9" fill={`url(#pz-purple-${uid})`} />
        ))}

        {/* Small center echo ring around the lone ochre speaker */}
        <circle cx="32" cy="32" r="5.6" fill={ochre} />
        <circle cx="30.4" cy="30.4" r="1.4" fill={paper} opacity="0.45" />
      </g>
    </svg>
  );
}
