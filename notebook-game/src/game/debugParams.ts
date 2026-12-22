// URL parameters for prints and tests: ?spawn=room|corridor|lobby&pos=x,y,z&yaw=90&pitch=-10&shot=1&devmode=1
export type SpawnId = 'room' | 'corridor' | 'lobby';

const params = new URLSearchParams(window.location.search);

export const SPAWNS: Record<SpawnId, { pos: [number, number, number]; yaw: number }> = {
  room: { pos: [3.7, 9, -2.4], yaw: 30 },
  corridor: { pos: [3, 9, 1], yaw: -90 },
  lobby: { pos: [9, 0, 2.5], yaw: -90 },
};

const spawnId = (params.get('spawn') as SpawnId) || 'room';
const spawn = SPAWNS[spawnId] ?? SPAWNS.room;

const pos = params.get('pos')?.split(',').map(Number);

export const debugParams = {
  spawn: (pos?.length === 3 ? pos : spawn.pos) as [number, number, number],
  // The URL chose where to start.
  placed: params.has('pos') || params.has('spawn'),
  yawDeg: params.has('yaw') ? Number(params.get('yaw')) : spawn.yaw,
  pitchDeg: Number(params.get('pitch') ?? 0),
  shot: params.has('shot'),
  devmode: params.has('devmode'),
};
