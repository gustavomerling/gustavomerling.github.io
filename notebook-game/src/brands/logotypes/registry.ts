import type { ComponentType } from 'react';
import { BancoLogotype } from './BancoLogotype';
import { BeaconLogotype } from './BeaconLogotype';
import { DailyLeakLogotype } from './DailyLeakLogotype';
import { DeadFoodLogotype } from './DeadFoodLogotype';
import { FinalFareLogotype } from './FinalFareLogotype';
import { GraveyardShiftLogotype } from './GraveyardShiftLogotype';
import { IronVaultLogotype } from './IronVaultLogotype';
import { LastRideLogotype } from './LastRideLogotype';
import { PlazaLogotype } from './PlazaLogotype';
import { ReportaLogotype } from './ReportaLogotype';
import { SwipexLogotype } from './SwipexLogotype';
import { GLASSHOUSE_BRAND_SPECS, GLASSHOUSE_MONOPOLY_SPEC } from './glasshouseSpecs';
import { OBLIVION_BRAND_SPECS, OBLIVION_MONOPOLY_SPEC } from './oblivionSpecs';
import type { LogotypeSpec } from './specTypes';
import type { BespokeLogotypeProps } from './types';

export const BESPOKE_BRAND_LOGOTYPES: Record<string, ComponentType<BespokeLogotypeProps>> = {
  bank: BancoLogotype,
  'card-network': SwipexLogotype,
  'news-portal': BeaconLogotype,
  forum: PlazaLogotype,
  'police-report': ReportaLogotype,
  'ride-hailing': LastRideLogotype,
  'ride-hailing-alt': FinalFareLogotype,
  'food-delivery': DeadFoodLogotype,
};

export const BESPOKE_MONOPOLY_LOGOTYPES: Record<string, ComponentType<BespokeLogotypeProps>> = {
  transport: GraveyardShiftLogotype,
  finance: IronVaultLogotype,
  media: DailyLeakLogotype,
};

export const STYLED_BRAND_SPECS: Record<string, LogotypeSpec> = {
  ...OBLIVION_BRAND_SPECS,
  ...GLASSHOUSE_BRAND_SPECS,
};

export const STYLED_MONOPOLY_SPECS: Record<string, LogotypeSpec> = {
  tech: OBLIVION_MONOPOLY_SPEC,
  social: GLASSHOUSE_MONOPOLY_SPEC,
};
