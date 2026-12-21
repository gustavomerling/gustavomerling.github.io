import { BrandLockup } from '../../../brands/BrandLockup';
import { BrandLogo } from '../../../brands/BrandLogo';
import { getBrandInfo } from '../../../brands/brandLookup';
import type { Site } from '../../data/sites';

interface BrowserSiteViewProps {
  site: Site;
  onVisit: (siteId: string) => void;
}

// Branded view of an open site inside the Legacy Browser browser.
export function BrowserSiteView({ site, onVisit }: BrowserSiteViewProps) {
  const brand = getBrandInfo(site.brandId);
  return (
    <div className="browser-site">
      <div className="browser-site-head" style={{ borderLeftColor: site.accent }}>
        <BrandLogo brandId={site.brandId} size={30} palette={brand?.palette} />
        <div className="browser-site-meta">
          {brand ? (
            <div className="browser-site-lockup">
              <BrandLockup
                brandId={site.brandId}
                name={brand.name}
                language={brand.monopolyId}
                palette={brand.palette}
              />
            </div>
          ) : (
            <strong>{site.name}</strong>
          )}
          <small>{site.domain}</small>
        </div>
        <span className="browser-site-badge">{brand?.monopolyName ?? site.category}</span>
      </div>
      {site.sections.map((section, i) => (
        <div key={i} className="browser-site-section">
          {section.title && <h4>{section.title}</h4>}
          {section.lines.map((line, j) => (
            <p key={j}>{line}</p>
          ))}
          {section.links && (
            <div className="browser-site-links">
              {section.links.map((l, j) => (
                <button key={j} type="button" onClick={() => onVisit(l.to)}>
                  {l.label}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
