import {
  Check,
  Eye,
  Globe,
  Landmark,
  Layers,
  Lock,
  Moon,
  Newspaper,
  Shield,
  Sparkles,
  Users,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import type { CardsBlock, SiteIcon } from '../siteTypes';

const ICONS: Record<SiteIcon, LucideIcon> = {
  shield: Shield,
  zap: Zap,
  layers: Layers,
  globe: Globe,
  lock: Lock,
  users: Users,
  sparkles: Sparkles,
  check: Check,
  moon: Moon,
  eye: Eye,
  landmark: Landmark,
  newspaper: Newspaper,
};

interface SiteCardsProps {
  block: CardsBlock;
}

/** Section heading plus a responsive card grid (2, 3 or 4 columns). */
export function SiteCards({ block }: SiteCardsProps) {
  return (
    <section className="bs-section" id={block.id}>
      {(block.eyebrow || block.heading || block.intro) && (
        <header className="bs-section-head">
          {block.eyebrow && <span className="bs-eyebrow bs-eyebrow-soft">{block.eyebrow}</span>}
          {block.heading && <h2>{block.heading}</h2>}
          {block.intro && <p>{block.intro}</p>}
        </header>
      )}
      <div className={`bs-cards bs-cards--${block.columns}`}>
        {block.cards.map((card) => {
          const Icon = ICONS[card.icon];
          return (
            <article className="bs-card" key={card.title}>
              <span className="bs-card-icon">
                <Icon size={20} aria-hidden />
              </span>
              {card.badge && <span className="bs-card-badge">{card.badge}</span>}
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
