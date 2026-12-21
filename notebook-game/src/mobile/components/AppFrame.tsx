interface AppFrameProps {
  /** Apps in the background stay mounted (and keep their state) but hidden. */
  hidden?: boolean;
  children: React.ReactNode;
}

// Full-screen app surface: no top bar. Home = bottom indicator (tap), switcher = double tap.
export function AppFrame({ hidden = false, children }: AppFrameProps) {
  return (
    <div className="m-app-frame" hidden={hidden}>
      <div className="m-app-body">{children}</div>
    </div>
  );
}
