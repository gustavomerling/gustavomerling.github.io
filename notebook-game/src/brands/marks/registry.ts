import type { ComponentType } from 'react';
import { BancoMark } from './BancoMark';
import { BeaconMark } from './BeaconMark';
import { ChattoMark } from './ChattoMark';
import { ChirpMark } from './ChirpMark';
import { ConsoleMark } from './ConsoleMark';
import { DailyLeakMark } from './DailyLeakMark';
import { DeadFoodMark } from './DeadFoodMark';
import { FilerMark } from './FilerMark';
import { FinalFareMark } from './FinalFareMark';
import { GhostFaceMark } from './GhostFaceMark';
import { GlasshouseMark } from './GlasshouseMark';
import { GlideMark } from './GlideMark';
import { GraveyardShiftMark } from './GraveyardShiftMark';
import { GridMark } from './GridMark';
import { IronVaultMark } from './IronVaultMark';
import { LastPicMark } from './LastPicMark';
import { LastRideMark } from './LastRideMark';
import { LumosMark } from './LumosMark';
import { MailoMark } from './MailoMark';
import { MatchaMark } from './MatchaMark';
import { NumMark } from './NumMark';
import { OblivionMark } from './OblivionMark';
import { PictaMark } from './PictaMark';
import { PlazaMark } from './PlazaMark';
import { PockitMark } from './PockitMark';
import { ReportaMark } from './ReportaMark';
import { SchedMark } from './SchedMark';
import { ScribbleMark } from './ScribbleMark';
import { SeekMark } from './SeekMark';
import { SkyboxMark } from './SkyboxMark';
import { SwipexMark } from './SwipexMark';
import { WayfinderMark } from './WayfinderMark';
import { WorknetMark } from './WorknetMark';
import type { BespokeMarkProps } from './types';

export const BESPOKE_BRAND_MARKS: Record<string, ComponentType<BespokeMarkProps>> = {
  // Oblivion (tech)
  'computer-os': LumosMark,
  'mobile-os': PockitMark,
  browser: GlideMark,
  email: MailoMark,
  maps: WayfinderMark,
  calendar: SchedMark,
  cloud: SkyboxMark,
  search: SeekMark,
  spreadsheet: GridMark,
  calculator: NumMark,
  files: FilerMark,
  notes: ScribbleMark,
  terminal: ConsoleMark,
  photos: LastPicMark,
  // Glasshouse (social)
  messaging: ChattoMark,
  'photo-social': PictaMark,
  'general-social': GhostFaceMark,
  microblog: ChirpMark,
  professional: WorknetMark,
  dating: MatchaMark,
  // Graveyard Shift (transport)
  'ride-hailing': LastRideMark,
  'ride-hailing-alt': FinalFareMark,
  'food-delivery': DeadFoodMark,
  // Iron Vault (finance)
  bank: BancoMark,
  'card-network': SwipexMark,
  // Daily Leak (media)
  'news-portal': BeaconMark,
  forum: PlazaMark,
  'police-report': ReportaMark,
};

export const BESPOKE_MONOPOLY_MARKS: Record<string, ComponentType<BespokeMarkProps>> = {
  tech: OblivionMark,
  social: GlasshouseMark,
  transport: GraveyardShiftMark,
  finance: IronVaultMark,
  media: DailyLeakMark,
};
