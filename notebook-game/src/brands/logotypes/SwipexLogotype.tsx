import { useId } from 'react';
import type { BespokeLogotypeProps } from './types';

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

/**
 * Swipex brand logotype (card-network).
 * Palette: ['#E0E7FF', '#A5B4FC', '#4F46E5', '#312E81', '#C9A227']
 * Kinetic italic payment-network wordmark with a tapered swipe blade underline
 * — no symbol, no colored box.
 */
export function SwipexLogotype({ palette }: BespokeLogotypeProps) {
  const uid = safeId(useId());
  const core = palette?.[2] ?? '#4F46E5';
  const deep = palette?.[3] ?? '#312E81';
  const gold = palette?.[4] ?? '#C9A227';

  return (
    <div className="logotype logotype--swipex" aria-label="Swipex logo">
      <div className="logotype-sx-row">
        <span className="logotype-sx-swipe" style={{ color: deep }}>
          SWIPE
        </span>
        <span className="logotype-sx-x" style={{ color: core }}>
          X
        </span>
      </div>
      <svg
        className="logotype-sx-blade"
        viewBox="0 0 176 9"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`sx-blade-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={deep} stopOpacity="0.1" />
            <stop offset="42%" stopColor={core} />
            <stop offset="76%" stopColor={gold} />
            <stop offset="100%" stopColor={gold} />
          </linearGradient>
        </defs>
        <path d="M 0 5.6 L 146 2.8 L 176 1.2 L 167 7.6 L 142 6.1 Z" fill={`url(#sx-blade-${uid})`} />
      </svg>
    </div>
  );
}
