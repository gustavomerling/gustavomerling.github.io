import type { MouseEvent } from 'react';
import { FOVS, PRESETS, presetOf, RESOLUTIONS, type GraphicsPreset, type ShadowLevel } from '../../game/graphics';
import { useGame } from '../../game/store';
import { OptionRow } from './OptionRow';

const PRESET_OPTIONS: { value: GraphicsPreset; label: string }[] = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];
const SHADOW_OPTIONS: { value: ShadowLevel; label: string }[] = [
  { value: 'off', label: 'Off' },
  { value: 'low', label: 'Low' },
  { value: 'high', label: 'High' },
];
const SWITCH = [
  { value: false, label: 'Off' },
  { value: true, label: 'On' },
];

// Graphics options, over the main menu or the paused game. Everything applies at once and stays saved.
export function GraphicsScreen() {
  const graphics = useGame((s) => s.graphics);
  const setGraphics = useGame((s) => s.setGraphics);
  const close = useGame((s) => s.closeGraphics);
  const playing = useGame((s) => s.playing);

  return (
    <div className="menu-screen">
      <h2 className="menu-subtitle">Graphics</h2>
      <div className="option-list">
        <OptionRow label="Quality" value={presetOf(graphics)} options={PRESET_OPTIONS} onChange={(id) => setGraphics(PRESETS[id])} />
        <OptionRow
          label="Resolution"
          value={graphics.resolution}
          options={RESOLUTIONS.map((r) => ({ value: r as number, label: `${r * 100}%` }))}
          onChange={(resolution) => setGraphics({ resolution })}
        />
        <OptionRow label="Shadows" hint="What weighs the most" value={graphics.shadows} options={SHADOW_OPTIONS} onChange={(shadows) => setGraphics({ shadows })} />
        <OptionRow label="VHS effects" hint="Grain, scanlines and vignette" value={graphics.vhs} options={SWITCH} onChange={(vhs) => setGraphics({ vhs })} />
        <OptionRow label="Mirror reflections" value={graphics.mirrors} options={SWITCH} onChange={(mirrors) => setGraphics({ mirrors })} />
        <OptionRow
          label="Field of view"
          value={graphics.fov}
          options={FOVS.map((f) => ({ value: f as number, label: `${f}°` }))}
          onChange={(fov) => setGraphics({ fov })}
        />
      </div>
      <button
        className="menu-btn-back"
        onClick={(e: MouseEvent) => {
          // Back to the pause screen, not straight into the game.
          e.stopPropagation();
          close();
        }}
      >
        {playing ? 'Back to the game' : 'Back'}
      </button>
    </div>
  );
}
