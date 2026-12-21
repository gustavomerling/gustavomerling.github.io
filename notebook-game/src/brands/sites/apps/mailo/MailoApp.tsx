import { useState } from 'react';
import { MailGame } from './MailGame';
import { MailoInbox } from './MailoInbox';
import { MailoLogin } from './MailoLogin';

interface MailoAppProps {
  mobile: boolean;
  /** Existing monopoly session skips the sign-in page. */
  sessionAccount: string | null;
  /** Landed here from the /brands card Game button: open the game after login. */
  startInGame?: boolean;
  onSignIn: (email: string) => void;
  onOpenSite: () => void;
  palette: string[];
}

/** LeMail web app: sign-in first (unless the monopoly session already exists), then the inbox. */
export function MailoApp({ mobile, sessionAccount, startInGame, onSignIn, onOpenSite, palette }: MailoAppProps) {
  const [signedIn, setSignedIn] = useState(sessionAccount !== null);
  const [account, setAccount] = useState<string | null>(sessionAccount);
  const [view, setView] = useState<'inbox' | 'game'>(startInGame ? 'game' : 'inbox');
  const signIn = (email: string) => {
    setSignedIn(true);
    setAccount(email);
    onSignIn(email);
  };
  if (!signedIn) {
    return <MailoLogin palette={palette} onSignIn={signIn} onOpenSite={onOpenSite} />;
  }
  return view === 'game' ? (
    <MailGame palette={palette} onExitGame={() => setView('inbox')} />
  ) : (
    <MailoInbox mobile={mobile} palette={palette} account={account} />
  );
}
