import type { StatsBlock } from '../siteTypes';

interface SiteStatsProps {
  block: StatsBlock;
}

/** Four-up fact band that sits right under the hero. */
export function SiteStats({ block }: SiteStatsProps) {
  return (
    <section className="bs-stats" aria-label="Highlights">
      {block.items.map((item) => (
        <div className="bs-stat" key={item.label}>
          <strong>{item.value}</strong>
          <span>{item.label}</span>
        </div>
      ))}
    </section>
  );
}
