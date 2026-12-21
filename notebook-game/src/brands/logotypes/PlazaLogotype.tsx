import type { BespokeLogotypeProps } from './types';

/**
 * Forum brand logotype (forum).
 * Palette: ['#F5F0E6', '#C4B5FD', '#6D28D9', '#3B0764', '#A16207']
 * Clean lowercase community wordmark with purple square stop and dotted ochre rule — no symbol, no colored box.
 */
export function PlazaLogotype({ palette }: BespokeLogotypeProps) {
  const purple = palette?.[2] ?? '#6D28D9';
  const deep = palette?.[3] ?? '#3B0764';
  const ochre = palette?.[4] ?? '#A16207';

  return (
    <div className="logotype logotype--plaza" aria-label="Forum logo">
      <div className="logotype-pz-row">
        <span className="logotype-pz-name" style={{ color: deep }}>
          forum
        </span>
        <span className="logotype-pz-stop" style={{ background: purple }} aria-hidden="true" />
      </div>
      <div className="logotype-pz-dots" aria-hidden="true">
        <span style={{ background: ochre }} />
        <span style={{ background: purple }} />
        <span style={{ background: deep }} />
        <span className="logotype-pz-dash" style={{ background: ochre }} />
      </div>
    </div>
  );
}
