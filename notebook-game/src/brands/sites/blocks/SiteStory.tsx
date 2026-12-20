import type { StoryBlock } from '../siteTypes';

interface SiteStoryProps {
  block: StoryBlock;
}

/** Long-form lore: heading plus prose paragraphs. */
export function SiteStory({ block }: SiteStoryProps) {
  return (
    <section className="bs-section bs-story" id={block.id}>
      <header className="bs-story-head">
        {block.eyebrow && <span className="bs-eyebrow bs-eyebrow-soft">{block.eyebrow}</span>}
        <h2>{block.title}</h2>
      </header>
      {block.paragraphs.map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
    </section>
  );
}
