import type { CSSProperties } from 'react';
import { LANGUAGES } from '../languages';
import { shade } from '../palettes';
import { wordmarkFor } from '../wordmarks';
import { identityFor } from './siteIdentity';
import type { SiteSubject } from './siteTypes';

/**
 * CSS variables for a subject's site/app: palette ladder + derived tones,
 * fonts (brand display font for brands, house font for monopolies) and
 * corner radii per monopoly shape. Shared by GenericSiteView (sites) and
 * WebAppView (apps) so both render with the same identity tokens.
 */
export function siteStyleVars(subject: SiteSubject): CSSProperties {
  const [tint, light, core, deep, accent] = subject.palette;
  const identity = identityFor(subject.monopolyId);
  const displayWeight =
    subject.kind === 'brand'
      ? wordmarkFor(subject.id).weight
      : LANGUAGES[subject.monopolyId].wordmark.weight;
  return {
    '--bs-tint': tint,
    '--bs-light': light,
    '--bs-core': core,
    '--bs-deep': deep,
    '--bs-accent': accent,
    '--bs-ink': shade(deep, -0.45),
    '--bs-muted': shade(deep, 0.45),
    '--bs-border': shade(deep, 0.82),
    '--bs-font-body': identity.bodyFont,
    '--bs-font-display': subject.kind === 'brand' ? wordmarkFor(subject.id).stack : identity.displayFont,
    '--bs-display-transform': identity.displayTransform,
    // Hero title weights: base is the brand/house wordmark weight;
    // emphasis (`*...*` in the title) sits clearly above it.
    '--bs-display-weight': String(displayWeight),
    '--bs-emphasis-weight': String(Math.min(900, displayWeight + 300)),
    '--bs-r-card': identity.radiusCard,
    '--bs-r-control': identity.radiusControl,
    '--bs-r-panel': identity.radiusPanel,
    '--bs-r-tile': identity.radiusTile,
  } as CSSProperties;
}
