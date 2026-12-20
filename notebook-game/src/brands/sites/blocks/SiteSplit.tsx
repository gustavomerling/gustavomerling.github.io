import { Check } from 'lucide-react';
import { BrandLogo } from '../../BrandLogo';
import { MonopolyLogo } from '../../MonopolyLogo';
import { PALETTE_ROLES } from '../../palettes';
import type { SiteSubject, SplitBlock } from '../siteTypes';

interface SiteSplitProps {
  block: SplitBlock;
  subject: SiteSubject;
}

/** Two-column block: copy + checklist on the left, identity panel on the right. */
export function SiteSplit({ block, subject }: SiteSplitProps) {
  return (
    <section className="bs-section bs-split" id={block.id}>
      <div className="bs-split-copy">
        {block.eyebrow && <span className="bs-eyebrow bs-eyebrow-soft">{block.eyebrow}</span>}
        <h2>{block.title}</h2>
        <p>{block.body}</p>
        <ul className="bs-checklist">
          {block.bullets.map((bullet) => (
            <li key={bullet}>
              <Check size={16} aria-hidden />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>
      <figure className="bs-split-media">
        {subject.kind === 'brand' ? (
          <BrandLogo brandId={subject.id} size={96} palette={subject.palette} />
        ) : (
          <MonopolyLogo monopolyId={subject.monopolyId} size={96} />
        )}
        <figcaption>
          <strong>{subject.name}</strong>
          <span>{subject.domain}</span>
        </figcaption>
        <div className="bs-split-palette">
          {subject.palette.map((hex, i) => (
            <span key={hex + i} title={`${PALETTE_ROLES[i] ?? ''} ${hex}`} style={{ background: hex }} />
          ))}
        </div>
      </figure>
    </section>
  );
}
