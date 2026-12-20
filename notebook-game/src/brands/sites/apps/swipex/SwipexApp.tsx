import { useState } from 'react';
import { accountDisplayName } from '../shared/account';
import { MonopolyLogin } from '../MonopolyLogin';
import { SwipexHome } from './SwipexHome';

interface SwipexAppProps {
  mobile: boolean;
  /** Existing Iron Vault session skips the sign-in page (shared with Banco). */
  sessionAccount: string | null;
  onSignIn: (email: string) => void;
  onOpenSite: () => void;
  palette: string[];
}

/** Swipex web app: Iron Vault sign-in first (unless the monopoly session exists), then the card. */
export function SwipexApp({ mobile, sessionAccount, onSignIn, onOpenSite, palette }: SwipexAppProps) {
  const [account, setAccount] = useState<string | null>(sessionAccount);
  if (!account) {
    return (
      <MonopolyLogin
        brandId="card-network"
        name="Swipex"
        title="Sign in to Swipex"
        subtitle="Your card, your invoice and your limit. One Iron Vault sign-in opens Swipex and Banco."
        learnMoreText="Learn more about Swipex — swiping. Into debt."
        emailPlaceholder="you@ironvault.bank"
        palette={palette}
        onOpenSite={onOpenSite}
        onSignIn={(email) => {
          setAccount(email);
          onSignIn(email);
        }}
      />
    );
  }
  return <SwipexHome mobile={mobile} palette={palette} holder={accountDisplayName(account)} />;
}
