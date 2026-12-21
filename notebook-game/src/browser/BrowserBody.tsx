import { useLayoutEffect, useRef } from 'react';
import { BrowserContent } from './BrowserContent';
import { OfflineNotice } from './OfflineNotice';
import type { BrowserApi } from './useBrowser';

// Scroll container of the browser: goes back to the top whenever the page, site or app changes;
// while offline a notice covers it.
export function BrowserBody({ b, mobile, offline = false }: { b: BrowserApi; mobile: boolean; offline?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const pageKey = `${b.index}|${b.current.mode}|${b.activeSubject?.kind}:${b.activeSubject?.id}|${b.openAppId}`;

  useLayoutEffect(() => {
    ref.current?.scrollTo({ top: 0 });
  }, [pageKey]);

  return (
    <div className="lb-frame">
      <div className="lb-body" ref={ref}>
        <BrowserContent b={b} mobile={mobile} />
      </div>
      {offline && <OfflineNotice where="Legacy Browser" />}
    </div>
  );
}
