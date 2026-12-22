import { Globe, HardDrive, ShieldCheck } from 'lucide-react';
import { BrandLogo } from '../../brands/BrandLogo';
import { getBrandPalette } from '../../brands/brandLookup';

// Second home page widget: the phone itself, and the reminder that every other site is in the Browser.
export function DeviceWidget() {
  return (
    <div className="m-widget m-device-widget">
      <div className="m-device-head">
        <BrandLogo brandId="mobile-os" size={34} palette={getBrandPalette('mobile-os')} />
        <div>
          <strong>Legacy Mobile</strong>
          <span className="m-widget-sub">by Legacy</span>
        </div>
      </div>
      <div className="m-device-rows">
        <span><HardDrive size={12} /> 42 GB free</span>
        <span><ShieldCheck size={12} /> Up to date</span>
        <span><Globe size={12} /> Every other site is in the Browser</span>
      </div>
    </div>
  );
}
