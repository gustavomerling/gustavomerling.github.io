// Mock screens of phone apps (plain text, just for layout and quantity).

export type MobileAppId =
  | 'home'
  | 'phone'
  | 'messages'
  | 'mail'
  | 'browser'
  | 'maps'
  | 'photos'
  | 'calendar'
  | 'bank'
  | 'rides'
  | 'instagram'
  | 'facebook'
  | 'x'
  | 'bo'
  | 'settings';

export interface MobileAppMeta {
  title: string;
  // Short description of the screen.
  description: string;
}

// Map of apps available on the phone (label + description).
export const MOBILE_APPS: Record<MobileAppId, MobileAppMeta> = {
  home: {
    title: 'Home',
    description: 'Home screen with recent apps',
  },
  phone: {
    title: 'Phone',
    description: 'Calls and quick contacts',
  },
  messages: {
    title: 'Chat',
    description: 'Messages and conversations',
  },
  mail: {
    title: 'LeMail',
    description: 'Inbox',
  },
  browser: {
    title: 'Legacy Browser',
    description: 'Sites and Search Party search',
  },
  maps: {
    title: 'Legacy Maps',
    description: 'Locations and routes',
  },
  photos: {
    title: 'Gallery',
    description: 'Gallery',
  },
  calendar: {
    title: 'Deadlines',
    description: 'Events and appointments',
  },
  bank: {
    title: 'Estate Bank',
    description: 'Account and transfers',
  },
  rides: {
    title: 'Last Ride',
    description: 'Trip history',
  },
  instagram: {
    title: 'Exposure',
    description: 'Profile and posts',
  },
  facebook: {
    title: 'Friends',
    description: 'Profile and updates',
  },
  x: {
    title: 'Posts',
    description: 'Posts and headlines',
  },
  bo: {
    title: 'Report',
    description: 'Occurrence record',
  },
  settings: {
    title: 'Settings',
    description: 'Device preferences',
  },
};
