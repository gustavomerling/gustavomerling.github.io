import { useMemo } from 'react';
import { FilerGame } from '../../brands/sites/apps/filer/FilerGame';
import { brandSiteSubjectById } from '../../brands/sites/genericSite';
import { siteStyleVars } from '../../brands/sites/siteVars';
import type { WorkTaskId } from '../../game/workTasks';
import { MailGameApp } from '../apps/MailGameApp';
import { SheetApp } from '../apps/SheetApp';
import { BrandSkin } from '../BrandSkin';
import '../../brands/sites/generic-site.css';

interface WorkTaskProps {
  id: WorkTaskId;
  onDeliver: (score: number) => void;
}

// The game of each task, wearing its brand.
export function WorkTask({ id, onDeliver }: WorkTaskProps) {
  const files = useMemo(() => brandSiteSubjectById('files'), []);
  if (id === 'sheet') {
    return (
      <BrandSkin brandId="spreadsheet">
        <SheetApp onDeliver={onDeliver} />
      </BrandSkin>
    );
  }
  if (id === 'mail') {
    return (
      <BrandSkin brandId="email">
        <MailGameApp onDeliver={onDeliver} />
      </BrandSkin>
    );
  }
  if (!files) return null;
  return (
    <div className="bs-app work-files" style={siteStyleVars(files)}>
      <FilerGame mobile={false} palette={files.palette} onExitGame={() => {}} onDeliver={onDeliver} />
    </div>
  );
}
