import { BrandLogo } from '../brands/BrandLogo';
import { getBrandPalette } from '../brands/brandLookup';
import { SystemIcon } from '../designSystem/SystemIcon';
import { APP_META, type AppId } from './appMeta';

interface AppIconProps {
  app: AppId;
  size: number;
  bare?: boolean;
}

// Renders every app on the same 64x64 squircle geometry (brand mark or unified system plate).
export function AppIcon({ app, size, bare }: AppIconProps) {
  const meta = APP_META[app];
  if (meta.brandId) {
    return <BrandLogo brandId={meta.brandId} size={size} palette={getBrandPalette(meta.brandId)} bare={bare} />;
  }
  if (meta.systemIcon) {
    return <SystemIcon id={meta.systemIcon} size={size} />;
  }
  const Icon = meta.icon;
  return <Icon size={Math.round(size * 0.72)} />;
}
