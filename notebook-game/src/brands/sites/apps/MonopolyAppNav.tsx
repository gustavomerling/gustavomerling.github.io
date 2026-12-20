import { useEffect, useState } from 'react';
import { LayoutGrid, LogOut } from 'lucide-react';
import { MonopolyLogo } from '../../MonopolyLogo';
import { BrandLogo } from '../../BrandLogo';
import { houseFor, paletteFor } from '../../palettes';
import { monopolySiteSubjectById } from '../genericSite';
import { siteStyleVars } from '../siteVars';
import { appsForMonopoly, type MonopolyAppEntry } from './monopolyApps';
import type { SiteSubject } from '../siteTypes';

interface MonopolyAppNavProps {
  subject: SiteSubject;
  /** Logged-in account for this monopoly (SSO session), if any. */
  sessionAccount?: string | null;
  /** Goes to the monopoly's institutional site. */
  onOpenMonopolySite: () => void;
  /** Switches the modal straight into another web app. */
  onOpenAppEntry: (entry: MonopolyAppEntry) => void;
  /** Ends the monopoly session (apps re-lock behind login). */
  onSignOut: () => void;
}

/**
 * Shared navigation strip for a monopoly's WEB apps: house icon back to
 * the institutional site, an "Apps" drawer transit, and the signed-in
 * account with a sign-out dropdown pinned on the right. All text here is
 * set in the house fonts so nothing shifts when apps change underneath.
 */
export function MonopolyAppNav({
  subject,
  sessionAccount,
  onOpenMonopolySite,
  onOpenAppEntry,
  onSignOut,
}: MonopolyAppNavProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const apps = appsForMonopoly(subject.monopolyId).filter((entry) => entry.kind === 'web');

  const houseCore = houseFor(subject.monopolyId).colors[2];
  // The nav is styled by the MONOPOLY's identity, not the current app's:
  // its own --bs-* vars override the app's for this subtree.
  const monopolySubject = monopolySiteSubjectById(subject.monopolyId) ?? subject;

  // Escape closes menu/drawer before it can bubble to the modal handler.
  useEffect(() => {
    if (!drawerOpen && !menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      setMenuOpen(false);
      setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [drawerOpen, menuOpen]);

  if (apps.length === 0) return null;

  const accountName = sessionAccount
    ? sessionAccount.split('@')[0].replace(/[._-]+/g, ' ').trim() || sessionAccount
    : null;

  return (
    <div className="bs-monopoly-nav" style={siteStyleVars(monopolySubject)}>
      <div className="bs-monopoly-nav-row">
        <button
          type="button"
          className="bs-monopoly-nav-house"
          onClick={onOpenMonopolySite}
          aria-label={`Visit the ${subject.monopolyName} website`}
          title={subject.monopolyName}
        >
          <MonopolyLogo monopolyId={subject.monopolyId} size={26} />
        </button>
        <span className="bs-monopoly-nav-sep" aria-hidden />
        <button
          type="button"
          className="bs-monopoly-nav-appsbtn"
          onClick={() => {
            setDrawerOpen((v) => !v);
            setMenuOpen(false);
          }}
          aria-expanded={drawerOpen}
          aria-label="Toggle apps drawer"
        >
          <LayoutGrid size={15} aria-hidden />
          Apps
        </button>
        {accountName && (
          <span className="bs-monopoly-accountwrap">
            <button
              type="button"
              className="bs-monopoly-accountbtn"
              onClick={() => {
                setMenuOpen((v) => !v);
                setDrawerOpen(false);
              }}
              aria-expanded={menuOpen}
              aria-label={`Account ${sessionAccount}`}
              title={sessionAccount ?? undefined}
            >
              <span className="bs-monopoly-avatar" style={{ background: houseCore }} aria-hidden>
                {accountName[0].toUpperCase()}
              </span>
              <span className="bs-monopoly-account-name">{accountName}</span>
            </button>
            {menuOpen && (
              <>
                <div
                  className="bs-monopoly-menu-backdrop"
                  role="presentation"
                  onClick={() => setMenuOpen(false)}
                />
                <div className="bs-monopoly-menu" role="menu">
                  <p className="bs-monopoly-menu-email">{sessionAccount}</p>
                  <button
                    type="button"
                    className="bs-monopoly-signout"
                    onClick={() => {
                      setMenuOpen(false);
                      onSignOut();
                    }}
                  >
                    <LogOut size={14} aria-hidden /> Sign out
                  </button>
                </div>
              </>
            )}
          </span>
        )}
      </div>
      {drawerOpen && (
        <>
          <div
            className="bs-monopoly-drawer-backdrop"
            role="presentation"
            onClick={() => setDrawerOpen(false)}
          />
          <nav className="bs-monopoly-drawer" aria-label={`${subject.monopolyName} web apps`}>
            {apps.map((entry) => (
              <button
                key={entry.appId}
                type="button"
                className={`bs-monopoly-drawer-app${entry.brandId === subject.id ? ' is-active' : ''}`}
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenAppEntry(entry);
                }}
                aria-label={`Open ${entry.label}`}
                aria-current={entry.brandId === subject.id ? 'page' : undefined}
              >
                <BrandLogo brandId={entry.brandId} size={34} palette={paletteFor(entry.brandId)} />
                <span>{entry.label}</span>
              </button>
            ))}
          </nav>
        </>
      )}
    </div>
  );
}
