/** Shared palettes for people, avatars and scenes. */

export const SKINS = ['#f7dcc0', '#f2c9a0', '#e8b88e', '#e0ac7e', '#c68863', '#a8714c', '#8a5a3c', '#6b4430'];
export const HAIRS = ['#1b1512', '#2a1c14', '#3b2416', '#6b4226', '#8a5a32', '#a8763e', '#d9b06a', '#b5442e'];
export const HAIRS_OLD = ['#8b8b8b', '#a8a8a4', '#c8c6c0', '#e8e4dc'];
export const HAIRS_DYED = ['#c25a9a', '#4a6fc2', '#5aa88a', '#8a4ac2'];
export const SHIRTS = ['#3f6fb5', '#b5483f', '#4f8a5b', '#7a5aa6', '#c9963c', '#3c3f4a', '#d9d4c7', '#2f8f9a', '#a84a6a', '#5a6a3a', '#e8e4da', '#1f2a3a'];
export const PANTS = ['#2b3242', '#3b3b3b', '#5a4a3a', '#394b5c', '#6b6b6b', '#4a5a7a', '#7a6a52'];
export const SHOES = ['#1f1b18', '#3a2a1e', '#e8e4dc', '#5a3a26', '#2a2a32'];
export const EYES = ['#3a2a1c', '#2a1c12', '#3b5f8a', '#3f6b4a', '#555555', '#6b4a2a'];
export const FRAMES = ['#2a2a2e', '#5a3a26', '#8a1f2a', '#c9a45a', '#3a4a6a'];
export const BACKS = ['#cfd8dc', '#e6d8b8', '#b9c6a8', '#d8b9c0', '#a9b8d8', '#e8c9a0', '#c9b8d8', '#b8d8d0'];

export const SKIES = [
  { top: '#4f8fc9', bot: '#b9dcf0', sun: '#fff2b0' },
  { top: '#e07a4a', bot: '#f7d38a', sun: '#ffe9b8' },
  { top: '#1f2b4d', bot: '#4a5a86', sun: '#e8ecf5' },
];

export type Sky = (typeof SKIES)[number];
