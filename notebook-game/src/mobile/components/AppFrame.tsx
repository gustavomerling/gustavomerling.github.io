import type { ReactNode } from 'react';

interface AppFrameProps {
  /** Apps in the background stay mounted (and keep their state) but hidden. */
  hidden?: boolean;
  children: ReactNode;
}

// Full-screen app surface under the floating status bar. Home = bottom indicator, switcher = double tap.
export function AppFrame({ hidden = false, children }: AppFrameProps) {
  return (
    <div className="m-app-frame" hidden={hidden}>
      <div className="m-app-body">{children}</div>
    </div>
  );
}
