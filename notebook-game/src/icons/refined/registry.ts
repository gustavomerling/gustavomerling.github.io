import type { ComponentType } from 'react';
import type { AltMarkProps } from '../alt/types';
import { BankRefined } from './BankRefined';
import { CalendarRefined } from './CalendarRefined';
import { CloudRefined } from './CloudRefined';
import { ComputerOsRefined } from './ComputerOsRefined';
import { DatingRefined } from './DatingRefined';
import { EmailRefined } from './EmailRefined';
import { FilesRefined } from './FilesRefined';
import { FinanceMonopolyRefined } from './FinanceMonopolyRefined';
import { FoodDeliveryRefined } from './FoodDeliveryRefined';
import { ForumRefined } from './ForumRefined';
import { MobileOsRefined } from './MobileOsRefined';
import { PhotosRefined } from './PhotosRefined';
import { PoliceReportRefined } from './PoliceReportRefined';
import { RideHailingAltRefined } from './RideHailingAltRefined';
import { RideHailingRefined } from './RideHailingRefined';
import { SearchRefined } from './SearchRefined';
import { TerminalRefined } from './TerminalRefined';
import { TransportMonopolyRefined } from './TransportMonopolyRefined';

/** Option R ("refined current") per /icons entry key: the icons kept as current in round 1. */
export const REFINED_MARKS: Record<string, ComponentType<AltMarkProps>> = {
  'brand:computer-os': ComputerOsRefined,
  'brand:mobile-os': MobileOsRefined,
  'brand:email': EmailRefined,
  'brand:calendar': CalendarRefined,
  'brand:cloud': CloudRefined,
  'brand:search': SearchRefined,
  'brand:files': FilesRefined,
  'brand:terminal': TerminalRefined,
  'brand:photos': PhotosRefined,
  'brand:dating': DatingRefined,
  'monopoly:transport': TransportMonopolyRefined,
  'brand:ride-hailing': RideHailingRefined,
  'brand:ride-hailing-alt': RideHailingAltRefined,
  'brand:food-delivery': FoodDeliveryRefined,
  'monopoly:finance': FinanceMonopolyRefined,
  'brand:bank': BankRefined,
  'brand:forum': ForumRefined,
  'brand:police-report': PoliceReportRefined,
};
