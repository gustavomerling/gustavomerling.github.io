import { ArrowRight } from 'lucide-react';
import { BrandLogo } from '../../BrandLogo';
import { paletteFor } from '../../palettes';
import { entryForBrand, type MonopolyAppEntry } from '../apps/monopolyApps';
import type { ProductsBlock, SiteSubject } from '../siteTypes';

interface SiteProductsProps {
  block: ProductsBlock;
  /** Navigates the modal to a product's own site. */
  onSelectSubject?: (subject: SiteSubject) => void;
  /** Opens the product's app directly in the modal. */
  onOpenAppEntry?: (entry: MonopolyAppEntry) => void;
}

/** The monopoly's product index as a card grid — two across keeps scroll short. */
export function SiteProducts({ block, onSelectSubject, onOpenAppEntry }: SiteProductsProps) {
  return (
    <section className="bs-section" id={block.id}>
      {(block.eyebrow || block.heading || block.intro) && (
        <header className="bs-section-head">
          {block.eyebrow && <span className="bs-eyebrow bs-eyebrow-soft">{block.eyebrow}</span>}
          {block.heading && <h2>{block.heading}</h2>}
          {block.intro && <p>{block.intro}</p>}
        </header>
      )}
      <ul className="bs-products">
        {block.items.map((item) => {
          const entry = entryForBrand(item.subject.id);
          return (
            <li className="bs-product" key={item.subject.id}>
              <div className="bs-product-top">
                <BrandLogo brandId={item.subject.id} size={44} palette={paletteFor(item.subject.id)} />
                <div className="bs-product-text">
                  <strong>{item.subject.name}</strong>
                  <span className="bs-product-meta">
                    {item.categoryLabel} · {item.subject.domain}
                  </span>
                </div>
              </div>
              <p className="bs-product-tag">{item.subject.tagline}</p>
              {(onSelectSubject || (onOpenAppEntry && entry)) && (
                <span className="bs-product-actions">
                  {onSelectSubject && (
                    <button
                      type="button"
                      className="bs-product-visit"
                      onClick={() => onSelectSubject(item.subject)}
                      aria-label={`Visit the ${item.subject.name} site`}
                    >
                      Visit site
                      <ArrowRight size={14} aria-hidden />
                    </button>
                  )}
                  {onOpenAppEntry && entry && (
                    <button
                      type="button"
                      className="bs-product-openapp"
                      onClick={() => onOpenAppEntry(entry)}
                      aria-label={`Open the ${entry.label} app`}
                    >
                      Open App
                    </button>
                  )}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
