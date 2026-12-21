import type { MonopolyId } from '../brands/languages';
import type { BrowserSessions } from '../browser/useBrowser';
import type { MobileAppId } from './data/apps';

/** Where a link to the web should land in the browser. */
export interface BrowserTarget {
  kind: 'brand' | 'monopoly';
  id: string;
  nonce: number;
}

/** What the phone gives its installed apps: shared logins and the way out to other apps and the web. */
export interface WebAppHost {
  sessions: BrowserSessions;
  setSession: (monopolyId: MonopolyId, email: string | null) => void;
  openApp: (id: MobileAppId, itemId?: string) => void;
  /** Opens a brand: its installed app when there is one, otherwise its site in the browser. */
  openBrand: (brandId: string) => void;
  openInBrowser: (kind: BrowserTarget['kind'], id: string) => void;
  /** Deep link (e.g. a Headlines article from a Search Party result), per app. */
  postRequests: Record<string, { appId: string; itemId: string; nonce: number }>;
  browserTarget: BrowserTarget | null;
}
