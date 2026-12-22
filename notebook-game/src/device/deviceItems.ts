// What each device in the game holds, in the same shapes the brand apps already use.
import type { MailMessage } from '../brands/sites/apps/mailo/mailoData';
import type { Conversation } from '../brands/sites/apps/chatto/chattoData';
import type { SkyItem } from '../brands/sites/apps/skybox/skyboxData';
import type { SchedEvent } from '../brands/sites/apps/sched/schedData';
import type { ChirpPost } from '../brands/sites/apps/chirp/chirpData';
import type { PlazaTopic } from '../brands/sites/apps/plaza/plazaData';
import type { BeaconArticle } from '../brands/sites/apps/beacon/beaconData';
import type { BankMovement } from '../brands/sites/apps/banco/bancoData';
import type { LastRideTrip } from '../brands/sites/apps/lastride/lastrideData';
import type { WayVisit } from '../brands/sites/apps/wayfinder/wayfinderData';
import type { Photo } from '../brands/sites/apps/lastpic/lastpicData';
import type { HistoryItem } from '../browser/useBrowser';

/** The phone and the work notebook are the player's; the received notebook is the victim's. */
export type DeviceOwner = 'player' | 'victim';

export interface DeviceItems {
  mail: MailMessage[];
  chats: Conversation[];
  cloud: SkyItem[];
  events: SchedEvent[];
  posts: ChirpPost[];
  topics: PlazaTopic[];
  articles: BeaconArticle[];
  movements: BankMovement[];
  trips: LastRideTrip[];
  timeline: WayVisit[];
  photos: Photo[];
  history: HistoryItem[];
}

export type DeviceKey = keyof DeviceItems;

// Items that are clues carry the id of the clue: `clue:email-initial`.
const PREFIX = 'clue:';
export const clueItemId = (nodeId: string) => `${PREFIX}${nodeId}`;
export const clueOfItem = (itemId: string) => (itemId.startsWith(PREFIX) ? itemId.slice(PREFIX.length) : null);
