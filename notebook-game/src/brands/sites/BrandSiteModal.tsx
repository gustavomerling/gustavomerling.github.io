import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { MonopolyId } from '../languages';
import { Lock, Monitor, Smartphone, X } from 'lucide-react';
import { brandSiteSubjectById, buildGenericSite, monopolySiteSubjectById } from './genericSite';
import { buildMonopolySite } from './monopolySite';
import { entryForApp, entryForBrand, type MonopolyAppEntry } from './apps/monopolyApps';
import { GenericSiteView } from './GenericSiteView';
import { WebAppView } from './apps/WebAppView';
import type { SiteSubject } from './siteTypes';
import './generic-site.css';

interface BrandSiteModalProps {
  subject: SiteSubject | null;
  onClose: () => void;
  /** Switches the modal to another subject's site (monopoly product rows). */
  onNavigate?: (subject: SiteSubject) => void;
  /** Direct-to-app request from the /brands cards ("Open App"/"Game" buttons). */
  appRequest?: { appId: string; nonce: number; game?: boolean } | null;
}

/**
 * Modal shell that presents a brand/monopoly site like a browser window:
 * traffic dots, address bar with the fictional domain, close button.
 * Closes on overlay click and Escape; the page behind it does not scroll.
 */
export function BrandSiteModal({ subject, onClose, onNavigate, appRequest }: BrandSiteModalProps) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const [openAppId, setOpenAppId] = useState<string | null>(null);
  const [startInGame, setStartInGame] = useState(false);
  const [mobileFrame, setMobileFrame] = useState(false);
  /** Deep link from Search Party results: open this app straight on this post/topic. */
  const [postRequest, setPostRequest] = useState<{ appId: string; itemId: string; nonce: number } | null>(null);
  // One login per monopoly (SSO demo): signing in to any of a monopoly's
  // web apps unlocks the others for this page session. Search Party stays public.
  const [sessions, setSessions] = useState<Partial<Record<MonopolyId, string>>>({});
  const spec = useMemo(() => {
    if (!subject) return null;
    return subject.kind === 'monopoly' ? buildMonopolySite(subject) : buildGenericSite(subject);
  }, [subject]);

  const hasAppEntry = subject?.kind === 'brand' ? entryForBrand(subject.id) : undefined;
  const pendingAppRef = useRef<string | null>(null);

  const openApp = useCallback((appId: string) => {
    setOpenAppId(appId);
    setStartInGame(false);
    setMobileFrame(false);
    if (bodyRef.current) bodyRef.current.scrollTop = 0;
  }, []);

  const openBrand = useCallback(
    (brandId: string) => {
      const next = brandSiteSubjectById(brandId);
      if (next) onNavigate?.(next);
    },
    [onNavigate],
  );

  const signIn = useCallback(
    (email: string) => {
      if (!subject) return;
      setSessions((prev) => ({ ...prev, [subject.monopolyId]: email }));
    },
    [subject],
  );

  const signOut = useCallback(() => {
    if (!subject) return;
    setSessions((prev) => {
      const next = { ...prev };
      delete next[subject.monopolyId];
      return next;
    });
  }, [subject]);

  // Shared-nav transit lands straight in the target app; any other
  // navigation starts at the top, back on the institutional page.
  const openAppEntry = useCallback(
    (entry: MonopolyAppEntry) => {
      setStartInGame(false);
      pendingAppRef.current = entry.appId;
      const next = brandSiteSubjectById(entry.brandId);
      if (next) onNavigate?.(next);
    },
    [onNavigate],
  );

  /** Search Party result click: land straight in the target app (and post), not on its home page. */
  const openSeekTarget = useCallback(
    (appId: string, itemId?: string) => {
      if (itemId) setPostRequest({ appId, itemId, nonce: Date.now() });
      setStartInGame(false);
      const entry = entryForApp(appId);
      const next = entry ? brandSiteSubjectById(entry.brandId) : undefined;
      if (next && next.id !== subject?.id) {
        pendingAppRef.current = appId;
        onNavigate?.(next);
      } else {
        setOpenAppId(appId);
        if (bodyRef.current) bodyRef.current.scrollTop = 0;
      }
    },
    [onNavigate, subject],
  );

  const openMonopolySite = useCallback(() => {
    if (!subject) return;
    const next = monopolySiteSubjectById(subject.monopolyId);
    if (next) onNavigate?.(next);
  }, [subject, onNavigate]);

  useEffect(() => {
    if (pendingAppRef.current) {
      setOpenAppId(pendingAppRef.current);
      pendingAppRef.current = null;
    } else {
      setOpenAppId(null);
      setStartInGame(false);
      setMobileFrame(false);
    }
    if (bodyRef.current) bodyRef.current.scrollTop = 0;
  }, [subject]);

  // Declared after the subject effect so a same-commit "Open App"/"Game" wins.
  useEffect(() => {
    if (!appRequest) return;
    setOpenAppId(appRequest.appId);
    setStartInGame(!!appRequest.game);
  }, [appRequest]);

  // Rewrapping at the new frame width (orphan fixer listens to resize).
  useEffect(() => {
    window.dispatchEvent(new Event('resize'));
  }, [mobileFrame]);

  useEffect(() => {
    if (!subject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (openAppId) setOpenAppId(null);
      else onClose();
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [subject, onClose, openAppId]);

  if (!subject || !spec) return null;

  return (
    <div
      className="bs-modal-overlay"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`bs-modal${mobileFrame ? ' bs-modal--mobile' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={`${subject.name} website`}
      >
        <div className="bs-chrome">
          <span className="bs-dots" aria-hidden>
            <i />
            <i />
            <i />
          </span>
          <span className="bs-address">
            <Lock size={12} aria-hidden />
            {subject.domain}
          </span>
          <button
            type="button"
            className="bs-frame-toggle"
            onClick={() => setMobileFrame((v) => !v)}
            title={mobileFrame ? 'Desktop version' : 'Mobile version'}
            aria-label={mobileFrame ? 'Show desktop version' : 'Show mobile version'}
          >
            {mobileFrame ? <Monitor size={15} aria-hidden /> : <Smartphone size={15} aria-hidden />}
          </button>
          <button type="button" className="bs-modal-close" onClick={onClose} title="Close" aria-label="Close">
            <X size={16} aria-hidden />
          </button>
        </div>
        <div className="bs-modal-body" ref={bodyRef}>
          {openAppId ? (
            <WebAppView
              appId={openAppId}
              subject={subject}
              mobile={mobileFrame}
              sessionAccount={sessions[subject.monopolyId] ?? null}
              startInGame={startInGame}
              onSignIn={signIn}
              onSignOut={signOut}
              onOpenSite={() => setOpenAppId(null)}
              onOpenBrand={openBrand}
              onOpenSeekTarget={openSeekTarget}
              postRequest={postRequest}
              onOpenMonopolySite={openMonopolySite}
              onOpenAppEntry={openAppEntry}
            />
          ) : (
            <GenericSiteView
              key={`${subject.kind}:${subject.id}`}
              spec={spec}
              onNavigateSubject={onNavigate}
              onOpenApp={hasAppEntry ? openApp : undefined}
              onOpenAppEntry={openAppEntry}
            />
          )}
        </div>
      </div>
    </div>
  );
}
