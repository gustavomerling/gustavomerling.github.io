import { BRAND_PALETTES, paletteFor } from './palettes';
import { SELECTED_BRANDS } from './brandsSelection';
import type { MonopolyId } from './languages';

export interface BrandInfo {
  brandId: string;
  name: string;
  color: string;
  palette: string[];
  monopolyId: MonopolyId;
  monopolyName: string;
}

const INFO_MAP: Record<string, BrandInfo> = {};
for (const monopoly of SELECTED_BRANDS) {
  for (const brand of monopoly.brands) {
    INFO_MAP[brand.brandId] = {
      brandId: brand.brandId,
      name: brand.chosen.name,
      color: brand.chosen.color,
      palette: paletteFor(brand.brandId),
      monopolyId: monopoly.monopolyId as MonopolyId,
      monopolyName: monopoly.monopolyName,
    };
  }
}

export function getBrandInfo(brandId: string): BrandInfo | undefined {
  return INFO_MAP[brandId];
}

export function getBrandPalette(brandId: string): string[] {
  return BRAND_PALETTES[brandId] ?? [];
}
