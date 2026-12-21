import type { ComponentType } from 'react';
import { BrowserAlt } from '../../icons/alt/BrowserAlt';
import { CalculatorAlt } from '../../icons/alt/CalculatorAlt';
import { CardNetworkAlt } from '../../icons/alt/CardNetworkAlt';
import { GeneralSocialAlt } from '../../icons/alt/GeneralSocialAlt';
import { MapsAlt } from '../../icons/alt/MapsAlt';
import { MediaMonopolyAlt } from '../../icons/alt/MediaMonopolyAlt';
import { MessagingAlt } from '../../icons/alt/MessagingAlt';
import { MicroblogAlt } from '../../icons/alt/MicroblogAlt';
import { NotesAlt } from '../../icons/alt/NotesAlt';
import { PhotoSocialAlt } from '../../icons/alt/PhotoSocialAlt';
import { ProfessionalAlt } from '../../icons/alt/ProfessionalAlt';
import { SocialMonopolyAlt } from '../../icons/alt/SocialMonopolyAlt';
import { SpreadsheetAlt } from '../../icons/alt/SpreadsheetAlt';
import { TechMonopolyAlt } from '../../icons/alt/TechMonopolyAlt';
import { BankRefined } from '../../icons/refined/BankRefined';
import { CalendarRefined } from '../../icons/refined/CalendarRefined';
import { CloudRefined } from '../../icons/refined/CloudRefined';
import { ComputerOsRefined } from '../../icons/refined/ComputerOsRefined';
import { DatingRefined } from '../../icons/refined/DatingRefined';
import { EmailRefined } from '../../icons/refined/EmailRefined';
import { FilesRefined } from '../../icons/refined/FilesRefined';
import { FinanceMonopolyRefined } from '../../icons/refined/FinanceMonopolyRefined';
import { FoodDeliveryRefined } from '../../icons/refined/FoodDeliveryRefined';
import { ForumRefined } from '../../icons/refined/ForumRefined';
import { MobileOsRefined } from '../../icons/refined/MobileOsRefined';
import { PhotosRefined } from '../../icons/refined/PhotosRefined';
import { PoliceReportRefined } from '../../icons/refined/PoliceReportRefined';
import { RideHailingAltRefined } from '../../icons/refined/RideHailingAltRefined';
import { RideHailingRefined } from '../../icons/refined/RideHailingRefined';
import { SearchRefined } from '../../icons/refined/SearchRefined';
import { TerminalRefined } from '../../icons/refined/TerminalRefined';
import { TransportMonopolyRefined } from '../../icons/refined/TransportMonopolyRefined';
import { altBrandMark, altMonopolyMark, initialBrandMark } from './chosenMarks';
import type { BespokeMarkProps } from './types';

export const BESPOKE_BRAND_MARKS: Record<string, ComponentType<BespokeMarkProps>> = {
  // Legacy (tech)
  'computer-os': altBrandMark(ComputerOsRefined, 'computer-os', 'Legacy OS'),
  'mobile-os': altBrandMark(MobileOsRefined, 'mobile-os', 'Legacy Mobile'),
  browser: altBrandMark(BrowserAlt, 'browser', 'Legacy Browser'),
  email: altBrandMark(EmailRefined, 'email', 'LeMail'),
  maps: altBrandMark(MapsAlt, 'maps', 'Legacy Maps'),
  calendar: altBrandMark(CalendarRefined, 'calendar', 'Deadlines'),
  cloud: altBrandMark(CloudRefined, 'cloud', 'Legacy Cloud'),
  search: altBrandMark(SearchRefined, 'search', 'Search Party'),
  spreadsheet: altBrandMark(SpreadsheetAlt, 'spreadsheet', 'Sheets'),
  calculator: altBrandMark(CalculatorAlt, 'calculator', 'Calculator'),
  files: altBrandMark(FilesRefined, 'files', 'Files'),
  notes: altBrandMark(NotesAlt, 'notes', 'Notes'),
  terminal: altBrandMark(TerminalRefined, 'terminal', 'Terminal'),
  photos: altBrandMark(PhotosRefined, 'photos', 'Gallery'),
  // Glasshouse (social)
  messaging: altBrandMark(MessagingAlt, 'messaging', 'Chat'),
  'photo-social': altBrandMark(PhotoSocialAlt, 'photo-social', 'Exposure'),
  'general-social': altBrandMark(GeneralSocialAlt, 'general-social', 'Friends'),
  microblog: altBrandMark(MicroblogAlt, 'microblog', 'Posts'),
  professional: altBrandMark(ProfessionalAlt, 'professional', 'Careers'),
  dating: altBrandMark(DatingRefined, 'dating', 'Singles'),
  // Last Mile (transport)
  'ride-hailing': altBrandMark(RideHailingRefined, 'ride-hailing', 'Last Ride'),
  'ride-hailing-alt': altBrandMark(RideHailingAltRefined, 'ride-hailing-alt', 'Last Cab'),
  'food-delivery': altBrandMark(FoodDeliveryRefined, 'food-delivery', 'Takeout'),
  // Estate (finance)
  bank: altBrandMark(BankRefined, 'bank', 'Estate Bank'),
  'card-network': altBrandMark(CardNetworkAlt, 'card-network', 'Debit'),
  // Daily Leak (media)
  'news-portal': initialBrandMark('news-portal', 'Headlines', 'media', 'H'),
  forum: altBrandMark(ForumRefined, 'forum', 'Forum'),
  'police-report': altBrandMark(PoliceReportRefined, 'police-report', 'Report'),
};

export const BESPOKE_MONOPOLY_MARKS: Record<string, ComponentType<BespokeMarkProps>> = {
  tech: altMonopolyMark(TechMonopolyAlt, 'tech', 'Legacy'),
  social: altMonopolyMark(SocialMonopolyAlt, 'social', 'Glasshouse'),
  transport: altMonopolyMark(TransportMonopolyRefined, 'transport', 'Last Mile'),
  finance: altMonopolyMark(FinanceMonopolyRefined, 'finance', 'Estate'),
  media: altMonopolyMark(MediaMonopolyAlt, 'media', 'Daily Leak'),
};
