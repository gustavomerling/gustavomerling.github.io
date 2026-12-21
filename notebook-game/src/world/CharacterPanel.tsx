import { Bone, Eye, EyeOff, Play } from 'lucide-react';
import { CLIPS, CLIP_IDS } from '../character/clips';
import type { ClipId } from '../character/types';

type Props = {
  base: ClipId;
  overlay: ClipId | null;
  showSkin: boolean;
  showColliders: boolean;
  onBase: (id: ClipId) => void;
  onOverlay: (id: ClipId) => void;
  onShot: (id: ClipId) => void;
  onSkin: () => void;
  onColliders: () => void;
};

// /3d side controls for a character: clips (base, overlay, one-shot) and debug toggles.
export function CharacterPanel(p: Props) {
  const clips = CLIP_IDS.map((id) => CLIPS[id]);
  return (
    <div className="three-d-panel">
      <h3>Body</h3>
      <div className="three-d-row">
        <button onClick={p.onSkin} aria-pressed={p.showSkin}>
          {p.showSkin ? <Eye size={14} /> : <EyeOff size={14} />} Skin
        </button>
        <button onClick={p.onColliders} aria-pressed={p.showColliders}>
          <Bone size={14} /> Colliders
        </button>
      </div>
      <h3>Base</h3>
      <div className="three-d-row">
        {clips.filter((c) => c.layer === 'base').map((c) => (
          <button key={c.id} onClick={() => p.onBase(c.id)} aria-pressed={p.base === c.id}>
            {c.label}
          </button>
        ))}
      </div>
      <h3>Overlay</h3>
      <div className="three-d-row">
        {clips.filter((c) => c.layer === 'overlay').map((c) =>
          c.duration ? (
            <button key={c.id} onClick={() => p.onShot(c.id)}>
              <Play size={14} /> {c.label}
            </button>
          ) : (
            <button key={c.id} onClick={() => p.onOverlay(c.id)} aria-pressed={p.overlay === c.id}>
              {c.label}
            </button>
          ),
        )}
      </div>
    </div>
  );
}
