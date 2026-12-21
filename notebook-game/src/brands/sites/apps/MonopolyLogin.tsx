import { useState } from 'react';
import { Lock, Mail } from 'lucide-react';
import { LogotypeView } from '../../logotypes/LogotypeView';
import { rememberedAccountEmail } from './shared/account';

interface MonopolyLoginProps {
  brandId: string;
  name: string;
  title: string;
  subtitle: string;
  learnMoreText: string;
  /** Email field placeholder; defaults to the Oblivion account domain. */
  emailPlaceholder?: string;
  /** Pre-filled email; defaults to the remembered account for the monopoly domain. */
  initialEmail?: string;
  palette: string[];
  onSignIn: (email: string) => void;
  /** The "Learn more" text links back to the institutional site. */
  onOpenSite: () => void;
}

/**
 * Shared sign-in gate for web apps. Signing in creates the monopoly
 * session (see BrandSiteModal): one login per monopoly unlocks its apps.
 * Visuals reuse the Mailo login card styles (.bs-mail-login*).
 */
export function MonopolyLogin({
  brandId,
  name,
  title,
  subtitle,
  learnMoreText,
  emailPlaceholder = 'you@oblivion.mail',
  initialEmail,
  palette,
  onSignIn,
  onOpenSite,
}: MonopolyLoginProps) {
  const domain = emailPlaceholder.split('@')[1] ?? 'oblivion.mail';
  const [email, setEmail] = useState(() => initialEmail ?? rememberedAccountEmail(domain));
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const validEmail = /.+@.+\..+/.test(email.trim());
    if (!validEmail || password.length < 4) {
      setError('Enter a valid email address and a password of at least 4 characters.');
      return;
    }
    setError(null);
    onSignIn(email.trim());
  };

  return (
    <div className="bs-mail-login">
      <div className="bs-mail-login-logo">
        <LogotypeView id={brandId} kind="brand" name={name} palette={palette} />
      </div>
      <form className="bs-mail-login-card" onSubmit={submit} noValidate>
        <h2>{title}</h2>
        <p className="bs-mail-login-sub">{subtitle}</p>
        <p className="bs-mail-login-sub">Remembered on this device — just add your password.</p>

        <label className="bs-mail-field">
          <span>Email</span>
          <span className="bs-mail-input">
            <Mail size={16} aria-hidden />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={emailPlaceholder}
              autoComplete="username"
            />
          </span>
        </label>

        <label className="bs-mail-field">
          <span>Password</span>
          <span className="bs-mail-input">
            <Lock size={16} aria-hidden />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Your password"
              autoComplete="current-password"
              autoFocus
            />
          </span>
        </label>

        {error && (
          <p className="bs-mail-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="bs-mail-signin">
          Sign in
        </button>
      </form>
      <button type="button" className="bs-mail-learnmore" onClick={onOpenSite}>
        {learnMoreText}
      </button>
    </div>
  );
}
