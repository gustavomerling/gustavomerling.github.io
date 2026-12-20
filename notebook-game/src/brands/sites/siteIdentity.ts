import type { MonopolyId } from '../languages';

/**
 * Visual identity tokens for a site, derived from the monopoly's graphic
 * language (src/brands/languages.ts): fonts follow each house wordmark
 * (brand sites override the display font with their own wordmark), and
 * corner radii follow the tile shape — squircle, disc, slab, vault plate
 * or the square Daily Leak seal.
 */

export interface SiteIdentity {
  bodyFont: string;
  displayFont: string;
  /** Applied to headings and buttons: transport/media set type in caps. */
  displayTransform: 'uppercase' | 'none';
  radiusCard: string;
  radiusControl: string;
  radiusPanel: string;
  radiusTile: string;
}

export const SITE_IDENTITY: Record<MonopolyId, SiteIdentity> = {
  // Flat OS squircle: generously rounded, pills for controls.
  tech: {
    bodyFont: "'Segoe UI', system-ui, sans-serif",
    displayFont: "'Segoe UI', system-ui, sans-serif",
    displayTransform: 'none',
    radiusCard: '20px',
    radiusControl: '14px',
    radiusPanel: '24px',
    radiusTile: '12px',
  },
  // Glossy glass disc: everything round.
  social: {
    bodyFont: "ui-rounded, 'Trebuchet MS', 'Segoe UI', sans-serif",
    displayFont: "ui-rounded, 'Trebuchet MS', 'Segoe UI', sans-serif",
    displayTransform: 'none',
    radiusCard: '26px',
    radiusControl: '999px',
    radiusPanel: '30px',
    radiusTile: '999px',
  },
  // Night asphalt slab: heavy, almost square.
  transport: {
    bodyFont: "'Arial Narrow', 'Segoe UI', sans-serif",
    displayFont: "'Arial Narrow', 'Segoe UI', sans-serif",
    displayTransform: 'uppercase',
    radiusCard: '4px',
    radiusControl: '4px',
    radiusPanel: '6px',
    radiusTile: '3px',
  },
  // Armored vault plate: small radius, classical geometry.
  finance: {
    bodyFont: "'Book Antiqua', 'Palatino Linotype', Georgia, serif",
    displayFont: "Georgia, 'Times New Roman', serif",
    displayTransform: 'none',
    radiusCard: '6px',
    radiusControl: '6px',
    radiusPanel: '8px',
    radiusTile: '4px',
  },
  // Newsprint seal: square corners, like the Daily Leak plates.
  media: {
    bodyFont: "Georgia, 'Iowan Old Style', serif",
    displayFont: "'Iowan Old Style', Georgia, serif",
    displayTransform: 'uppercase',
    radiusCard: '0px',
    radiusControl: '0px',
    radiusPanel: '0px',
    radiusTile: '0px',
  },
};

export function identityFor(monopolyId: MonopolyId): SiteIdentity {
  return SITE_IDENTITY[monopolyId];
}
