/**
 * Exposure feed content for the Glasshouse web app demo. Photos are gradient
 * panels (no image assets in the brands layer, same as Gallery thumbs);
 * the two-stop gradient per post stands in for the picture.
 */

export interface PictaComment {
  user: string;
  text: string;
}

export interface PictaPost {
  id: string;
  user: string;
  handle: string;
  location: string;
  caption: string;
  likes: number;
  comments: PictaComment[];
  /** Gradient stops standing in for the photograph. */
  gradient: [string, string];
  /** Small label drawn on the photo panel, like a place tag. */
  tag: string;
}

export interface PictaStory {
  user: string;
  gradient: string;
}

export const PICTA_STORIES: PictaStory[] = [
  { user: 'Marina', gradient: '#d946ef' },
  { user: 'Odete', gradient: '#f59e0b' },
  { user: 'Henrique Salles', gradient: '#2563eb' },
  { user: 'Clara', gradient: '#16a34a' },
  { user: 'Building', gradient: '#0ea5e9' },
];

export const PICTA_POSTS: PictaPost[] = [
  {
    id: 'p1',
    user: 'Marina',
    handle: '@marina',
    location: 'Palm Street, corridor',
    caption: 'The light in this corridor at 23:41. Worth seeing. Everyone can.',
    likes: 241,
    comments: [
      { user: 'odete', text: 'Beautiful. I can almost hear the elevator.' },
      { user: 'henrique.s', text: 'Bring the paper copy next time you photograph it.' },
    ],
    gradient: ['#d946ef', '#86198f'],
    tag: '23:41',
  },
  {
    id: 'p2',
    user: 'Clara',
    handle: '@clara.view',
    location: 'Glasshouse studio loft',
    caption: 'New shoot through the glass. Nothing private, everything lit.',
    likes: 118,
    comments: [{ user: 'marina', text: 'The reflections are doing all the work.' }],
    gradient: ['#f59e0b', '#ec4899'],
    tag: 'Studio',
  },
  {
    id: 'p3',
    user: 'Odete',
    handle: '@odete',
    location: 'The kitchen drawer',
    caption: 'Found it. Under the good scissors, exactly where I said.',
    likes: 89,
    comments: [{ user: 'clara.view', text: 'Under the good scissors is a whole philosophy.' }],
    gradient: ['#16a34a', '#84cc16'],
    tag: 'Drawer',
  },
  {
    id: 'p4',
    user: 'Henrique Salles',
    handle: '@henrique.s',
    location: 'Central Office',
    caption: 'Contracts, signed version. Paper survives every filter.',
    likes: 57,
    comments: [],
    gradient: ['#2563eb', '#1e3a8a'],
    tag: 'Signed',
  },
];
