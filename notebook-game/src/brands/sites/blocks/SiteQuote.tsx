import type { QuoteBlock } from '../siteTypes';

interface SiteQuoteProps {
  block: QuoteBlock;
}

/** Centered testimonial block. */
export function SiteQuote({ block }: SiteQuoteProps) {
  return (
    <figure className="bs-quote">
      <blockquote>{block.text}</blockquote>
      <figcaption>{block.attribution}</figcaption>
    </figure>
  );
}
