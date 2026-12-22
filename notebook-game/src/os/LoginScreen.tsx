import { useState } from 'react';
import { ArrowRight, Lock } from 'lucide-react';
import { NOTE } from '../game/routine';
import { useGame } from '../game/store';
import { ProcImage } from '../photos/ProcImage';
import { Wallpaper } from '../shell/Wallpaper';
import { DEMO_SENDER } from './profile';
import { useOsClock } from './useOsClock';

// Sign-in screen of the inherited notebook: Enter checks the note password and unlocks the desktop.
export function LoginScreen() {
  const clock = useOsClock(false);
  const [value, setValue] = useState('');
  const [error, setError] = useState(false);
  const owner = useGame((s) => s.currentStory?.sender) ?? DEMO_SENDER;

  const submit = () => {
    if (value.trim().toUpperCase() === NOTE.password) useGame.getState().unlockCase();
    else {
      setError(true);
      setValue('');
    }
  };

  return (
    <div className="os-screen os-case os-login">
      <Wallpaper theme="dusk" />
      <div className="os-login-veil" aria-hidden />
      <div className="os-login-clock">
        <div className="os-glance-time">{clock.time}</div>
        <div className="os-glance-date">{clock.long}</div>
      </div>

      <form
        className="os-login-card"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <ProcImage kind="avatar" seed={owner} alt="" className="os-login-avatar" />
        <strong>{owner}</strong>
        <div className={`os-login-field ${error ? 'error' : ''}`}>
          <Lock size={13} />
          <input
            type="password"
            placeholder="Password"
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              setError(false);
            }}
            autoComplete="off"
            spellCheck={false}
            aria-label="Password"
          />
          <button type="submit" aria-label="Sign in" disabled={!value}>
            <ArrowRight size={14} strokeWidth={2.6} />
          </button>
        </div>
        <small className="os-login-msg">{error ? 'Wrong password. Try again.' : 'Locked'}</small>
      </form>

      <div className="os-login-brand">Legacy OS</div>
    </div>
  );
}
