import { useState } from 'react';
import { NOTE } from '../../game/routine';
import { useGame } from '../../game/store';

/** Campo de senha do notebook recebido. Enter confere e libera o sistema. */
export function PasswordField() {
  const [value, setValue] = useState('');
  const [msg, setMsg] = useState('');
  return (
    <form
      className="password"
      onSubmit={(e) => {
        e.preventDefault();
        if (value.trim().toUpperCase() === NOTE.password) {
          setMsg('Senha correta.');
          useGame.getState().unlockCase();
        } else {
          setMsg('Senha incorreta.');
        }
      }}
    >
      <input
        type="password"
        placeholder="Digite a senha"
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
