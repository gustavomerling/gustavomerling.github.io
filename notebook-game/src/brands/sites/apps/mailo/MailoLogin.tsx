import { MonopolyLogin } from '../MonopolyLogin';

interface MailoLoginProps {
  palette: string[];
  onSignIn: (email: string) => void;
  onOpenSite: () => void;
}

/** LeMail sign-in page shown before the inbox (shared monopoly login). */
export function MailoLogin({ palette, onSignIn, onOpenSite }: MailoLoginProps) {
  return (
    <MonopolyLogin
      brandId="email"
      name="LeMail"
      title="Sign in to LeMail"
      subtitle="One account for every Legacy service."
      learnMoreText="Learn more about LeMail — mail that outlives the mailbox."
      emailPlaceholder="you@legacy.mail"
      palette={palette}
      onSignIn={onSignIn}
      onOpenSite={onOpenSite}
    />
  );
}
