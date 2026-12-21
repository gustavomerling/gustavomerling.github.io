import { BrandLogo } from '../../brands/BrandLogo';
import { getBrandPalette } from '../../brands/brandLookup';
import { SystemIcon } from '../../designSystem/SystemIcon';
import { mobileAppMeta, type MobileAppId } from '../data/apps';

interface MobileAppIconProps {
  app: MobileAppId;
  size: number;
}

// Unified icon container: every app (brand or system) uses the exact same 64x64 squircle geometry.
export function MobileAppIcon({ app, size }: MobileAppIconProps) {
  const meta = mobileAppMeta(app);
  return (
    <span className="m-app-tile" style={{ width: size, height: size }}>
      {meta.brandId ? (
        <BrandLogo brandId={meta.brandId} size={size} palette={getBrandPalette(meta.brandId)} />
      ) : meta.systemIcon ? (
        <SystemIcon id={meta.systemIcon} size={size} />
      ) : (
        <meta.icon size={Math.round(size * 0.5)} color="#fff" strokeWidth={2} />
      )}
    </span>
  );
}
