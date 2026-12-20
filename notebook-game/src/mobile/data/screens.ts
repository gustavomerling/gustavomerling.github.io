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
    title: 'Messages',
    description: 'WhatsApp and conversations',
  },
  mail: {
    title: 'Email',
    description: 'Inbox',
  },
  browser: {
    title: 'Browser',
    description: 'Sites and search',
  },
  maps: {
    title: 'Maps',
    description: 'Locations and routes',
  },
  photos: {
    title: 'Photos',
    description: 'Gallery',
  },
  calendar: {
    title: 'Calendar',
    description: 'Events and appointments',
  },
  bank: {
    title: 'Bank',
    description: 'Account and transfers',
  },
  rides: {
    title: 'Rides',
    description: 'Trip history',
  },
  instagram: {
    title: 'Instagram',
    description: 'Profile and posts',
  },
  facebook: {
    title: 'Facebook',
    description: 'Profile and updates',
  },
  x: {
    title: 'X / Twitter',
    description: 'Posts and headlines',
  },
  bo: {
    title: 'Police report',
    description: 'Occurrence record',
  },
  settings: {
    title: 'Settings',
    description: 'Device preferences',
  },
};
