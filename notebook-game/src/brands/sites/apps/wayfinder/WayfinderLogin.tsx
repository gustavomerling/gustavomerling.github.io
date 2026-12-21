import { MonopolyLogin } from '../MonopolyLogin';

interface WayfinderLoginProps {
  palette: string[];
  onSignIn: (email: string) => void;
  onOpenSite: () => void;
}

/** Wayfinder sign-in gate in front of route history (shared monopoly login). */
export function WayfinderLogin({ palette, onSignIn, onOpenSite }: WayfinderLoginProps) {
  return (
    <MonopolyLogin
      brandId="maps"
      name="Wayfinder"
      title="Sign in for your history"
      subtitle="Routes and visited places are saved to your Oblivion account."
      learnMoreText="Learn more about Wayfinder — it finds a way, usually."
      emailPlaceholder="you@oblivion.mail"
      palette={palette}
      onSignIn={onSignIn}
      onOpenSite={onOpenSite}
    />
  );
}
