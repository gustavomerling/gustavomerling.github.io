import { BrandLogo } from '../brands/BrandLogo';
import { getBrandInfo } from '../brands/brandLookup';
import { MonopolyLogo } from '../brands/MonopolyLogo';
import type { Site } from '../os/data/sites';

export function SiteMark({ site, size }: { site: Site; size: number }) {
  if (site.monopolyId) return <MonopolyLogo monopolyId={site.monopolyId} size={size} />;
  return <BrandLogo brandId={site.brandId} size={size} palette={getBrandInfo(site.brandId)?.palette} />;
}

// One site as a result row (search results and favorites).
export function SiteRow({ site, onVisit }: { site: Site; onVisit: (id: string) => void }) {
  return (
    <button type="button" className="lb-result" onClick={() => onVisit(site.id)}>
      <SiteMark site={site} size={28} />
      <div>
        <strong>{site.name}</strong>
        <small>{site.domain}</small>
        <p>{site.summary}</p>
      </div>
    </button>
  );
}
