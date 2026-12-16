// Shared scene and gameplay tunables (see DESIGN.md §7).
// Keep magic numbers here so lighting, camera and physics feel can be tuned in one place.

export const GRAVITY: [number, number, number] = [0, -9.81, 0]

export const BACKGROUND_COLOR = '#0b1220'

export const CAMERA = {
  fov: 60,
  near: 0.05,
  far: 120,
  // Temporary eye-level view until the first-person controller (M1.3) owns the camera.
  position: [0, 1.7, 6.5] as [number, number, number],
  target: [0, 0.4, 0] as [number, number, number],
} as const

export const FLOOR = {
  width: 40,
  depth: 40,
  thickness: 0.5,
  // Modular lab floor panels: 2 m tiles with a thin seam between them.
  panelSize: 2,
  seamWidth: 0.05,
  color: '#e5ebf1',
  seamColor: '#93a5b8',
  roughness: 0.82,
  metalness: 0.04,
} as const

export const LIGHTS = {
  skyColor: '#dbeafe',
  groundColor: '#1e293b',
  hemisphereIntensity: 0.65,
  keyColor: '#e0f2fe',
  keyIntensity: 2.4,
  keyPosition: [7, 11, 5] as [number, number, number],
  accentColor: '#ff8a3d',
  accentIntensity: 28,
  accentDistance: 20,
  accentPosition: [-5.5, 1.8, -3] as [number, number, number],
} as const
