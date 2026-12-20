import type { BespokeLogotypeProps } from './types';

/**
 * Daily Leak monopoly logotype (media).
 * House palette: ['#F3EBDD', '#D8CBB6', '#8E1E1A', '#261612', '#C4842A']
 * Broadsheet masthead serif wordmark — no symbol, no colored box.
 */
export function DailyLeakLogotype({ palette }: BespokeLogotypeProps) {
  const red = palette?.[2] ?? '#8E1E1A';
  const ink = palette?.[3] ?? '#261612';
  const ochre = palette?.[4] ?? '#C4842A';

  return (
    <div className="logotype logotype--daily-leak" aria-label="Daily Leak logo">
      <span className="logotype-dl-top" style={{ background: ink }} aria-hidden="true" />
      <div className="logotype-dl-row">
        <span className="logotype-dl-daily" style={{ color: ink }}>
          DAILY
        </span>
        <span className="logotype-dl-leak" style={{ color: red }}>
          LEAK
        </span>
      </div>
      <div className="logotype-dl-bottom" aria-hidden="true">
        <span className="logotype-dl-rule-main" style={{ background: ink }} />
        <span className="logotype-dl-dot" style={{ background: ochre }} />
        <span className="logotype-dl-rule-sub" style={{ background: red }} />
      </div>
    </div>
  );
}
