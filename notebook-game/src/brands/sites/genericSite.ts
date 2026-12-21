import { SELECTED_BRANDS } from '../brandsSelection';
import { houseFor, paletteFor } from '../palettes';
import type { MonopolyId } from '../languages';
import { entryForBrand } from './apps/monopolyApps';
import { webAppForBrand } from './apps/webApps';
import type { GenericSiteSpec, SiteSubject } from './siteTypes';

/**
 * Builds the generic (step 1) website for any brand or monopoly from its
 * identity data alone: name, tagline, palette and monopoly. Nothing here
 * knows a specific brand — that is step 2, which will provide one builder
 * per subject returning the same GenericSiteSpec schema.
 */

const BRAND_NOUN: Record<string, string> = {
  'computer-os': 'operating system',
  'mobile-os': 'mobile operating system',
  browser: 'web browser',
  email: 'email',
  maps: 'maps and location',
  calendar: 'calendar',
  cloud: 'cloud storage',
  search: 'search engine',
  spreadsheet: 'spreadsheet app',
  calculator: 'calculator',
  files: 'file manager',
  notes: 'notes app',
  terminal: 'terminal',
  photos: 'photo app',
  messaging: 'messaging app',
  'photo-social': 'photo sharing network',
  'general-social': 'social network',
  microblog: 'microblog',
  professional: 'professional network',
  dating: 'dating app',
  'ride-hailing': 'ride service',
  'ride-hailing-alt': 'ride service',
  'food-delivery': 'food delivery service',
  bank: 'bank',
  'card-network': 'payment network',
  'news-portal': 'news portal',
  forum: 'community forum',
  'police-report': 'reporting service',
};

const MONOPOLY_NOUN: Record<MonopolyId, string> = {
  tech: 'technology group',
  social: 'social group',
  transport: 'transport and delivery group',
  finance: 'financial group',
  media: 'media group',
};

export function slugify(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'site';
}

/** Domain suffix per monopoly, matching the in-game sites (searchparty.lgcy, estatebank.estate…). */
const MONOPOLY_TLD: Record<MonopolyId, string> = {
  tech: 'lgcy',
  social: 'social',
  transport: 'mile',
  finance: 'estate',
  media: 'leak',
};

export function domainFor(name: string, monopolyId?: MonopolyId): string {
  return `${slugify(name)}.${monopolyId ? MONOPOLY_TLD[monopolyId] : 'com'}`;
}

export function nounForBrand(brandId: string): string {
  return BRAND_NOUN[brandId] ?? 'service';
}

export function nounForMonopoly(monopolyId: MonopolyId): string {
  return MONOPOLY_NOUN[monopolyId];
}

function indefinite(noun: string): string {
  return `${/^[aeiou]/i.test(noun) ? 'an' : 'a'} ${noun}`;
}

function padPalette(palette: string[], monopolyId: MonopolyId): string[] {
  if (palette.length >= 5) return palette.slice(0, 5);
  return [...palette, ...houseFor(monopolyId).colors].slice(0, 5);
}

export function brandSiteSubject(input: {
  brandId: string;
  name: string;
  tagline: string;
  monopolyId: MonopolyId;
  monopolyName: string;
  monopolyTagline: string;
  palette: string[];
}): SiteSubject {
  return {
    kind: 'brand',
    id: input.brandId,
    name: input.name,
    tagline: input.tagline,
    monopolyId: input.monopolyId,
    monopolyName: input.monopolyName,
    monopolyTagline: input.monopolyTagline,
    palette: padPalette(input.palette, input.monopolyId),
    domain: domainFor(input.name, input.monopolyId),
  };
}

export function monopolySiteSubject(input: {
  monopolyId: MonopolyId;
  name: string;
  tagline: string;
}): SiteSubject {
  return {
    kind: 'monopoly',
    id: input.monopolyId,
    name: input.name,
    tagline: input.tagline,
    monopolyId: input.monopolyId,
    monopolyName: input.name,
    monopolyTagline: input.tagline,
    palette: houseFor(input.monopolyId).colors,
    domain: domainFor(input.name, input.monopolyId),
  };
}

/** Resolves a brandId to its full site subject (used by web app results). */
export function brandSiteSubjectById(brandId: string): SiteSubject | null {
  for (const monopoly of SELECTED_BRANDS) {
    const brand = monopoly.brands.find((b) => b.brandId === brandId);
    if (!brand) continue;
    return brandSiteSubject({
      brandId: brand.brandId,
      name: brand.chosen.name,
      tagline: brand.chosen.rationale,
      monopolyId: monopoly.monopolyId as MonopolyId,
      monopolyName: monopoly.monopolyName,
      monopolyTagline: monopoly.monopolyRationale,
      palette: paletteFor(brand.brandId),
    });
  }
  return null;
}

/** Resolves a monopolyId to its full site subject (brand footer links). */
export function monopolySiteSubjectById(monopolyId: MonopolyId): SiteSubject | null {
  const monopoly = SELECTED_BRANDS.find((m) => m.monopolyId === monopolyId);
  if (!monopoly) return null;
  return monopolySiteSubject({
    monopolyId,
    name: monopoly.monopolyName,
    tagline: monopoly.monopolyRationale,
  });
}

export function buildGenericSite(subject: SiteSubject): GenericSiteSpec {
  const { name, monopolyName, monopolyTagline, tagline } = subject;
  const isMonopoly = subject.kind === 'monopoly';
  const webApp = isMonopoly ? undefined : webAppForBrand(subject.id);
  const nativeEntry = isMonopoly || webApp ? undefined : entryForBrand(subject.id);
  const noun = isMonopoly
    ? MONOPOLY_NOUN[subject.monopolyId]
    : (BRAND_NOUN[subject.id] ?? 'service');

  const heroTitle = `*${name}.* ${tagline}`;
  const heroSubtitle = isMonopoly
    ? `${monopolyTagline} ${name} is ${indefinite(noun)} bringing its services together under one account, one palette and one promise: it just works, mostly.`
    : `${name} is ${indefinite(noun)} from ${monopolyName}. One account, every service in the family, and an interface that stays out of your way.`;

  return {
    subject,
    navLinks: [
      { label: 'Overview', href: '#overview' },
      { label: 'Features', href: '#features' },
      { label: 'About', href: '#about' },
      { label: 'FAQ', href: '#faq' },
    ],
    navCta: webApp
      ? { label: webApp.ctaLabel, href: '#app', appId: webApp.id }
      : isMonopoly
        ? { label: 'Explore services', href: '#products' }
        : { label: 'Get started', href: '#features' },
    blocks: [
      {
        type: 'hero',
        id: 'overview',
        eyebrow: isMonopoly ? noun : `${monopolyName} · ${noun}`,
        title: heroTitle,
        subtitle: heroSubtitle,
        primaryCta: webApp
          ? { label: webApp.ctaLabel, href: '#app', appId: webApp.id }
          : nativeEntry?.ctaLabel
            ? { label: nativeEntry.ctaLabel, href: '#app', appId: nativeEntry.appId }
            : { label: isMonopoly ? 'Explore services' : 'Get started', href: '#features' },
        secondaryCta: { label: 'Learn more', href: '#about' },
      },
      {
        type: 'stats',
        items: [
          { value: '1 account', label: isMonopoly ? 'Every service included' : `Every ${monopolyName} service` },
          { value: '24/7', label: 'Always on, mostly' },
          { value: '0', label: 'Extra accounts to remember' },
          { value: '100%', label: isMonopoly ? 'Part of your day' : `Part of ${monopolyName}` },
        ],
      },
      {
        type: 'cards',
        id: 'features',
        eyebrow: 'Why ' + name,
        heading: `Built to be ${isMonopoly ? 'relied on' : 'forgotten, in a good way'}`,
        intro: `Most of what ${name} does should feel obvious. These are the four promises every ${monopolyName} service is built on.`,
        columns: 4,
        cards: [
          {
            icon: 'shield',
            title: 'Private by default',
            body: `Your ${noun} stays yours. ${name} keeps data collection quiet, visible and easy to switch off.`,
            badge: 'Included',
          },
          {
            icon: 'zap',
            title: 'Fast everywhere',
            body: 'Opens instantly on the computer at your desk and on the phone already in your pocket.',
          },
          {
            icon: 'layers',
            title: 'One family',
            body: isMonopoly
              ? `Every service below ${name} shares the same account, settings and support.`
              : `Sign in once and ${name} works with the rest of the ${monopolyName} family.`,
            badge: monopolyName,
          },
          {
            icon: 'sparkles',
            title: 'Calm by design',
            body: 'No clutter, no surprise popups. The important thing is big; everything else waits its turn.',
          },
        ],
      },
      {
        type: 'split',
        id: 'about',
        eyebrow: `About ${name}`,
        title: isMonopoly ? 'One group. Every service. One account.' : `A ${noun} that behaves itself`,
        body: `${tagline} That is the whole pitch: ${name} is ${indefinite(noun)} from ${monopolyName} — "${monopolyTagline}" — designed to do its job and then get out of the way.`,
        bullets: isMonopoly
          ? [
              'Every service under one roof, one sign-in',
              'Shared settings across phone and computer',
              'Support that knows you across products',
            ]
          : [
              `Part of ${monopolyName}, not a random download`,
              'Works on phone and computer with the same account',
              'Settings and history stay in sync',
            ],
        media: 'identity',
      },
      {
        type: 'quote',
        text: `${name} just works. Until it doesn't — and then support actually answers.`,
        attribution: 'A very real customer, probably',
      },
      {
        type: 'faq',
        id: 'faq',
        eyebrow: 'Questions',
        heading: 'Before you ask',
        items: [
          {
            question: isMonopoly ? `What is ${name}?` : `Is ${name} part of ${monopolyName}?`,
            answer: isMonopoly
              ? `${name} is ${indefinite(noun)}. Its services share one account and one house style — "${monopolyTagline}"`
              : `Yes. ${name} is ${indefinite(noun)} from ${monopolyName}, and your ${monopolyName} account works across the whole family.`,
          },
          {
            question: 'How much does it cost?',
            answer: 'The basics are free. Advanced features are there when you need them, not sold to you on day one.',
          },
          {
            question: 'Can I use it on my phone and my computer?',
            answer: 'Yes. One account keeps everything in sync, whichever screen you open next.',
          },
        ],
      },
      {
        type: 'cta',
        title: isMonopoly ? `Meet everything ${name} does` : `Try ${name} today`,
        body: isMonopoly
          ? 'One account for the whole group. Start with any service; the rest are already there.'
          : `Free to start, quiet by default, and part of ${monopolyName} from the first minute.`,
        button: { label: isMonopoly ? 'Explore services' : 'Get started free', href: '#overview' },
      },
    ],
    footer: {
      note: `© 2026 ${name}${isMonopoly ? '' : ` — a ${monopolyName} company`}. Generic template layout (step 1).`,
    },
  };
}
