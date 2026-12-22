import { useMemo, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ASSETS, type AssetDef } from './threeDCatalog';
import { AssetScene } from './AssetScene';
import { CharacterScene } from './CharacterScene';
import { CharacterPanel } from './CharacterPanel';
import { CHARACTERS } from '../character/characters';
import { Animator } from '../character/animator';
import type { ClipId } from '../character/types';
import './threeD.css';

type Selection = { kind: 'asset' | 'character'; id: string } | null;

export function ThreeDPage() {
  const [sel, setSel] = useState<Selection>(null);
  const [base, setBase] = useState<ClipId>('idle');
  const [overlay, setOverlay] = useState<ClipId | null>(null);
  const [showSkin, setShowSkin] = useState(true);
  const [showColliders, setShowColliders] = useState(false);
  const animator = useMemo(() => new Animator(), []);

  const asset = sel?.kind === 'asset' ? ASSETS.find((a) => a.id === sel.id) ?? null : null;
  const character = sel?.kind === 'character' ? CHARACTERS.find((c) => c.id === sel.id) ?? null : null;
  const groups: AssetDef['group'][] = ['furniture', 'street', 'items'];
  const pressed = (kind: 'asset' | 'character', id: string) => sel?.kind === kind && sel.id === id;

  const pickBase = (id: ClipId) => {
    animator.setBase(id);
    setBase(id);
  };
  const toggleOverlay = (id: ClipId) => {
    const next = overlay === id ? null : id;
    animator.setOverlay(next);
    setOverlay(next);
  };

  return (
    <div className="three-d-page">
      <aside>
        <h2>Game 3D Assets</h2>
        <nav>
          <section className="three-d-group">
            <h3>characters</h3>
            {CHARACTERS.map((c) => (
              <button key={c.id} className="plan-btn" onClick={() => setSel({ kind: 'character', id: c.id })} aria-pressed={pressed('character', c.id)}>
                {c.label}
              </button>
            ))}
          </section>
          {groups.map((g) => (
            <section key={g} className="three-d-group">
              <h3>{g}</h3>
              {ASSETS.filter((a) => a.group === g).map((a) => (
                <button key={a.id} className="plan-btn" onClick={() => setSel({ kind: 'asset', id: a.id })} aria-pressed={pressed('asset', a.id)}>
                  {a.label}
                </button>
              ))}
            </section>
          ))}
        </nav>
        {character && (
          <CharacterPanel
            base={base}
            overlay={overlay}
            showSkin={showSkin}
            showColliders={showColliders}
            onBase={pickBase}
            onOverlay={toggleOverlay}
            onShot={(id) => animator.play(id)}
            onSkin={() => setShowSkin((v) => !v)}
            onColliders={() => setShowColliders((v) => !v)}
          />
        )}
      </aside>

      <main>
        {asset || character ? (
          <>
            <div className="three-d-viewer">
              <Canvas camera={{ fov: 45, near: 0.02, far: 200 }} dpr={[1, 2]} shadows>
                {asset && <AssetScene def={asset} />}
                {character && <CharacterScene def={character} animator={animator} showSkin={showSkin} showColliders={showColliders} />}
              </Canvas>
            </div>
            <p className="three-d-caption">{(asset ?? character)!.label} — drag to rotate, mouse wheel to zoom</p>
          </>
        ) : (
          <p>Select an asset above to view it in 3D.</p>
        )}
      </main>
    </div>
  );
}
