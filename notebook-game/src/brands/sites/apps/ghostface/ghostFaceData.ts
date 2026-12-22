/**
 * Friends feed content for the Glasshouse web app demo: the general
 * social graph (profiles, posts) every other Glasshouse service reads.
 */

export interface GhostFaceComment {
  author: string;
  text: string;
}

export interface GhostFacePost {
  id: string;
  author: string;
  /** Short context line: workplace, group, visibility. */
  meta: string;
  time: string;
  text: string;
  likes: number;
  comments: GhostFaceComment[];
}

export interface GhostFaceFriend {
  name: string;
  note: string;
  handle: string;
  bio: string;
  location: string;
  friends: string;
  /** Cover gradient stops for the profile header. */
  gradient: [string, string];
}

export const GHOSTFACE_FRIENDS: GhostFaceFriend[] = [
  {
    name: 'Marina',
    note: '128 mutual friends · public profile',
    handle: '@marina',
    bio: 'If something happens to me, the signed contract — not the draft. Everything else is in the files.',
    location: 'Palm Street',
    friends: '1,204 friends',
    gradient: ['#4f46e5', '#1e40af'],
  },
  {
    name: 'Odete',
    note: 'Family · profile visible to everyone',
    handle: '@odete',
    bio: 'Family. The key is in the drawer, under the good scissors. Drop by when you can.',
    location: 'Two streets away',
    friends: '412 friends',
    gradient: ['#818cf8', '#38bdf8'],
  },
  {
    name: 'Henrique Salles',
    note: 'Consulting · 12 mutual friends',
    handle: '@henrique.s',
    bio: 'Partner at Salles Consulting. Paper copies exist for a reason. Office, tomorrow morning.',
    location: 'Central Office',
    friends: '936 friends',
    gradient: ['#1e40af', '#0ea5e9'],
  },
  {
    name: 'Clara',
    note: 'Photographer · last seen here yesterday',
    handle: '@clara.view',
    bio: 'Interior photographer. I shoot through glass at noon — everyone can see in, nobody can see out.',
    location: 'Glasshouse studio loft',
    friends: '2,318 friends',
    gradient: ['#38bdf8', '#4f46e5'],
  },
];

/**
 * Strange comments that arrive on the signed-in user's own first (and
 * only) daily post — the house noticed they had disappeared. A few are
 * drawn at random per post, like the algorithm surfacing the corridor.
 */
export const GHOSTFACE_WEIRD_COMMENTS: GhostFaceComment[] = [
  { author: 'Palm Street', text: 'You disappeared. The whole house noticed.' },
  { author: 'Unknown neighbour', text: 'Your profile was seen at 23:41. Nobody says by who.' },
  { author: 'Clara', text: 'Welcome back to the glass. We kept your light on.' },
  { author: 'Building — Palm Street', text: 'Someone asked in the corridor if you still live here.' },
  { author: 'Odete', text: 'You are quiet these days. The drawer misses you.' },
  { author: 'Aunt Vera', text: 'I almost did not recognise your name. It faded a little.' },
  { author: 'Henrique Salles', text: 'Good to see you posting. Tomorrow morning, then — office.' },
  { author: 'Unknown neighbour', text: 'This post is public. Everything here is. Even the silence was.' },
  { author: 'Palm Street', text: 'Your window was lit yesterday. Then it was not. Both were noted.' },
  { author: 'Marina', text: 'There you are. Read the signed one, not the draft.' },
];

/** Authors/groups that surface the strange comments (never the user). */
export function drawWeirdComments(from: GhostFaceComment[] = GHOSTFACE_WEIRD_COMMENTS, count = 3): GhostFaceComment[] {
  const pool = [...from];
  const drawn: GhostFaceComment[] = [];
  while (drawn.length < count && pool.length > 0) {
    const i = Math.floor(Math.random() * pool.length);
    drawn.push(pool.splice(i, 1)[0]);
  }
  return drawn;
}

export const GHOSTFACE_POSTS: GhostFacePost[] = [
  {
    id: 'g1',
    author: 'Marina',
    meta: 'Public post',
    time: '23:41',
    text: 'If something happens to me: the signed contract, not the draft. Everything else is in the files, exactly where I told you.',
    likes: 342,
    comments: [
      { author: 'Odete', text: 'Are you alright? Call me.' },
      { author: 'Henrique Salles', text: 'Happy to discuss the contract in the office.' },
    ],
  },
  {
    id: 'g2',
    author: 'Building — Palm Street',
    meta: 'Group post · 212 members',
    time: '21:14',
    text: 'Corridor light again. Remember: glass doors, glass walls. Nobody can see out, and that is by design.',
    likes: 96,
    comments: [{ author: 'Clara', text: 'Third time this week. The house sees everything except that bulb.' }],
  },
  {
    id: 'g3',
    author: 'Clara',
    meta: 'Shared a Exposure photo',
    time: 'Yesterday',
    text: 'New series up on Exposure. Shot through glass, lit like a house at noon. Filters hiding the truth, as always.',
    likes: 187,
    comments: [],
  },
];
