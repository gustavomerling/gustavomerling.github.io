import { BancoApp } from './banco/BancoApp';
import { BeaconApp } from './beacon/BeaconApp';
import { ChattoApp } from './chatto/ChattoApp';
import { ChirpApp } from './chirp/ChirpApp';
import { ConsoleApp } from './console/ConsoleApp';
import { DeadFoodApp } from './deadfood/DeadFoodApp';
import { FinalFareApp } from './finalfare/FinalFareApp';
import { FilerApp } from './filer/FilerApp';
import { GhostFaceApp } from './ghostface/GhostFaceApp';
import { GridApp } from './grid/GridApp';
import { LastPicApp } from './lastpic/LastPicApp';
import { LastRideApp } from './lastride/LastRideApp';
import { MatchaApp } from './matcha/MatchaApp';
import { MailoApp } from './mailo/MailoApp';
import { MonopolyAppNav } from './MonopolyAppNav';
import { NumApp } from './num/NumApp';
import { PictaApp } from './picta/PictaApp';
import { PlazaApp } from './plaza/PlazaApp';
import { ReportaApp } from './reporta/ReportaApp';
import { SchedApp } from './sched/SchedApp';
import { ScribbleApp } from './scribble/ScribbleApp';
import { SeekApp } from './seek/SeekApp';
import { SkyboxApp } from './skybox/SkyboxApp';
import { SwipexApp } from './swipex/SwipexApp';
import { WayfinderApp } from './wayfinder/WayfinderApp';
import { WorknetApp } from './worknet/WorknetApp';
import { ClueCards } from '../../../device/ClueCards';
import type { MonopolyAppEntry } from './monopolyApps';
import { siteStyleVars } from '../siteVars';
import type { SiteSubject } from '../siteTypes';

interface WebAppViewProps {
  appId: string;
  subject: SiteSubject;
  mobile: boolean;
  /** Signed-in account for this subject's monopoly, if any (SSO session). */
  sessionAccount: string | null;
  /** Land straight in the work game (from the /brands card Game button). */
  startInGame?: boolean;
  onSignIn: (email: string) => void;
  onSignOut: () => void;
  onOpenSite: () => void;
  onOpenBrand: (brandId: string) => void;
  /** Search Party results: open an app directly, optionally on a specific post/topic. */
  onOpenSeekTarget?: (appId: string, itemId?: string) => void;
  /** Deep-linked post from Search Party (app + item + nonce to retrigger). */
  postRequest?: { appId: string; itemId: string; nonce: number } | null;
  /** Shared nav (web apps only): straight into another web app. */
  onOpenMonopolySite: () => void;
  onOpenAppEntry: (entry: MonopolyAppEntry) => void;
}

const WEB_APP_IDS = new Set([
  'seek',
  'mailo',
  'wayfinder',
  'sched',
  'skybox',
  'chatto',
  'picta',
  'ghostface',
  'chirp',
  'worknet',
  'matcha',
  'lastride',
  'finalfare',
  'deadfood',
  'banco',
  'swipex',
  'beacon',
  'plaza',
  'reporta',
]);

/** Shell shown inside the modal once a site's hero button opens its web app. */
export function WebAppView({
  appId,
  subject,
  mobile,
  sessionAccount,
  startInGame,
  onSignIn,
  onSignOut,
  onOpenSite,
  onOpenBrand,
  onOpenSeekTarget,
  postRequest,
  onOpenMonopolySite,
  onOpenAppEntry,
}: WebAppViewProps) {
  // Remount gated apps when the session changes so sign-out re-locks them.
  const sessionKey = sessionAccount ?? 'guest';
  return (
    <div className="bs-app" style={siteStyleVars(subject)}>
      {WEB_APP_IDS.has(appId) && (
        <MonopolyAppNav
          subject={subject}
          sessionAccount={sessionAccount}
          onOpenMonopolySite={onOpenMonopolySite}
          onOpenAppEntry={onOpenAppEntry}
          onSignOut={onSignOut}
        />
      )}
      <ClueCards appId={appId} />
      {appId === 'seek' ? (
        <SeekApp mobile={mobile} onOpenBrand={onOpenBrand} onOpenSeekTarget={onOpenSeekTarget} onOpenSite={onOpenSite} palette={subject.palette} />
      ) : appId === 'mailo' ? (
        <MailoApp
          key={sessionKey}
          mobile={mobile}
          sessionAccount={sessionAccount}
          startInGame={startInGame}
          onSignIn={onSignIn}
          onOpenSite={onOpenSite}
          palette={subject.palette}
        />
      ) : appId === 'wayfinder' ? (
        <WayfinderApp
          key={sessionKey}
          mobile={mobile}
          sessionAccount={sessionAccount}
          onSignIn={onSignIn}
          onOpenSite={onOpenSite}
          palette={subject.palette}
        />
      ) : appId === 'sched' ? (
        <SchedApp
          key={sessionKey}
          mobile={mobile}
          sessionAccount={sessionAccount}
          onSignIn={onSignIn}
          onOpenSite={onOpenSite}
          palette={subject.palette}
        />
      ) : appId === 'skybox' ? (
        <SkyboxApp
          key={sessionKey}
          mobile={mobile}
          sessionAccount={sessionAccount}
          onSignIn={onSignIn}
          onOpenSite={onOpenSite}
          palette={subject.palette}
        />
      ) : appId === 'chatto' ? (
        <ChattoApp
          key={sessionKey}
          mobile={mobile}
          sessionAccount={sessionAccount}
          onSignIn={onSignIn}
          onOpenSite={onOpenSite}
          palette={subject.palette}
        />
      ) : appId === 'picta' ? (
        <PictaApp
          key={sessionKey}
          mobile={mobile}
          sessionAccount={sessionAccount}
          onSignIn={onSignIn}
          onOpenSite={onOpenSite}
          palette={subject.palette}
        />
      ) : appId === 'ghostface' ? (
        <GhostFaceApp
          key={sessionKey}
          mobile={mobile}
          sessionAccount={sessionAccount}
          onSignIn={onSignIn}
          onOpenSite={onOpenSite}
          palette={subject.palette}
        />
      ) : appId === 'chirp' ? (
        <ChirpApp
          key={sessionKey}
          mobile={mobile}
          sessionAccount={sessionAccount}
          onSignIn={onSignIn}
          onOpenSite={onOpenSite}
          palette={subject.palette}
        />
      ) : appId === 'worknet' ? (
        <WorknetApp
          key={sessionKey}
          mobile={mobile}
          sessionAccount={sessionAccount}
          onSignIn={onSignIn}
          onOpenSite={onOpenSite}
          palette={subject.palette}
        />
      ) : appId === 'matcha' ? (
        <MatchaApp
          key={sessionKey}
          mobile={mobile}
          sessionAccount={sessionAccount}
          onSignIn={onSignIn}
          onOpenSite={onOpenSite}
          palette={subject.palette}
        />
      ) : appId === 'lastride' ? (
        <LastRideApp mobile={mobile} onOpenSite={onOpenSite} palette={subject.palette} />
      ) : appId === 'finalfare' ? (
        <FinalFareApp mobile={mobile} onOpenSite={onOpenSite} palette={subject.palette} />
      ) : appId === 'deadfood' ? (
        <DeadFoodApp mobile={mobile} onOpenSite={onOpenSite} palette={subject.palette} />
      ) : appId === 'banco' ? (
        <BancoApp
          key={sessionKey}
          mobile={mobile}
          sessionAccount={sessionAccount}
          onSignIn={onSignIn}
          onOpenSite={onOpenSite}
          palette={subject.palette}
        />
      ) : appId === 'swipex' ? (
        <SwipexApp
          key={sessionKey}
          mobile={mobile}
          sessionAccount={sessionAccount}
          onSignIn={onSignIn}
          onOpenSite={onOpenSite}
          palette={subject.palette}
        />
      ) : appId === 'beacon' ? (
        <BeaconApp
          mobile={mobile}
          onOpenSite={onOpenSite}
          palette={subject.palette}
          initialArticleId={postRequest?.appId === 'beacon' ? postRequest.itemId : null}
          initialPostNonce={postRequest?.appId === 'beacon' ? postRequest.nonce : null}
        />
      ) : appId === 'plaza' ? (
        <PlazaApp
          mobile={mobile}
          onOpenSite={onOpenSite}
          palette={subject.palette}
          initialTopicId={postRequest?.appId === 'plaza' ? postRequest.itemId : null}
          initialPostNonce={postRequest?.appId === 'plaza' ? postRequest.nonce : null}
        />
      ) : appId === 'reporta' ? (
        <ReportaApp mobile={mobile} onOpenSite={onOpenSite} palette={subject.palette} />
      ) : appId === 'grid' ? (
        <GridApp mobile={mobile} startInGame={startInGame} palette={subject.palette} />
      ) : appId === 'num' ? (
        <NumApp mobile={mobile} palette={subject.palette} />
      ) : appId === 'filer' ? (
        <FilerApp mobile={mobile} startInGame={startInGame} palette={subject.palette} />
      ) : appId === 'scribble' ? (
        <ScribbleApp mobile={mobile} palette={subject.palette} />
      ) : appId === 'console' ? (
        <ConsoleApp mobile={mobile} palette={subject.palette} />
      ) : appId === 'lastpic' ? (
        <LastPicApp mobile={mobile} palette={subject.palette} />
      ) : (
        <p className="bs-app-missing">This web app is next in line.</p>
      )}
    </div>
  );
}
