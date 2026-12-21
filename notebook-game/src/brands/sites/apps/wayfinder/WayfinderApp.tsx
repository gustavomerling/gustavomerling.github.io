import { useMemo, useState } from 'react';
import { History, Search } from 'lucide-react';
import { LogotypeView } from '../../../logotypes/LogotypeView';
import { WayfinderHistory } from './WayfinderHistory';
import { WayfinderLogin } from './WayfinderLogin';
import { WayfinderMap } from './WayfinderMap';
import { WAY_PLACES } from './wayfinderData';
import { ProcImage } from '../../../../photos/ProcImage';

interface WayfinderAppProps {
  mobile: boolean;
  /** Existing monopoly session opens history without the login gate. */
  sessionAccount: string | null;
  onSignIn: (email: string) => void;
  onOpenSite: () => void;
  palette: string[];
}

type Mode = 'map' | 'login' | 'history';

/** Legacy Maps web app: procedural map up front; history behind sign-in. */
export function WayfinderApp({ mobile, sessionAccount, onSignIn, onOpenSite, palette }: WayfinderAppProps) {
  const [mode, setMode] = useState<Mode>('map');
  const [account, setAccount] = useState(sessionAccount ?? '');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(WAY_PLACES[0].id);

  const selectedPlace = WAY_PLACES.find((p) => p.id === selectedId) ?? WAY_PLACES[0];

  const places = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (terms.length === 0) return WAY_PLACES;
    return WAY_PLACES.filter((p) => {
      const hay = `${p.name} ${p.detail}`.toLowerCase();
      return terms.some((t) => hay.includes(t));
    });
  }, [query]);

  if (mode === 'login') {
    return (
      <WayfinderLogin
        palette={palette}
        onOpenSite={onOpenSite}
        onSignIn={(email) => {
          setAccount(email);
          onSignIn(email);
          setMode('history');
        }}
      />
    );
  }

  if (mode === 'history') {
    return (
      <WayfinderHistory
        account={account}
        palette={palette}
        onBackToMap={() => setMode('map')}
        onSelectPlace={(placeId) => {
          setSelectedId(placeId);
          setMode('map');
        }}
      />
    );
  }

  return (
    <div className={`bs-wf${mobile ? ' bs-wf--mobile' : ''}`}>
      <header className="bs-wf-head">
        <span className="bs-wf-brand">
          <span className="bs-wf-logo">
            <LogotypeView id="maps" kind="brand" name="Legacy Maps" palette={palette} />
          </span>
        </span>
        <span className="bs-wf-search">
          <Search size={16} aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search places"
            aria-label="Search places"
          />
        </span>
        <button
          type="button"
          className="bs-wf-history-btn"
          onClick={() => setMode(account ? 'history' : 'login')}
        >
          <History size={15} aria-hidden />
          History
        </button>
      </header>

      <div className="bs-wf-body">
        <WayfinderMap
          places={WAY_PLACES}
          selectedId={selectedId}
          palette={palette}
          onSelectPlace={setSelectedId}
        />
        <nav className="bs-wf-places" aria-label="Places">
          {places.length === 0 ? (
            <p className="bs-wf-noplaces">No places match “{query}”.</p>
          ) : (
            places.map((place) => (
              <button
                key={place.id}
                type="button"
                className={`bs-wf-place${place.id === selectedId ? ' is-active' : ''}`}
                onClick={() => setSelectedId(place.id)}
                aria-current={place.id === selectedId ? 'true' : undefined}
              >
                <span className="bs-wf-thumb" aria-hidden>
                  <ProcImage kind="place" seed={place.id} alt="" />
                </span>
                <span className="bs-wf-place-text">
                  <strong>{place.name}</strong>
                  <span>{place.detail}</span>
                </span>
              </button>
            ))
          )}
        </nav>
        <figure className="bs-wf-detailphoto">
          <ProcImage kind="place" seed={selectedPlace.id} alt={`Photo of ${selectedPlace.name}`} />
          <figcaption>
            <strong>{selectedPlace.name}</strong> · {selectedPlace.detail}
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
