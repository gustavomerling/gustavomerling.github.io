import type { ComponentType } from 'react';
import { BankAlt } from './BankAlt';
import { BrowserAlt } from './BrowserAlt';
import { CalculatorAlt } from './CalculatorAlt';
import { CalendarAlt } from './CalendarAlt';
import { CameraAlt } from './CameraAlt';
import { CardNetworkAlt } from './CardNetworkAlt';
import { CloudAlt } from './CloudAlt';
import { ComputerOsAlt } from './ComputerOsAlt';
import { DatingAlt } from './DatingAlt';
import { DesignAlt } from './DesignAlt';
import { EmailAlt } from './EmailAlt';
import { FilesAlt } from './FilesAlt';
import { FinanceMonopolyAlt } from './FinanceMonopolyAlt';
import { FoodDeliveryAlt } from './FoodDeliveryAlt';
import { ForumAlt } from './ForumAlt';
import { GeneralSocialAlt } from './GeneralSocialAlt';
import { MailgameAlt } from './MailgameAlt';
import { MapsAlt } from './MapsAlt';
import { MediaMonopolyAlt } from './MediaMonopolyAlt';
import { MessagingAlt } from './MessagingAlt';
import { MicroblogAlt } from './MicroblogAlt';
import { MobileOsAlt } from './MobileOsAlt';
import { NewsPortalAlt } from './NewsPortalAlt';
import { NotesAlt } from './NotesAlt';
import { PhoneAlt } from './PhoneAlt';
import { PhotoSocialAlt } from './PhotoSocialAlt';
import { PhotosAlt } from './PhotosAlt';
import { PoliceReportAlt } from './PoliceReportAlt';
import { ProfessionalAlt } from './ProfessionalAlt';
import { RideHailingAlt } from './RideHailingAlt';
import { RideHailingAltAlt } from './RideHailingAltAlt';
import { SearchAlt } from './SearchAlt';
import { SettingsAlt } from './SettingsAlt';
import { SocialMonopolyAlt } from './SocialMonopolyAlt';
import { SpreadsheetAlt } from './SpreadsheetAlt';
import { TechMonopolyAlt } from './TechMonopolyAlt';
import { TerminalAlt } from './TerminalAlt';
import { TransportMonopolyAlt } from './TransportMonopolyAlt';
import type { AltMarkProps } from './types';

/** Option C ("new concept") icon per /icons entry key. */
export const ALT_MARKS: Record<string, ComponentType<AltMarkProps>> = {
  'monopoly:tech': TechMonopolyAlt,
  'brand:computer-os': ComputerOsAlt,
  'brand:mobile-os': MobileOsAlt,
  'brand:browser': BrowserAlt,
  'brand:email': EmailAlt,
  'brand:maps': MapsAlt,
  'brand:calendar': CalendarAlt,
  'brand:cloud': CloudAlt,
  'brand:search': SearchAlt,
  'brand:spreadsheet': SpreadsheetAlt,
  'brand:calculator': CalculatorAlt,
  'brand:files': FilesAlt,
  'brand:notes': NotesAlt,
  'brand:terminal': TerminalAlt,
  'brand:photos': PhotosAlt,
  'monopoly:social': SocialMonopolyAlt,
  'brand:messaging': MessagingAlt,
  'brand:photo-social': PhotoSocialAlt,
  'brand:general-social': GeneralSocialAlt,
  'brand:microblog': MicroblogAlt,
  'brand:professional': ProfessionalAlt,
  'brand:dating': DatingAlt,
  'monopoly:transport': TransportMonopolyAlt,
  'brand:ride-hailing': RideHailingAlt,
  'brand:ride-hailing-alt': RideHailingAltAlt,
  'brand:food-delivery': FoodDeliveryAlt,
  'monopoly:finance': FinanceMonopolyAlt,
  'brand:bank': BankAlt,
  'brand:card-network': CardNetworkAlt,
  'monopoly:media': MediaMonopolyAlt,
  'brand:news-portal': NewsPortalAlt,
  'brand:forum': ForumAlt,
  'brand:police-report': PoliceReportAlt,
  'system:phone': PhoneAlt,
  'system:camera': CameraAlt,
  'system:settings': SettingsAlt,
  'system:mailgame': MailgameAlt,
  'system:design': DesignAlt,
};
