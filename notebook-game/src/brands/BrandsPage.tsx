import { useEffect, useMemo, useState } from 'react';
import { SELECTED_BRANDS, type SelectedMonopoly } from './brandsSelection';
import './brands.css';

export function BrandsPage() {
  useEffect(() => {
    const root = document.getElementById('root');
    const prevHtml = document.documentElement.style.overflow;
    const prevBody = document.body.style.overflow;
    const prevRoot = root ? root.style.overflow : '';
    document.documentElement.style.overflow = 'auto';
    document.body.style.overflow = 'auto';
    if (root) root.style.overflow = 'auto';
    return () => {
      document.documentElement.style.overflow = prevHtml;
      document.body.style.overflow = prevBody;
      if (root) root.style.overflow = prevRoot;
    };
  }, []);

  const [copied, setCopied] = useState(false);
  const [showJson, setShowJson] = useState(false);

  const json = useMemo(() => JSON.stringify(SELECTED_BRANDS, null, 2), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(json);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="brands-page">
      <header className="brands-header">
        <div className="brands-header-row">
          <div>
            <h1>Brand replacement planner</h1>
            <p>Final selection: 5 monopolies, one chosen name each, one chosen identity per brand.</p>
          </div>
          <div className="brands-header-actions">
            <button type="button" onClick={copy}>{copied ? 'Copied!' : 'Copy JSON'}</button>
            <button type="button" className="brands-secondary" onClick={() => setShowJson((v) => !v)}>
              {showJson ? 'Hide JSON' : 'Show JSON'}
            </button>
          </div>
        </div>
      </header>

      <div className="brands-columns">
        {SELECTED_BRANDS.map((m: SelectedMonopoly) => (
          <section key={m.monopolyId} className="brands-column">
            <h2 className="brands-column-title">{m.monopolyName}</h2>
            <p className="brands-column-rationale">{m.monopolyRationale}</p>
            <p className="brands-column-id">{m.monopolyId}</p>
            <ul className="brands-brand-list">
              {m.brands.map((b) => (
                <li key={b.brandId} className="brands-brand-item">
                  <div className="brands-brand-head">
                    <span className="brands-swatch" style={{ background: b.chosen.color }} />
                    <strong className="brands-brand-name">{b.chosen.name}</strong>
                  </div>
                  <span className="brands-brand-real">{b.realName}</span>
                  <span className="brands-brand-line">Logo: {b.chosen.logo}</span>
                  <span className="brands-brand-line">Type: {b.chosen.typography}</span>
                  <span className="brands-brand-rationale">{b.chosen.rationale}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {showJson && <pre className="brands-json">{json}</pre>}
    </div>
  );
}
