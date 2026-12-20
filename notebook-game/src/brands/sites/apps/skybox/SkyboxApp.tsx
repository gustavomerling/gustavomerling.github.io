import { useState } from 'react';
import { MonopolyLogin } from '../MonopolyLogin';
import { SkyboxFiles } from './SkyboxFiles';

interface SkyboxAppProps {
  mobile: boolean;
  /** Existing monopoly session skips the sign-in page. */
  sessionAccount: string | null;
  onSignIn: (email: string) => void;
  onOpenSite: () => void;
  palette: string[];
}

/** Skybox web app: sign-in first (unless the monopoly session exists), then files. */
export function SkyboxApp({ mobile, sessionAccount, onSignIn, onOpenSite, palette }: SkyboxAppProps) {
  const [account, setAccount] = useState<string | null>(sessionAccount);
  if (!account) {
    return (
      <MonopolyLogin
        brandId="cloud"
        name="Skybox"
        title="Sign in to Skybox"
        subtitle="Your files, in the Oblivion account. In the sky. Or not."
        learnMoreText="Learn more about Skybox — your files, in the sky. Or not."
        palette={palette}
        onOpenSite={onOpenSite}
        onSignIn={(email) => {
          setAccount(email);
          onSignIn(email);
        }}
      />
    );
  }
  return <SkyboxFiles mobile={mobile} palette={palette} />;
}
