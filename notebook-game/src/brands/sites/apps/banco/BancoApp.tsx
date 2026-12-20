import { useState } from 'react';
import { accountDisplayName } from '../shared/account';
import { MonopolyLogin } from '../MonopolyLogin';
import { BancoHome } from './BancoHome';

interface BancoAppProps {
  mobile: boolean;
  /** Existing Iron Vault session skips the sign-in page (shared with Swipex). */
  sessionAccount: string | null;
  onSignIn: (email: string) => void;
  onOpenSite: () => void;
  palette: string[];
}

/** Banco web app: Iron Vault sign-in first (unless the monopoly session exists), then accounts. */
export function BancoApp({ mobile, sessionAccount, onSignIn, onOpenSite, palette }: BancoAppProps) {
  const [account, setAccount] = useState<string | null>(sessionAccount);
  if (!account) {
    return (
      <MonopolyLogin
        brandId="bank"
        name="Banco"
        title="Sign in to Banco"
        subtitle="Your accounts, your savings and every movement in writing. One Iron Vault sign-in opens Banco and Swipex."
        learnMoreText="Learn more about Banco — money. Mostly gone."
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
  return <BancoHome mobile={mobile} palette={palette} holder={accountDisplayName(account)} />;
}
