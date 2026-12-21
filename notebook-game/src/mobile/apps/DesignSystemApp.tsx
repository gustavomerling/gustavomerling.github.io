import { useState } from 'react';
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

const TABS: { id: DsTab; label: string }[] = [
  { id: 'overview', label: 'Info' },
  { id: 'colors', label: 'Color' },
  { id: 'type', label: 'Type' },
  { id: 'controls', label: 'UI' },
  { id: 'icons', label: 'Icons' },
];

// Legacy Mobile Design System reference app (shares Legacy tokens with Legacy OS desktop).
export function DesignSystemApp() {
  const [tab, setTab] = useState<DsTab>('overview');
  const [sw1, setSw1] = useState(true);
  const [sw2, setSw2] = useState(false);

  return (
    <div className="m-ds">
      <div className="m-ds-tabs" role="tablist">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={tab === t.id ? 'active' : ''}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="m-ds-stack">
          <div className="ds-card">
            <div className="m-ds-hero">
              <SystemIcon id="design" size={32} />
              <div>
                <strong>Legacy OS DS</strong>
                <small>Shared with Legacy OS desktop</small>
              </div>
            </div>
            <div className="m-ds-chips">
              <span className="ds-pill">Legacy Mobile 360×640</span>
              <span className="ds-pill neutral">Legacy OS 1366×768</span>
              <span className="ds-pill ok">rx=12 squircle</span>
            </div>
          </div>
          <div className="ds-card">
            <div className="m-section-label" style={{ marginBottom: 6 }}>Radii scale</div>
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
            <div className="m-section-label" style={{ marginBottom: 6 }}>Gestures</div>
            <ul className="m-ds-list">
              <li>Swipe up on Lock Screen to unlock</li>
              <li>Swipe left/right between Home pages</li>
              <li>Swipe down from top for panels</li>
              <li>Swipe right from left edge to go back</li>
              <li>Swipe up on Switcher cards to close</li>
            </ul>
          </div>
        </div>
      )}

      {tab === 'colors' && (
        <div className="ds-swatch-grid">
          {COLOR_TOKENS.map((c) => (
            <div key={c.token} className="ds-swatch">
              <div className="ds-swatch-chip" style={{ background: `var(${c.token})` }} />
              <div className="ds-swatch-meta">
                <strong>{c.name}</strong>
                <code>{c.light}</code>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'type' && (
        <div className="ds-card">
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
        <div className="m-ds-stack">
          <div className="ds-card">
            <div className="m-section-label" style={{ marginBottom: 6 }}>Buttons</div>
            <div className="m-ds-chips">
              <button type="button" className="ds-btn primary">Primary</button>
              <button type="button" className="ds-btn secondary">Secondary</button>
              <button type="button" className="ds-btn ghost">Ghost</button>
            </div>
          </div>
          <div className="ds-card">
            <div className="m-section-label" style={{ marginBottom: 6 }}>Input</div>
            <input className="ds-input" defaultValue="Search Chat..." aria-label="Sample input" />
          </div>
          <div className="ds-card">
            <div className="m-section-label" style={{ marginBottom: 6 }}>Switches & badges</div>
            <div className="m-ds-sw-row">
              <span>Notifications</span>
              <button type="button" className={`ds-switch ${sw1 ? 'on' : ''}`} onClick={() => setSw1((v) => !v)} aria-label="Toggle notifications" />
            </div>
            <div className="m-ds-sw-row">
              <span>Airplane mode</span>
              <button type="button" className={`ds-switch ${sw2 ? 'on' : ''}`} onClick={() => setSw2((v) => !v)} aria-label="Toggle airplane mode" />
            </div>
            <div className="m-ds-chips" style={{ marginTop: 8 }}>
              <span className="ds-pill">Info</span>
              <span className="ds-pill ok">Done</span>
              <span className="ds-pill warn">Wait</span>
              <span className="ds-pill bad">Alert</span>
            </div>
          </div>
        </div>
      )}

      {tab === 'icons' && (
        <div className="m-ds-stack">
          <div className="m-section-label">System squircles</div>
          <div className="ds-icon-grid">
            {SYSTEM_ICON_IDS.map((id) => (
              <div key={id} className="ds-icon-cell">
                <SystemIcon id={id} size={34} />
                <span>{id}</span>
              </div>
            ))}
          </div>
          <div className="m-section-label">Brand squircles</div>
          <div className="ds-icon-grid">
            {BRAND_ICON_SAMPLE.map((b) => (
              <div key={b.brandId} className="ds-icon-cell">
                <BrandLogo brandId={b.brandId} size={34} palette={getBrandPalette(b.brandId)} />
                <span>{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
