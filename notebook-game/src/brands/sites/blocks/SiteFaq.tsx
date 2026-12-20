import type { FaqBlock } from '../siteTypes';

interface SiteFaqProps {
  block: FaqBlock;
}

/** FAQ list using native <details>, so it needs no client state. */
export function SiteFaq({ block }: SiteFaqProps) {
  return (
    <section className="bs-section" id={block.id}>
      <header className="bs-section-head">
        {block.eyebrow && <span className="bs-eyebrow bs-eyebrow-soft">{block.eyebrow}</span>}
        {block.heading && <h2>{block.heading}</h2>}
      </header>
      <div className="bs-faq">
        {block.items.map((item) => (
          <details className="bs-faq-item" key={item.question}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
