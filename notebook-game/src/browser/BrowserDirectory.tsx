import { SITE_GROUPS } from '../os/data/sites';
import { SiteMark } from './SiteRow';

interface BrowserDirectoryProps {
  onVisit: (siteId: string) => void;
}

// Every site and app of /brands, grouped by monopoly.
export function BrowserDirectory({ onVisit }: BrowserDirectoryProps) {
  return (
    <div className="lb-directory">
      {SITE_GROUPS.map((group) => (
        <section key={group.monopolyId} className="lb-group">
          <div className="lb-section-head">
            <span>{group.name}</span>
            <small>{group.sites.length} sites</small>
          </div>
          <div className="lb-tiles">
            {group.sites.map((s) => (
              <button key={s.id} type="button" className="lb-tile" onClick={() => onVisit(s.id)}>
                <SiteMark site={s} size={28} />
                <span>{s.name}</span>
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
