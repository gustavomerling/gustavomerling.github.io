import type { HeroBlock } from '../siteTypes';
import { scrollWithinSite } from '../scrollWithinSite';

interface SiteHeroProps {
  block: HeroBlock;
  /** Opens a web app (set when the primary CTA carries an appId). */
  onOpenApp?: (appId: string) => void;
}

/**
 * Splits a hero title into plain and emphasized segments. Builders mark
 * emphasis with asterisks (`*Oblivion.* Your data outlives you.`); the
 * emphasized parts render heavy while the rest stays at the base weight,
 * so every hero carries two font weights.
 */
function emphasizedTitle(title: string) {
  return title.split('*').map((segment, i) =>
    i % 2 === 1 ? <strong key={i}>{segment}</strong> : <span key={i}>{segment}</span>,
  );
}

/** Opening block: eyebrow badge, title, subtitle and the two main actions. */
export function SiteHero({ block, onOpenApp }: SiteHeroProps) {
  const { primaryCta } = block;
  return (
    <section className="bs-hero" id={block.id}>
      <span className="bs-eyebrow">{block.eyebrow}</span>
      <h1>{emphasizedTitle(block.title)}</h1>
      <p className="bs-hero-sub">{block.subtitle}</p>
      <div className="bs-hero-actions">
        {primaryCta.appId && onOpenApp ? (
          <button
            type="button"
            className="bs-btn bs-btn-primary"
            onClick={() => onOpenApp(primaryCta.appId as string)}
          >
            {primaryCta.label}
          </button>
        ) : (
          <a
            className="bs-btn bs-btn-primary"
            href={primaryCta.href}
            onClick={(e) => {
              e.preventDefault();
              scrollWithinSite(e.currentTarget, primaryCta.href);
            }}
          >
            {primaryCta.label}
          </a>
        )}
        <a
          className="bs-btn bs-btn-ghost"
          href={block.secondaryCta.href}
          onClick={(e) => {
            e.preventDefault();
            scrollWithinSite(e.currentTarget, block.secondaryCta.href);
          }}
        >
          {block.secondaryCta.label}
        </a>
      </div>
    </section>
  );
}
