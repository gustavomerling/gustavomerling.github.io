import { useMemo, type ReactNode } from 'react';
import { AppBrandRow } from '../brands/sites/apps/AppBrandRow';
import { brandSiteSubjectById } from '../brands/sites/genericSite';
import { siteStyleVars } from '../brands/sites/siteVars';
import '../brands/sites/generic-site.css';
import './os-skin.css';

interface BrandSkinProps {
  /** Brand of /brands whose identity (logotype, palette, fonts, radii) dresses the app. */
  brandId: string;
  children: ReactNode;
}

// Wraps an OS app in the same skin the /brands preview uses: standard brand header + identity tokens.
export function BrandSkin({ brandId, children }: BrandSkinProps) {
  const subject = useMemo(() => brandSiteSubjectById(brandId), [brandId]);
  if (!subject) return <>{children}</>;
  return (
    <div className="os-skin" style={siteStyleVars(subject)} data-brand={brandId}>
      <AppBrandRow brandId={subject.id} name={subject.name} palette={subject.palette} />
      <div className="os-skin-body">{children}</div>
    </div>
  );
}
