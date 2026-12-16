// Shared scene and gameplay tunables (see DESIGN.md §7).
// Keep magic numbers here so lighting, camera and physics feel can be tuned in one place.

import type { ChamberBoxKind } from '../chamber/chamber01'

export const GRAVITY: [number, number, number] = [0, -9.81, 0]

export const BACKGROUND_COLOR = '#0b1220'

export const CAMERA = {
  fov: 70,
  near: 0.05,
  far: 120,
  // Temporary eye-level view until the first-person controller (M1.3) owns the camera.
  position: [0.4, 2.7, 6.7] as [number, number, number],
  target: [0.4, 0.3, -1.0] as [number, number, number],
} as const

// Modular lab panel grid shared by every chamber surface.
export const PANEL = {
  size: 2,
  seamWidth: 0.05,
  textureResolution: 256,
  anisotropy: 4,
} as const

export interface PanelStyle {
  color: string
  seamColor: string
  roughness: number
  metalness: number
}

// White/light-grey lab panels with subtle per-surface tints.
export const PANEL_STYLES: Record<ChamberBoxKind, PanelStyle> = {
  floor: {
    color: '#e5ebf1',
    seamColor: '#93a5b8',
    roughness: 0.82,
    metalness: 0.04,
  },
  wall: {
    color: '#eef2f6',
    seamColor: '#a3b2c2',
    roughness: 0.86,
    metalness: 0.03,
  },
  pool: {
    color: '#d7e5f2',
    seamColor: '#7e9ab5',
    roughness: 0.7,
    metalness: 0.06,
  },
  tank: {
    color: '#e8f1f8',
    seamColor: '#9fb9d0',
    roughness: 0.55,
    metalness: 0.05,
  },
  ledge: {
    color: '#e9eef4',
    seamColor: '#8fa3b8',
    roughness: 0.8,
    metalness: 0.04,
  },
}

export const LIGHTS = {
  skyColor: '#e6f2ff',
  groundColor: '#9fb3c8',
  hemisphereIntensity: 1.0,
  keyColor: '#e0f2fe',
  keyIntensity: 1.9,
  keyPosition: [7, 11, 5] as [number, number, number],
  fillColor: '#cfe4ff',
  fillIntensity: 1.2,
  fillPosition: [-6, 9, -5] as [number, number, number],
  accentColor: '#ff8a3d',
  accentIntensity: 11,
  accentDistance: 20,
  accentPosition: [-5.5, 1.8, -3] as [number, number, number],
} as const
