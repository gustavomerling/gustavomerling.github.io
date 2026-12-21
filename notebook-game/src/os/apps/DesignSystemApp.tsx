import { useState } from 'react';
import { Layers, Palette, Shapes, SlidersHorizontal, Sun, Moon, Type } from 'lucide-react';
import { BrandLogo } from '../../brands/BrandLogo';
import { getBrandPalette } from '../../brands/brandLookup';
import { SystemIcon } from '../../designSystem/SystemIcon';
import {
  BRAND_ICON_SAMPLE,
  COLOR_TOKENS,
  RADIUS_TOKENS,
  SYSTEM_ICON_IDS,
  TYPE_TOKENS,
  type DsTab,
} from '../../designSystem/tokens';

const NAV: { id: DsTab; label: string; icon: typeof Layers }[] = [
  { id: 'overview', label: 'Overview', icon: Layers },
  { id: 'colors', label: 'Colors', icon: Palette },
  { id: 'type', label: 'Type', icon: Type },
  { id: 'controls', label: 'Controls', icon: SlidersHorizontal },
  { id: 'icons', label: 'Icons', icon: Shapes },
];

// Legacy OS Design System reference app (shared Legacy tokens with Legacy Mobile mobile).
export function DesignSystemApp() {
  const [tab, setTab] = useState<DsTab>('overview');
  const [darkPreview, setDarkPreview] = useState(false);
  const [switchA, setSwitchA] = useState(true);
  const [switchB, setSwitchB] = useState(false);

  return (
    <div className={`app-ds ${darkPreview ? 'ob-dark' : ''}`}>
      <aside className="app-ds-nav">
        <div className="app-ds-brand">
          <SystemIcon id="design" size={20} />
          <div>
            <strong>Legacy DS</strong>
            <small>v1.0 · Unified</small>
          </div>
        </div>
        <div className="app-ds-nav-list">
          {NAV.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                className={tab === item.id ? 'active' : ''}
                onClick={() => setTab(item.id)}
              >
                <Icon size={12} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
        <button type="button" className="app-ds-theme-btn" onClick={() => setDarkPreview((v) => !v)}>
          {darkPreview ? <Sun size={12} /> : <Moon size={12} />}
          <span>{darkPreview ? 'Light preview' : 'Dark preview'}</span>
        </button>
      </aside>

      <div className="app-ds-main">
        {tab === 'overview' && (
          <div className="app-ds-stack">
            <div className="ds-card app-ds-hero">
              <div>
                <strong>Legacy OS Design System</strong>
                <p>Shared tokens, squircle icon grid (64×64, rx=12), and chrome language for Legacy OS (desktop) and Legacy Mobile (mobile).</p>
              </div>
              <div className="app-ds-badges">
                <span className="ds-pill">Legacy OS 1366×768</span>
                <span className="ds-pill neutral">Legacy Mobile 360×640</span>
              </div>
            </div>
            <div className="app-ds-two-col">
              <div className="ds-card">
                <h4 className="app-ds-h">Radii scale</h4>
                <div className="ds-radius-grid">
                  {RADIUS_TOKENS.map((r) => (
                    <div key={r.name} className="ds-radius-item">
                      <span className="ds-radius-box" style={{ borderRadius: r.value }} />
                      <code>{r.name}</code>
                    </div>
                  ))}
                </div>
              </div>
              <div className="ds-card">
                <h4 className="app-ds-h">Status badges</h4>
                <div className="app-ds-row-wrap">
                  <span className="ds-pill">Active</span>
                  <span className="ds-pill neutral">Idle</span>
                  <span className="ds-pill ok">Synced</span>
                  <span className="ds-pill warn">Pending</span>
                  <span className="ds-pill bad">Error</span>
                </div>
              </div>
            </div>
            <div className="ds-card">
              <h4 className="app-ds-h">Icon parity</h4>
              <div className="app-ds-row-wrap">
                {SYSTEM_ICON_IDS.map((id) => (
                  <SystemIcon key={id} id={id} size={28} />
                ))}
                {BRAND_ICON_SAMPLE.slice(0, 5).map((b) => (
                  <BrandLogo key={b.brandId} brandId={b.brandId} size={28} palette={getBrandPalette(b.brandId)} />
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'colors' && (
          <div className="app-ds-stack">
            <h4 className="app-ds-h">Color tokens ({darkPreview ? 'dark' : 'light'} theme)</h4>
            <div className="ds-swatch-grid">
              {COLOR_TOKENS.map((c) => {
                const hex = darkPreview ? c.dark : c.light;
                return (
                  <div key={c.token} className="ds-swatch">
                    <div className="ds-swatch-chip" style={{ background: hex }} />
                    <div className="ds-swatch-meta">
                      <strong>{c.name}</strong>
                      <code>{hex}</code>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {tab === 'type' && (
          <div className="ds-card">
            <h4 className="app-ds-h">Typography scale</h4>
            {TYPE_TOKENS.map((t) => (
              <div key={t.label} className="ds-type-row">
                <span
                  style={{
                    fontSize: t.size,
                    fontWeight: t.weight,
                    fontFamily: t.mono ? 'var(--ob-font-mono)' : 'var(--ob-font-sans)',
                  }}
                >
                  {t.sample}
                </span>
                <code>{t.spec}</code>
              </div>
            ))}
          </div>
        )}

        {tab === 'controls' && (
          <div className="app-ds-stack">
            <div className="ds-card">
              <h4 className="app-ds-h">Buttons</h4>
              <div className="app-ds-row-wrap">
                <button type="button" className="ds-btn primary">Primary</button>
                <button type="button" className="ds-btn secondary">Secondary</button>
                <button type="button" className="ds-btn ghost">Ghost</button>
                <button type="button" className="ds-btn primary" disabled>Disabled</button>
              </div>
            </div>
            <div className="app-ds-two-col">
              <div className="ds-card">
                <h4 className="app-ds-h">Input field</h4>
                <input className="ds-input" defaultValue="legacymaps.lgcy" aria-label="Sample input" />
              </div>
              <div className="ds-card">
                <h4 className="app-ds-h">Switches</h4>
                <div className="app-ds-switch-row">
                  <span>Wi-Fi</span>
                  <button type="button" className={`ds-switch ${switchA ? 'on' : ''}`} onClick={() => setSwitchA((v) => !v)} aria-label="Toggle Wi-Fi" />
                </div>
                <div className="app-ds-switch-row">
                  <span>Focus mode</span>
                  <button type="button" className={`ds-switch ${switchB ? 'on' : ''}`} onClick={() => setSwitchB((v) => !v)} aria-label="Toggle Focus" />
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'icons' && (
          <div className="app-ds-stack">
            <h4 className="app-ds-h">System squircles (unified plate)</h4>
            <div className="ds-icon-grid">
              {SYSTEM_ICON_IDS.map((id) => (
                <div key={id} className="ds-icon-cell">
                  <SystemIcon id={id} size={30} />
                  <span>{id}</span>
                </div>
              ))}
            </div>
            <h4 className="app-ds-h">Brand squircles (from /brands)</h4>
            <div className="ds-icon-grid">
              {BRAND_ICON_SAMPLE.map((b) => (
                <div key={b.brandId} className="ds-icon-cell">
                  <BrandLogo brandId={b.brandId} size={30} palette={getBrandPalette(b.brandId)} />
                  <span>{b.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
