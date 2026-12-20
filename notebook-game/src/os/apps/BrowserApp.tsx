import { useEffect, useState } from 'react';
import { useGame } from '../../game/store';
import {
  SITE_BY_ID,
  BROWSER_FAVORITES,
  BROWSER_HISTORY_SEED,
  searchSites,
  siteByAddress,
} from '../data/sites';

type Mode = 'home' | 'site' | 'search' | 'favorites' | 'history';

/** Navegador fictício no sistema operacional. */
export function BrowserApp() {
  const profile = useGame((s) => s.osProfile);
  const [mode, setMode] = useState<Mode>('home');
  const [address, setAddress] = useState('');
  const [query, setQuery] = useState('');
  const [siteId, setSiteId] = useState<string | null>(null);
  const [history, setHistory] = useState<{ time: string; title: string; siteId: string }[]>([]);

  useEffect(() => {
    setHistory([...BROWSER_HISTORY_SEED]);
  }, []);

  const visit = (id: string) => {
    const site = SITE_BY_ID[id];
    if (!site) return;
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setHistory((h) => [{ time, title: site.name, siteId: id }, ...h.slice(0, 24)]);
    setSiteId(id);
    setMode('site');
    setAddress(site.domain);
  };

  const goHome = () => {
    setMode('home');
    setSiteId(null);
    setAddress('');
    setQuery('');
  };

  const submitAddress = (value: string) => {
    const v = value.trim();
    if (!v) return goHome();
    const found = siteByAddress(v);
    if (found) {
      visit(found.id);
      return;
    }
    setQuery(v);
    setMode('search');
  };

  const doSearch = (value: string) => {
    const v = value.trim();
    if (!v) return;
    setQuery(v);
    setMode('search');
  };

  const site = siteId ? SITE_BY_ID[siteId] : null;
  const searchResults = query ? searchSites(query) : [];

  return (
    <div className="app-browser">
      <div className="app-browser-toolbar">
        <button type="button" className="icon-btn" onClick={() => setMode('home')} title="Início">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12l9-9 9 9" /><path d="M5 10v10h14V10" /></svg>
        </button>
        <form
          className="app-browser-address"
          onSubmit={(e) => {
            e.preventDefault();
            submitAddress(address);
          }}
        >
          <input
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Endereço ou busca"
            aria-label="Endereço"
          />
        </form>
        <button type="button" className="text-btn" onClick={() => submitAddress(address)}>
          Ir
        </button>
      </div>

      <div className="app-browser-bookmarks">
        {BROWSER_FAVORITES.map((id) => {
          const s = SITE_BY_ID[id];
          if (!s) return null;
          return (
            <button key={id} type="button" onClick={() => visit(id)}>
              <span style={{ color: s.accent, fontWeight: 700 }}>{s.letter}</span>
              <span>{s.name}</span>
            </button>
          );
        })}
      </div>

      <div className="app-browser-body">
        {mode === 'home' && (
          <div className="browser-home">
            <h3>Caixa Busca</h3>
            <p className="browser-sub">Pesquise ou escolha um site abaixo.</p>
            <form
              className="browser-search-form"
              onSubmit={(e) => {
                e.preventDefault();
                doSearch(query);
              }}
            >
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="O que você procura?"
                aria-label="Busca"
              />
              <button type="submit" className="text-btn">
                Buscar
              </button>
            </form>
            <div className="browser-tiles">
              {BROWSER_FAVORITES.map((id) => {
                const s = SITE_BY_ID[id];
                if (!s) return null;
                return (
                  <button key={id} type="button" onClick={() => visit(id)}>
                    <span className="tile-letter" style={{ color: s.accent }}>
                      {s.letter}
                    </span>
                    <span className="tile-name">{s.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {mode === 'search' && (
          <div className="browser-search-results">
            <p className="browser-sub">
              Resultados para <strong>{query}</strong> ({searchResults.length})
            </p>
            {searchResults.length === 0 && <p className="app-empty">Nenhum site encontrado.</p>}
            {searchResults.map((s) => (
              <div key={s.id} className="browser-result" onClick={() => visit(s.id)}>
                <span className="result-letter" style={{ color: s.accent }}>
                  {s.letter}
                </span>
                <div>
                  <strong>{s.name}</strong>
                  <small>{s.domain}</small>
                  <p>{s.summary}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {mode === 'site' && site && (
          <div className="browser-site">
            <div className="browser-site-head">
              <span className="site-letter" style={{ color: site.accent }}>
                {site.letter}
              </span>
              <div>
                <strong>{site.name}</strong>
                <small>{site.domain}</small>
              </div>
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
                      <button key={j} type="button" onClick={() => visit(l.to)}>
                        {l.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {mode === 'favorites' && (
          <div className="browser-favorites">
            {BROWSER_FAVORITES.map((id) => {
              const s = SITE_BY_ID[id];
              if (!s) return null;
              return (
                <div key={id} className="browser-result" onClick={() => visit(id)}>
                  <span className="result-letter" style={{ color: s.accent }}>
                    {s.letter}
                  </span>
                  <div>
                    <strong>{s.name}</strong>
                    <small>{s.domain}</small>
                    <p>{s.summary}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {mode === 'history' && (
          <div className="browser-history">
            {history.length === 0 && <p className="app-empty">Sem histórico.</p>}
            {history.map((h, i) => {
              const s = SITE_BY_ID[h.siteId];
              return (
                <div key={i} className="history-row" onClick={() => visit(h.siteId)}>
                  <span className="history-time">{h.time}</span>
                  <span>{h.title}</span>
                  <small>{s?.domain ?? h.siteId}</small>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="app-statusbar">
        <button type="button" className="text-btn" onClick={goHome}>
          Início
        </button>
        <button type="button" className="text-btn" onClick={() => setMode('favorites')}>
          Favoritos
        </button>
        <button type="button" className="text-btn" onClick={() => setMode('history')}>
          Histórico
        </button>
        <span style={{ marginLeft: 'auto', color: '#7b8a9b' }}>
          {profile === 'work' ? 'Trabalho' : 'Marina'}
        </span>
      </div>
    </div>
  );
}
