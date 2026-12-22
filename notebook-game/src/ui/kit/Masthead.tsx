import type { ReactNode } from 'react';
import logo from '../../assets/logo/left-at-the-door.svg';

/** Top of the main label: the logo stands on the rule like a door on the floor, with the address beside it. */
export function Masthead({ children }: { children: ReactNode }) {
  return (
    <header className="masthead">
      <h1>
        <img src={logo} alt="Left at the Door" draggable={false} />
      </h1>
      <div className="label-fields">{children}</div>
    </header>
  );
}
