import { useMemo } from 'react';
import { brandSiteSubjectById } from '../../brands/sites/genericSite';
import { WebAppView } from '../../brands/sites/apps/WebAppView';
import { entryForApp } from '../../brands/sites/apps/monopolyApps';
import { OfflineNotice } from '../../browser/OfflineNotice';
import type { WebAppHost } from '../webAppHost';
import '../../brands/sites/generic-site.css';

/** A /brands app running as a phone app: full screen, no browser chrome, links out go to the browser. */
export function InstalledApp({ appId, host, offline }: { appId: string; host: WebAppHost; offline: boolean }) {
  const entry = entryForApp(appId);
  const subject = useMemo(() => (entry ? brandSiteSubjectById(entry.brandId) : undefined), [entry]);
  if (!entry || !subject) return <p className="m-empty">This app is not available.</p>;
  const monopolyId = subject.monopolyId;

  return (
    <div className="m-installed">
      <WebAppView
        appId={appId}
        subject={subject}
        mobile
        sessionAccount={host.sessions[monopolyId] ?? null}
        onSignIn={(email) => host.setSession(monopolyId, email)}
        onSignOut={() => host.setSession(monopolyId, null)}
        onOpenSite={() => host.openInBrowser('brand', entry.brandId)}
        onOpenBrand={host.openBrand}
        onOpenSeekTarget={(target, itemId) => host.openApp(`web:${target}`, itemId)}
        postRequest={host.postRequests[appId] ?? null}
        onOpenMonopolySite={() => host.openInBrowser('monopoly', monopolyId)}
        onOpenAppEntry={(e) => host.openApp(`web:${e.appId}`)}
      />
      {offline && <OfflineNotice where={entry.label} />}
    </div>
  );
}
