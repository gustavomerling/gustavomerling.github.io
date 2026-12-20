import { useEffect, useMemo, useState } from 'react';
import { SELECTED_BRANDS } from './brandsSelection';
import { BrandLogo } from './BrandLogo';
import { BrandLockup } from './BrandLockup';
import { MonopolyLogo } from './MonopolyLogo';
import { LogotypeView } from './logotypes/LogotypeView';
import { LANGUAGES, TILE_FILL, type MonopolyId } from './languages';
import { BRAND_PALETTES, PALETTE_ROLES, houseFor, paletteFor, readable } from './palettes';
import { wordmarkFor } from './wordmarks';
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

  const json = useMemo(
    () =>
      JSON.stringify(
        SELECTED_BRANDS.map((m) => ({
          ...m,
          language: LANGUAGES[m.monopolyId as MonopolyId].label,
          houseFont: LANGUAGES[m.monopolyId as MonopolyId].wordmark.font,
          housePalette: houseFor(m.monopolyId).colors,
          houseMood: houseFor(m.monopolyId).mood,
          brands: m.brands.map((b) => ({
            ...b,
            palette: paletteFor(b.brandId),
            wordmark: wordmarkFor(b.brandId),
          })),
        })),
        null,
        2,
      ),
    [],
  );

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
            <h1>Brand identity system</h1>
            <p>5 monopolies. Each one has a house palette and a shared graphic language. Every brand has an icon and a logo.</p>
          </div>
          <div className="brands-header-actions">
            <button type="button" onClick={copy}>{copied ? 'Copied!' : 'Copy JSON'}</button>
            <button type="button" className="brands-secondary" onClick={() => setShowJson((v) => !v)}>
              {showJson ? 'Hide JSON' : 'Show JSON'}
            </button>
          </div>
        </div>
      </header>

      <section className="brands-legend">
        <p>
          The icon is the app tile. The logo is the name, in that product&apos;s own type, with the symbol beside it and no tile.
          Brands in one monopoly share a tile shape, a stroke and a signature. Palettes use one ladder (tint, light, core, deep,
          accent) and never use black or white. The monopoly itself now has a palette too.
        </p>
        <ul className="brands-legend-list">
          {SELECTED_BRANDS.map((m) => {
            const lang = LANGUAGES[m.monopolyId as MonopolyId];
            const house = houseFor(m.monopolyId);
            return (
              <li key={m.monopolyId}>
                <span className="brands-legend-dot" style={{ background: house.colors[2] }} />
                <strong>{lang.label}</strong>
              </li>
            );
          })}
        </ul>
      </section>

      {SELECTED_BRANDS.map((m) => {
        const languageId = m.monopolyId as MonopolyId;
        const lang = LANGUAGES[languageId];
        const house = houseFor(languageId);
        return (
          <section
            key={m.monopolyId}
            className={`brands-monopoly brands-monopoly--${languageId}`}
            style={{ ['--house' as string]: house.colors[2] }}
          >
            <header className="brands-monopoly-head">
              <div className="brands-monopoly-stage">
                <div className="brand-icon">
                  <MonopolyLogo monopolyId={languageId} />
                  <span className="brand-caption">Icon</span>
                </div>
                <div className="brand-logo brands-monopoly-logowrap">
                  <LogotypeView id={languageId} kind="monopoly" name={m.monopolyName} palette={house.colors} />
                  <span className="brand-caption">Logo</span>
                </div>
              </div>
              <div className="brands-monopoly-text">
                <p className="brands-monopoly-rationale">{m.monopolyRationale}</p>
                <p className="brands-monopoly-rule">
                  <span className="brands-tag">{lang.label}</span>
                  {lang.rule}
                </p>
                <p className="brands-monopoly-rule">
                  <span className="brands-tag">House font</span>
                  {lang.wordmark.font.split(',')[0].replace(/'/g, '')}
                </p>
                <div className="brands-house">
                  <span className="brands-tag">Palette</span>
                  <div className="brands-house-palette">
                    {house.colors.map((hex, i) => (
                      <div key={hex + i} className="brands-house-swatch" title={`${PALETTE_ROLES[i]} ${hex}`}>
                        <span style={{ background: hex }} />
                        <em>{PALETTE_ROLES[i]}</em>
                        <code>{hex.replace('#', '')}</code>
                      </div>
                    ))}
                  </div>
                  <p className="brands-house-mood">{house.mood}</p>
                </div>
              </div>
              <div className="brands-monopoly-count">{m.brands.length} brands</div>
            </header>

            <ul className="brands-grid">
              {m.brands.map((b) => {
                const palette = BRAND_PALETTES[b.brandId] ?? [];
                const mark = wordmarkFor(b.brandId);
                const tile = TILE_FILL[lang.shape];
                const iconColor =
                  lang.shape === 'disc'
                    ? b.chosen.color
                    : readable(tile, b.chosen.color, palette);
                return (
                  <li key={b.brandId} className="brand-card">
                    <div className="brand-stage">
                      <div className="brand-icon">
                        <BrandLogo brandId={b.brandId} color={iconColor} language={languageId} size={68} palette={palette} />
                        <span className="brand-caption">Icon</span>
                      </div>
                      <div className="brand-logo">
                        <BrandLockup brandId={b.brandId} name={b.chosen.name} language={languageId} palette={palette} />
                        <span className="brand-caption">Logo</span>
                      </div>
                    </div>
                    <span className="brand-card-real">{b.realName}</span>

                    <div className="brand-palette">
                      {palette.map((hex, i) => (
                        <div key={hex + i} className="brand-swatch" title={`${PALETTE_ROLES[i] ?? ''} ${hex}`}>
                          <span style={{ background: hex }} />
                          <code>{hex.replace('#', '')}</code>
                        </div>
                      ))}
                    </div>

                    <p className="brand-card-type">
                      <span className="brand-card-font">{mark.family}</span> {mark.weight} · {b.chosen.typography}</p>
                    <p className="brand-card-line">{b.chosen.logo}</p>
                    <p className="brand-card-rationale">{b.chosen.rationale}</p>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}

      {showJson && <pre className="brands-json">{json}</pre>}
    </div>
  );
}
