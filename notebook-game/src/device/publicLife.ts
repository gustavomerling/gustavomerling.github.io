// People and posts anyone sees on the social networks, on any device of the game.
import type { GhostFaceFriend, GhostFacePost } from '../brands/sites/apps/ghostface/ghostFaceData';
import type { PictaPost, PictaStory } from '../brands/sites/apps/picta/pictaData';
import type { WorknetPerson } from '../brands/sites/apps/worknet/worknetData';

export const LIFE_STORIES: PictaStory[] = [
  { user: 'Selma', gradient: '#16a34a' },
];

export const LIFE_PICTURES: PictaPost[] = [
  { id: 'l-1', user: 'Odete', handle: '@odete', location: 'The kitchen drawer', caption: 'Found it. Under the good scissors, exactly where I said.', likes: 89, comments: [{ user: 'selma', text: 'It is always under the good scissors.' }], gradient: ['#16a34a', '#84cc16'], tag: 'Drawer' },
  { id: 'l-2', user: 'Selma', handle: '@selma.drives', location: 'Bridge, 05:40', caption: 'First ride of the day. Nobody talks at this hour and it is perfect.', likes: 132, comments: [], gradient: ['#f59e0b', '#ec4899'], tag: '05:40' },
];

export const LIFE_WALL: GhostFacePost[] = [
  { id: 'l-w1', author: 'Building group', meta: 'Group post · 212 members', time: '21:14', text: 'The hallway light on the third floor is out again. Someone will come. Someday.', likes: 96, comments: [{ author: 'Odete', text: 'Third time this month.' }] },
  { id: 'l-w2', author: 'Corner Market', meta: 'Public post', time: 'Yesterday', text: 'Ripe bananas at half price until we close.', likes: 41, comments: [] },
];

export const LIFE_FRIENDS: GhostFaceFriend[] = [
  { name: 'Selma', note: 'Driver · 6 mutual friends', handle: '@selma.drives', bio: 'I drive at dawn. I sleep at noon.', location: 'Bus station', friends: '288 friends', gradient: ['#4f46e5', '#1e40af'] },
];

export const LIFE_PEOPLE: WorknetPerson[] = [
  { id: 'l-p1', name: 'Selma Duarte', headline: 'Driver, night and dawn shifts', mutual: '3 mutual connections' },
  { id: 'l-p2', name: 'Rogerio Pires', headline: 'Caretaker who has seen everything', mutual: '5 mutual connections' },
];
