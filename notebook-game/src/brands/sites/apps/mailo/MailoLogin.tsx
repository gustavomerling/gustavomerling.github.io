import { MonopolyLogin } from '../MonopolyLogin';

interface MailoLoginProps {
  palette: string[];
  onSignIn: (email: string) => void;
  onOpenSite: () => void;
}

/** Mailo sign-in page shown before the inbox (shared monopoly login). */
export function MailoLogin({ palette, onSignIn, onOpenSite }: MailoLoginProps) {
  return (
    <MonopolyLogin
      brandId="email"
      name="Mailo"
      title="Sign in to Mailo"
      subtitle="One account for every Oblivion service."
      learnMoreText="Learn more about Mailo — mail that outlives the mailbox."
      emailPlaceholder="you@oblivion.mail"
      palette={palette}
      onSignIn={onSignIn}
      onOpenSite={onOpenSite}
    />
  );
}
