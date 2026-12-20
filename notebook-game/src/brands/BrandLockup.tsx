import { LogotypeView } from './logotypes/LogotypeView';
import type { MonopolyId } from './languages';

interface BrandLockupProps {
  brandId: string;
  name: string;
  language: MonopolyId;
  palette: string[];
}

/** Transparent typographic brand logo (no symbol, no colored block). */
export function BrandLockup({ brandId, name, language, palette }: BrandLockupProps) {
  return (
    <div className={`brand-lockup brand-lockup--plain brand-lockup--${language}`}>
      <LogotypeView id={brandId} kind="brand" name={name} palette={palette} />
    </div>
  );
}
