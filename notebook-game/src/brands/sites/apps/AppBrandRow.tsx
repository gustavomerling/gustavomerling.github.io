import type { ReactNode } from 'react';
import { LogotypeView } from '../../logotypes/LogotypeView';

interface AppBrandRowProps {
  brandId: string;
  name: string;
  palette: string[];
  /** Right-aligned controls (search, actions…) — the standard app header. */
  children?: ReactNode;
}

/** Standard app header: full logotype only (no tile icon) left, controls right. */
export function AppBrandRow({ brandId, name, palette, children }: AppBrandRowProps) {
  return (
    <header className="bs-app-brandrow">
      <span className="bs-app-brandrow-id">
        <span className="bs-app-brandlogo">
          <LogotypeView id={brandId} kind="brand" name={name} palette={palette} />
        </span>
      </span>
      {children}
    </header>
  );
}
