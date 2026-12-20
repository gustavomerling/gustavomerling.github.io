import { BESPOKE_BRAND_MARKS } from './marks/registry';
import type { MonopolyId } from './languages';

interface BrandLogoProps {
  brandId: string;
  color?: string;
  language?: MonopolyId;
  size?: number;
  palette?: string[];
  bare?: boolean;
}

export function BrandLogo({ brandId, size = 48, palette, bare }: BrandLogoProps) {
  const Bespoke = BESPOKE_BRAND_MARKS[brandId];
  if (!Bespoke) return null;
  return <Bespoke size={size} palette={palette} bare={bare} label={brandId} />;
}
