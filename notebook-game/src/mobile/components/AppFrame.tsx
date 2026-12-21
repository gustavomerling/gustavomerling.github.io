interface AppFrameProps {
  children: React.ReactNode;
}

// Full-screen app surface: no top bar. Home = bottom indicator (tap), switcher = double tap.
export function AppFrame({ children }: AppFrameProps) {
  return (
    <div className="m-app-frame">
      <div className="m-app-body">{children}</div>
    </div>
  );
}
