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
 * the breadcrumb below), anchor links center, CTA right. The bespoke
 * logotypes are drawn at display size, so the wrapper zooms them down.
 */
export function SiteNav({ spec, onOpenApp }: SiteNavProps) {
  const { subject } = spec;
  return (
    <nav className="bs-nav">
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
    </nav>
  );
}
