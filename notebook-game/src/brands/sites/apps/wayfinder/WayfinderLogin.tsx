import { MonopolyLogin } from '../MonopolyLogin';

interface WayfinderLoginProps {
  palette: string[];
  onSignIn: (email: string) => void;
  onOpenSite: () => void;
}

/** Legacy Maps sign-in gate in front of route history (shared monopoly login). */
export function WayfinderLogin({ palette, onSignIn, onOpenSite }: WayfinderLoginProps) {
  return (
    <MonopolyLogin
      brandId="maps"
      name="Legacy Maps"
      title="Sign in for your history"
      subtitle="Routes and visited places are saved to your Legacy account."
      learnMoreText="Learn more about Legacy Maps — it finds a way, usually."
      emailPlaceholder="you@legacy.mail"
      palette={palette}
      onSignIn={onSignIn}
      onOpenSite={onOpenSite}
    />
  );
}
