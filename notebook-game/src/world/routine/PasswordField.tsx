import { useState } from 'react';
import { NOTE } from '../../game/routine';
import { useGame } from '../../game/store';

/** Password field of the received notebook. Enter checks and unlocks the system. */
export function PasswordField() {
  const [value, setValue] = useState('');
  const [msg, setMsg] = useState('');
  return (
    <form
      className="password"
      onSubmit={(e) => {
        e.preventDefault();
        if (value.trim().toUpperCase() === NOTE.password) {
          setMsg('Correct password.');
          useGame.getState().unlockCase();
        } else {
          setMsg('Wrong password.');
        }
      }}
    >
      <input
        type="password"
        placeholder="Enter the password"
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          setMsg('');
        }}
        autoComplete="off"
        spellCheck={false}
      />
      <div className="password-msg">{msg}</div>
    </form>
  );
}
