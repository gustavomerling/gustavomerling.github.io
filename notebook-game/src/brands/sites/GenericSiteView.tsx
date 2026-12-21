import { useLayoutEffect, useRef } from 'react';
import { fixOrphanLines } from './avoidOrphans';
import { siteStyleVars } from './siteVars';
import type { MonopolyAppEntry } from './apps/monopolyApps';
import type { GenericSiteSpec, SiteSubject } from './siteTypes';
import { SiteNav } from './blocks/SiteNav';
import { SiteHero } from './blocks/SiteHero';
import { SiteStats } from './blocks/SiteStats';
import { SiteCards } from './blocks/SiteCards';
import { SiteProducts } from './blocks/SiteProducts';
import { SiteSplit } from './blocks/SiteSplit';
import { SiteStory } from './blocks/SiteStory';
import { SiteQuote } from './blocks/SiteQuote';
import { SiteFaq } from './blocks/SiteFaq';
import { SiteCta } from './blocks/SiteCta';
import { SiteFooter } from './blocks/SiteFooter';

interface GenericSiteProps {
  spec: GenericSiteSpec;
  /** Navigates the modal to another subject's site (product rows). */
  onNavigateSubject?: (subject: SiteSubject) => void;
  /** Opens a web app from the hero's primary button. */
  onOpenApp?: (appId: string) => void;
  /** Opens a product's app straight from the monopoly product grid. */
  onOpenAppEntry?: (entry: MonopolyAppEntry) => void;
}

/**
 * Renders a GenericSiteSpec. The subject's palette, fonts and corner radii
 * become CSS variables (--bs-tint/light/core/deep/accent, --bs-font-*,
 * --bs-r-*) so every block styles itself from the identity without knowing
 * which brand it is. Brand sites display-set in their own wordmark font.
 */
export function GenericSiteView({ spec, onNavigateSubject, onOpenApp, onOpenAppEntry }: GenericSiteProps) {
  const siteRef = useRef<HTMLDivElement>(null);

  // Keep last lines from becoming short orphans once layout is known.
  useLayoutEffect(() => {
    const root = siteRef.current;
    if (!root) return;
    const fix = () => fixOrphanLines(root);
    fix();
    // The frame (desktop window, phone, modal preview) can resize without the window resizing.
    let width = root.clientWidth;
    const observer = new ResizeObserver(() => {
      if (root.clientWidth === width) return;
      width = root.clientWidth;
      fix();
    });
    observer.observe(root);
    return () => observer.disconnect();
  }, [spec]);

  const { subject } = spec;
  const vars = siteStyleVars(subject);

  return (
    <div className="bs-site" style={vars} ref={siteRef}>
      <SiteNav spec={spec} onOpenApp={onOpenApp} />
      <main className="bs-main">
        {spec.blocks.map((block, i) => {
          switch (block.type) {
            case 'hero':
              return <SiteHero key={i} block={block} onOpenApp={onOpenApp} />;
            case 'stats':
              return <SiteStats key={i} block={block} />;
            case 'cards':
              return <SiteCards key={i} block={block} />;
            case 'products':
              return (
                <SiteProducts
                  key={i}
                  block={block}
                  onSelectSubject={onNavigateSubject}
                  onOpenAppEntry={onOpenAppEntry}
                />
              );
            case 'split':
              return <SiteSplit key={i} block={block} subject={spec.subject} />;
            case 'story':
              return <SiteStory key={i} block={block} />;
            case 'quote':
              return <SiteQuote key={i} block={block} />;
            case 'faq':
              return <SiteFaq key={i} block={block} />;
            case 'cta':
              return <SiteCta key={i} block={block} />;
            default:
              return null;
          }
        })}
      </main>
      <SiteFooter spec={spec} onNavigateSubject={onNavigateSubject} />
    </div>
  );
}
