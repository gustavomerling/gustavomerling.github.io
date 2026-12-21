import { useState } from 'react';
import { accountDisplayName } from '../shared/account';
import { MonopolyLogin } from '../MonopolyLogin';
import { BancoHome } from './BancoHome';

interface BancoAppProps {
  mobile: boolean;
  /** Existing Estate session skips the sign-in page (shared with Debit). */
  sessionAccount: string | null;
  onSignIn: (email: string) => void;
  onOpenSite: () => void;
  palette: string[];
}

/** Estate Bank web app: Estate sign-in first (unless the monopoly session exists), then accounts. */
export function BancoApp({ mobile, sessionAccount, onSignIn, onOpenSite, palette }: BancoAppProps) {
  const [account, setAccount] = useState<string | null>(sessionAccount);
  if (!account) {
    return (
      <MonopolyLogin
        brandId="bank"
        name="Estate Bank"
        title="Sign in to Estate Bank"
        subtitle="Your accounts, your savings and every movement in writing. One Estate sign-in opens Estate Bank and Debit."
        learnMoreText="Learn more about Estate Bank — everything you own. Everything you leave."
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
  return <BancoHome mobile={mobile} palette={palette} holder={accountDisplayName(account)} />;
}
