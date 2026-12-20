import type { CtaBlock } from '../siteTypes';
import { scrollWithinSite } from '../scrollWithinSite';

interface SiteCtaProps {
  block: CtaBlock;
}

/** Closing call-to-action panel in the brand core color. */
export function SiteCta({ block }: SiteCtaProps) {
  return (
    <section className="bs-cta">
      <h2>{block.title}</h2>
      <p>{block.body}</p>
      <a
        className="bs-btn bs-btn-light"
        href={block.button.href}
        onClick={(e) => {
          e.preventDefault();
          scrollWithinSite(e.currentTarget, block.button.href);
        }}
      >
        {block.button.label}
      </a>
    </section>
  );
}
