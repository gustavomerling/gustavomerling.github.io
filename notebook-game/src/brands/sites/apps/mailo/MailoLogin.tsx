import { useState } from 'react';
import { Lock, Mail } from 'lucide-react';
import { LogotypeView } from '../../../logotypes/LogotypeView';

interface MailoLoginProps {
  palette: string[];
  onSignIn: (email: string) => void;
  /** The "Learn more" text links back to the institutional site. */
  onOpenSite: () => void;
}

/** Mailo sign-in page shown before the inbox. Any well-formed demo account works. */
export function MailoLogin({ palette, onSignIn, onOpenSite }: MailoLoginProps) {
  const [email, setEmail] = useState('');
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
        <LogotypeView id="email" kind="brand" name="Mailo" palette={palette} />
      </div>
      <form className="bs-mail-login-card" onSubmit={submit} noValidate>
        <h2>Sign in to Mailo</h2>
        <p className="bs-mail-login-sub">One account for every Oblivion service.</p>

        <label className="bs-mail-field">
          <span>Email</span>
          <span className="bs-mail-input">
            <Mail size={16} aria-hidden />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@oblivion.mail"
              autoComplete="username"
              autoFocus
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
        Learn more about Mailo — mail that outlives the mailbox.
      </button>
    </div>
  );
}
