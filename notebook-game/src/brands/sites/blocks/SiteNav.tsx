import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { LogotypeView } from '../../logotypes/LogotypeView';
import type { GenericSiteSpec } from '../siteTypes';
import { scrollWithinSite } from '../scrollWithinSite';

interface SiteNavProps {
  spec: GenericSiteSpec;
  /** Opens a web app (when the nav CTA carries an appId). */
  onOpenApp?: (appId: string) => void;
}

/**
 * Sticky top menu: the full logotype on the left (the tile icon lives in
 * the breadcrumb below), anchor links center, CTA right. On narrow frames the links
 * collapse into a hamburger menu. The bespoke
 * logotypes are drawn at display size, so the wrapper zooms them down.
 */
export function SiteNav({ spec, onOpenApp }: SiteNavProps) {
  const { subject } = spec;
  const [open, setOpen] = useState(false);
  return (
    <nav className={`bs-nav${open ? ' is-open' : ''}`}>
      <a
        className="bs-nav-brand"
        href="#overview"
        aria-label={`${subject.name} — back to top`}
        onClick={(e) => {
          e.preventDefault();
          scrollWithinSite(e.currentTarget, '#overview');
        }}
      >
        <span className="bs-nav-logo">
          <LogotypeView
            id={subject.kind === 'monopoly' ? subject.monopolyId : subject.id}
            kind={subject.kind}
            name={subject.name}
            palette={subject.palette}
          />
        </span>
      </a>
      <ul className="bs-nav-links">
        {spec.navLinks.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                setOpen(false);
                scrollWithinSite(e.currentTarget, link.href);
              }}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      {spec.navCta.appId && onOpenApp ? (
        <button
          type="button"
          className="bs-nav-cta"
          onClick={() => onOpenApp(spec.navCta.appId as string)}
        >
          {spec.navCta.label}
        </button>
      ) : (
        <a
          className="bs-nav-cta"
          href={spec.navCta.href}
          onClick={(e) => {
            e.preventDefault();
            scrollWithinSite(e.currentTarget, spec.navCta.href);
          }}
        >
          {spec.navCta.label}
        </a>
      )}
      <button
        type="button"
        className="bs-nav-burger"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? 'Close menu' : 'Open menu'}
      >
        {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
      </button>
    </nav>
  );
}
