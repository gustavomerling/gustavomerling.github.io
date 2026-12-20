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
    title: 'Chatto',
    description: 'Messages and conversations',
  },
  mail: {
    title: 'Mailo',
    description: 'Inbox',
  },
  browser: {
    title: 'Glide',
    description: 'Sites and Seek search',
  },
  maps: {
    title: 'Wayfinder',
    description: 'Locations and routes',
  },
  photos: {
    title: 'LastPic',
    description: 'Gallery',
  },
  calendar: {
    title: 'Sched',
    description: 'Events and appointments',
  },
  bank: {
    title: 'Banco',
    description: 'Account and transfers',
  },
  rides: {
    title: 'LastRide',
    description: 'Trip history',
  },
  instagram: {
    title: 'Picta',
    description: 'Profile and posts',
  },
  facebook: {
    title: 'GhostFace',
    description: 'Profile and updates',
  },
  x: {
    title: 'Chirp',
    description: 'Posts and headlines',
  },
  bo: {
    title: 'Reporta',
    description: 'Occurrence record',
  },
  settings: {
    title: 'Settings',
    description: 'Device preferences',
  },
};
