import type { MonopolyId } from '../languages';

/**
 * Schema for a fictional brand/monopoly website rendered inside the
 * /brands modal. Step 1 is this generic template system: every site is
 * described by the same block schema, so step 2 only swaps the content
 * builder per brand/monopoly instead of building new layouts.
 */

export type SiteIcon =
  | 'shield'
  | 'zap'
  | 'layers'
  | 'globe'
  | 'lock'
  | 'users'
  | 'sparkles'
  | 'check'
  | 'moon'
  | 'eye'
  | 'landmark'
  | 'newspaper';

export interface SiteSubject {
  kind: 'brand' | 'monopoly';
  /** brandId for brands ('maps'), monopolyId for monopolies ('tech'). */
  id: string;
  name: string;
  /** Short line from the brand selection (its rationale). */
  tagline: string;
  monopolyId: MonopolyId;
  monopolyName: string;
  /** Monopoly rationale, e.g. "Your data outlives you. Probably." */
  monopolyTagline: string;
  /** Five-color palette ladder: tint, light, core, deep, accent. */
  palette: string[];
  domain: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface HeroBlock {
  type: 'hero';
  id: string;
  eyebrow: string;
  /** `*asterisks*` mark emphasized segments, rendered at the heavy weight. */
  title: string;
  subtitle: string;
  /** When `appId` is set, the primary button opens that web app in the modal. */
  primaryCta: { label: string; href: string; appId?: string };
  secondaryCta: { label: string; href: string };
}

export interface StatItem {
  value: string;
  label: string;
}

export interface StatsBlock {
  type: 'stats';
  items: StatItem[];
}

export interface CardItem {
  icon: SiteIcon;
  title: string;
  body: string;
  /** Optional small badge, e.g. "Included". */
  badge?: string;
}

export interface CardsBlock {
  type: 'cards';
  id: string;
  eyebrow?: string;
  heading?: string;
  intro?: string;
  columns: 2 | 3 | 4;
  cards: CardItem[];
}

export interface SplitBlock {
  type: 'split';
  id: string;
  eyebrow?: string;
  title: string;
  body: string;
  bullets: string[];
  /** Visual panel rendered next to the text. */
  media: 'identity';
}

export interface QuoteBlock {
  type: 'quote';
  text: string;
  attribution: string;
}

export interface FaqBlock {
  type: 'faq';
  id: string;
  eyebrow?: string;
  heading?: string;
  items: { question: string; answer: string }[];
}

export interface CtaBlock {
  type: 'cta';
  title: string;
  body: string;
  button: { label: string; href: string };
}

/** One product of a monopoly, listed on the monopoly's own site. */
export interface ProductItem {
  /** Full site subject of the brand, so the row can navigate to its site. */
  subject: SiteSubject;
  /** Neutral category label, e.g. 'web browser', 'messaging app'. */
  categoryLabel: string;
}

export interface ProductsBlock {
  type: 'products';
  id: string;
  eyebrow?: string;
  heading?: string;
  intro?: string;
  items: ProductItem[];
}

/** Long-form lore prose (the monopoly's story). */
export interface StoryBlock {
  type: 'story';
  id: string;
  eyebrow?: string;
  title: string;
  paragraphs: string[];
}

export type SiteBlock =
  | HeroBlock
  | StatsBlock
  | CardsBlock
  | SplitBlock
  | QuoteBlock
  | FaqBlock
  | CtaBlock
  | ProductsBlock
  | StoryBlock;

export interface GenericSiteSpec {
  subject: SiteSubject;
  navLinks: NavLink[];
  navCta: { label: string; href: string; appId?: string };
  blocks: SiteBlock[];
  footer: {
    /** Copyright line, rendered beside the subject's icon. Nothing clicks. */
    note: string;
  };
}
