import { useState } from 'react';
import { accountDisplayName } from '../shared/account';
import { MonopolyLogin } from '../MonopolyLogin';
import { SwipexHome } from './SwipexHome';

interface SwipexAppProps {
  mobile: boolean;
  /** Existing Estate session skips the sign-in page (shared with Estate Bank). */
  sessionAccount: string | null;
  onSignIn: (email: string) => void;
  onOpenSite: () => void;
  palette: string[];
}

/** Debit web app: Estate sign-in first (unless the monopoly session exists), then the card. */
export function SwipexApp({ mobile, sessionAccount, onSignIn, onOpenSite, palette }: SwipexAppProps) {
  const [account, setAccount] = useState<string | null>(sessionAccount);
  if (!account) {
    return (
      <MonopolyLogin
        brandId="card-network"
        name="Debit"
        title="Sign in to Debit"
        subtitle="Your card, your invoice and your limit. One Estate sign-in opens Debit and Estate Bank."
        learnMoreText="Learn more about Debit — everyone owes something."
        emailPlaceholder="you@estate.bank"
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
