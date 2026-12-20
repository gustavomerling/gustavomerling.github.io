import type { BespokeLogotypeProps } from './types';

/**
 * DeadFood brand logotype (food-delivery).
 * Palette: ['#FDE8C8', '#F0A05A', '#C5362B', '#6E1414', '#E2C56A']
 * Chunky bold rounded delivery wordmark with crimson-to-bun underline pill — no symbol, no colored box.
 */
export function DeadFoodLogotype({ palette }: BespokeLogotypeProps) {
  const bun = palette?.[1] ?? '#F0A05A';
  const red = palette?.[2] ?? '#C5362B';
  const maroon = palette?.[3] ?? '#6E1414';

  return (
    <div className="logotype logotype--dead-food" aria-label="DeadFood logo">
      <div className="logotype-df-row">
        <span className="logotype-df-dead" style={{ color: maroon }}>
          Dead
        </span>
        <span className="logotype-df-food" style={{ color: red }}>
          Food
        </span>
      </div>
      <span
        className="logotype-df-pill"
        style={{ background: `linear-gradient(90deg, ${maroon} 0%, ${red} 62%, ${bun} 100%)` }}
        aria-hidden="true"
      />
    </div>
  );
}
