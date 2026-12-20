import { SELECTED_BRANDS } from '../brandsSelection';
import { paletteFor } from '../palettes';
import { brandSiteSubject, nounForBrand } from './genericSite';
import { MONOPOLY_LORE } from './monopolyLore';
import type { GenericSiteSpec, ProductItem, SiteSubject } from './siteTypes';

/**
 * Builds a monopoly's institutional site: lore blocks from monopolyLore.ts
 * plus its real product list from SELECTED_BRANDS. Each product row carries
 * the brand's own SiteSubject, so choosing one navigates the modal to that
 * brand's site instead of being a dead link.
 */
export function buildMonopolySite(subject: SiteSubject): GenericSiteSpec {
  const monopolyId = subject.monopolyId;
  const lore = MONOPOLY_LORE[monopolyId];
  const monopoly = SELECTED_BRANDS.find((m) => m.monopolyId === monopolyId);

  const products: ProductItem[] = (monopoly?.brands ?? []).map((brand) => ({
    categoryLabel: nounForBrand(brand.brandId),
    subject: brandSiteSubject({
      brandId: brand.brandId,
      name: brand.chosen.name,
      tagline: brand.chosen.rationale,
      monopolyId,
      monopolyName: subject.monopolyName,
      monopolyTagline: subject.monopolyTagline,
      palette: paletteFor(brand.brandId),
    }),
  }));

  return {
    subject,
    navLinks: [
      { label: 'Overview', href: '#overview' },
      { label: 'Products', href: '#products' },
      { label: 'Our story', href: '#story' },
      { label: 'FAQ', href: '#faq' },
    ],
    navCta: { label: 'See products', href: '#products' },
    blocks: [
      {
        type: 'hero',
        id: 'overview',
        eyebrow: lore.kicker,
        title: `*${subject.name}.* ${subject.tagline}`,
        subtitle: lore.heroSubtitle,
        primaryCta: { label: 'See our products', href: '#products' },
        secondaryCta: { label: 'Our story', href: '#story' },
      },
      {
        type: 'stats',
        items: [
          { value: String(products.length), label: lore.productStatLabel },
          ...lore.stats,
        ],
      },
      {
        type: 'products',
        id: 'products',
        eyebrow: 'The products',
        heading: `Everything under the ${subject.name} name`,
        intro: `Every service below carries the house style and the house promise. Choose one to visit its own site.`,
        items: products,
      },
      {
        type: 'cards',
        id: 'doctrine',
        eyebrow: 'Doctrine',
        heading: lore.doctrine.heading,
        intro: lore.doctrine.intro,
        columns: 4,
        cards: lore.doctrine.cards,
      },
      {
        type: 'story',
        id: 'story',
        eyebrow: 'Our story',
        title: lore.story.title,
        paragraphs: lore.story.paragraphs,
      },
      {
        type: 'quote',
        text: lore.quote.text,
        attribution: lore.quote.attribution,
      },
      {
        type: 'faq',
        id: 'faq',
        eyebrow: 'Questions',
        heading: 'Asked often, answered in house style',
        items: lore.faq,
      },
      {
        type: 'cta',
        title: lore.cta.title,
        body: lore.cta.body,
        button: { label: 'Browse our products', href: '#products' },
      },
    ],
    footer: {
      note: `© 2026 ${subject.name}. ${subject.domain} — written down, kept, and read by everyone inside the house.`,
    },
  };
}
