/**
 * Posts timeline content for the Glasshouse web app demo: short public
 * posts from the same small cast every Glasshouse service shares.
 */

export interface ChirpPost {
  id: string;
  author: string;
  handle: string;
  time: string;
  text: string;
  replies: number;
  rechirps: number;
  likes: number;
}

export const CHIRP_LIMIT = 280;

export const CHIRP_POSTS: ChirpPost[] = [
  {
    id: 'c1',
    author: 'Marina',
    handle: '@marina',
    time: '23:41',
    text: 'If something happens to me, the signed contract. Not the draft. Start there.',
    replies: 48,
    rechirps: 312,
    likes: 904,
  },
  {
    id: 'c2',
    author: 'Henrique Salles',
    handle: '@henrique.s',
    time: '18:07',
    text: 'Paper copies exist for a reason. Office, tomorrow morning, bring yours.',
    replies: 12,
    rechirps: 40,
    likes: 211,
  },
  {
    id: 'c3',
    author: 'Clara',
    handle: '@clara.view',
    time: '16:20',
    text: 'Shot through glass all morning. Everyone can see in. Nobody can see out. Perfect light.',
    replies: 23,
    rechirps: 87,
    likes: 402,
  },
  {
    id: 'c4',
    author: 'Palm Street',
    handle: '@palmstreet',
    time: '21:14',
    text: 'Corridor light out again. The house sees everything except that bulb.',
    replies: 9,
    rechirps: 15,
    likes: 98,
  },
];
