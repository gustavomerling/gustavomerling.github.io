import { useMemo, useState } from 'react';
import { BROWSER_HISTORY_SEED, SITE_BY_ID, searchSites, siteByAddress, type Site } from '../os/data/sites';
import { brandSiteSubjectById, buildGenericSite, monopolySiteSubjectById } from '../brands/sites/genericSite';
import { buildMonopolySite } from '../brands/sites/monopolySite';
import { entryForApp, entryForBrand, type MonopolyAppEntry } from '../brands/sites/apps/monopolyApps';
import { useDevice, useDeviceItems } from '../device/DeviceContext';
import { ownerSessions } from '../device/sessions';
import type { SiteSubject } from '../brands/sites/siteTypes';
import type { MonopolyId } from '../brands/languages';

export type BrowserMode = 'home' | 'site' | 'search' | 'favorites' | 'history';

export interface NavEntry {
  mode: BrowserMode;
  siteId: string | null;
  query: string;
}

export interface HistoryItem {
  time: string;
  title: string;
  siteId: string;
  /** Entry that is a clue of the story (item id): only the History page shows it. */
  clue?: string;
}

const HOME_ENTRY: NavEntry = { mode: 'home', siteId: null, query: '' };

function subjectForSite(site: Site): SiteSubject | null {
  return site.monopolyId ? monopolySiteSubjectById(site.monopolyId) : brandSiteSubjectById(site.brandId);
}

export type BrowserSessions = Partial<Record<MonopolyId, string>>;

export interface BrowserOptions {
  /** Monopoly sessions owned by the host (the phone shares them with its native apps). */
  sessions?: BrowserSessions;
  onSession?: (monopolyId: MonopolyId, email: string | null) => void;
}

/** Navigation state shared by the desktop and mobile Legacy Browser. */
export function useBrowser(opts: BrowserOptions = {}) {
  const [stack, setStack] = useState<NavEntry[]>([HOME_ENTRY]);
  const [index, setIndex] = useState(0);
  const [address, setAddress] = useState('');
  const [queryInput, setQueryInput] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>(useDeviceItems('history', BROWSER_HISTORY_SEED));
  const [activeSubject, setActiveSubject] = useState<SiteSubject | null>(null);
  const [openAppId, setOpenAppId] = useState<string | null>(null);
  const [startInGame] = useState(false);
  const [postRequest, setPostRequest] = useState<{ appId: string; itemId: string; nonce: number } | null>(null);
  const owner = useDevice();
  const [ownSessions, setOwnSessions] = useState<BrowserSessions>(() => ownerSessions(owner));
  const sessions = opts.sessions ?? ownSessions;
  const setSession = (monopolyId: MonopolyId, email: string | null) => {
    if (opts.onSession) return opts.onSession(monopolyId, email);
    setOwnSessions((p) => {
      const n = { ...p };
      if (email) n[monopolyId] = email;
      else delete n[monopolyId];
      return n;
    });
  };

  const current = stack[index] ?? HOME_ENTRY;

  const spec = useMemo(() => {
    if (!activeSubject) return null;
    return activeSubject.kind === 'monopoly' ? buildMonopolySite(activeSubject) : buildGenericSite(activeSubject);
  }, [activeSubject]);

  const hasAppEntry = activeSubject?.kind === 'brand' ? entryForBrand(activeSubject.id) : undefined;
  const searchResults = current.query ? searchSites(current.query) : [];

  const syncInputs = (entry: NavEntry) => {
    if (entry.mode === 'site' && entry.siteId) setAddress(SITE_BY_ID[entry.siteId]?.domain ?? '');
    else if (entry.mode === 'search') {
      setAddress(entry.query);
      setQueryInput(entry.query);
    } else if (entry.mode === 'favorites') setAddress('legacy://favorites');
    else if (entry.mode === 'history') setAddress('legacy://history');
    else {
      setAddress('');
      setQueryInput('');
    }
  };

  const showEntry = (entry: NavEntry) => {
    syncInputs(entry);
    setOpenAppId(null);
    if (entry.mode === 'site' && entry.siteId) {
      const s = SITE_BY_ID[entry.siteId];
      const subject = s ? subjectForSite(s) : null;
      setActiveSubject(subject);
      // Shortcuts land straight in the app; the institutional page is one click away ("Open site").
      if (subject?.kind === 'brand') setOpenAppId(entryForBrand(subject.id)?.appId ?? null);
    } else setActiveSubject(null);
  };

  const pushEntry = (entry: NavEntry) => {
    const next = [...stack.slice(0, index + 1), entry];
    setStack(next);
    setIndex(next.length - 1);
    showEntry(entry);
  };

  const goHome = () => pushEntry(HOME_ENTRY);
  const goFavorites = () => pushEntry({ mode: 'favorites', siteId: null, query: '' });
  const goHistory = () => pushEntry({ mode: 'history', siteId: null, query: '' });

  const goBack = () => {
    if (openAppId) return setOpenAppId(null);
    if (index > 0) {
      setIndex(index - 1);
      showEntry(stack[index - 1]);
    } else if (current.mode !== 'home') goHome();
  };

  const goForward = () => {
    if (index >= stack.length - 1) return;
    setIndex(index + 1);
    showEntry(stack[index + 1]);
  };

  const visit = (id: string) => {
    const site = SITE_BY_ID[id];
    if (!site) return;
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    setHistory((h) => [{ time, title: site.name, siteId: id }, ...h.slice(0, 24)]);
    pushEntry({ mode: 'site', siteId: id, query: '' });
  };

  const doSearch = (value: string) => {
    const v = value.trim();
    if (!v) return;
    const exact = siteByAddress(v);
    if (exact) return visit(exact.id);
    pushEntry({ mode: 'search', siteId: null, query: v });
  };

  const submitAddress = (value: string) => {
    const v = value.trim();
    if (!v) return goHome();
    if (v === 'legacy://favorites') return goFavorites();
    if (v === 'legacy://history') return goHistory();
    doSearch(v);
  };

  const showSubject = (subject: SiteSubject, appId: string | null) => {
    setActiveSubject(subject);
    setOpenAppId(appId);
    setAddress(subject.domain);
  };

  const openApp = (appId: string) => setOpenAppId(appId);
  const openBrand = (brandId: string) => {
    const next = brandSiteSubjectById(brandId);
    if (next) showSubject(next, null);
  };
  const navigateSubject = (subject: SiteSubject) => showSubject(subject, null);
  const openAppEntry = (entry: MonopolyAppEntry) => {
    const next = brandSiteSubjectById(entry.brandId);
    if (next) showSubject(next, entry.appId);
  };
  const openSeekTarget = (appId: string, itemId?: string) => {
    if (itemId) setPostRequest({ appId, itemId, nonce: Date.now() });
    const entry = entryForApp(appId);
    const next = entry ? brandSiteSubjectById(entry.brandId) : undefined;
    if (next) showSubject(next, appId);
    else setOpenAppId(appId);
  };
  const openMonopolySite = () => {
    if (!activeSubject) return;
    const next = monopolySiteSubjectById(activeSubject.monopolyId);
    if (next) showSubject(next, null);
  };

  const signIn = (email: string) => {
    if (activeSubject) setSession(activeSubject.monopolyId, email);
  };
  const signOut = () => {
    if (activeSubject) setSession(activeSubject.monopolyId, null);
  };

  /** Opens a site on its institutional page (not its app): used when another app links out to the web. */
  const visitSite = (id: string) => {
    visit(id);
    setOpenAppId(null);
  };

  return {
    stack, index, current, address, setAddress, queryInput, setQueryInput, history,
    activeSubject, spec, hasAppEntry, openAppId, setOpenAppId, startInGame, postRequest, sessions, searchResults,
    syncInputs, goHome, goFavorites, goHistory, goBack, goForward, visit, visitSite, doSearch, submitAddress,
    openApp, openBrand, navigateSubject, openAppEntry, openSeekTarget, openMonopolySite, signIn, signOut,
  };
}

export type BrowserApi = ReturnType<typeof useBrowser>;
