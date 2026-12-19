import { useState } from 'react';
import { NOTE } from '../../game/routine';

/** Campo de senha do notebook recebido. Enter confere. Por enquanto só responde certo/errado. */
export function PasswordField() {
  const [value, setValue] = useState('');
  const [msg, setMsg] = useState('');
  return (
    <form
      className="password"
      onSubmit={(e) => {
        e.preventDefault();
        setMsg(value.trim().toUpperCase() === NOTE.password ? 'Senha correta.' : 'Senha incorreta.');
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
