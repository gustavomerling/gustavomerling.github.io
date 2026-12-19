import { Vector3, type Intersection, type Object3D } from 'three';
import { useGame } from '../game/store';
import type { ItemId } from '../game/slices/items';
import { findInteractable } from './registry';

export type Action = { label: string; run: () => void } | null;

const normal = new Vector3();
const dir = new Vector3();

const PUT_LABEL: Record<ItemId, string> = {
  box: 'Colocar a caixa',
  note: 'Deixar o bilhete',
  coffee: 'Colocar o café',
  food: 'Colocar o iFood',
};

function ignored(o: Object3D | null): boolean {
  for (; o; o = o.parent) if (o.userData.noRay) return true;
  return false;
}

export function firstHit(hits: Intersection[]) {
  return hits.find((h) => !ignored(h.object));
}

/** O que o E faz agora: usar o objeto mirado, tomar o café, ou pôr o item da mão na superfície (ou parede, o bilhete). */
export function decide(hit: Intersection | undefined, camera: Object3D): Action {
  const s = useGame.getState();
  if (s.held === 'coffee') return { label: 'Tomar o café', run: s.drinkCoffee };
  if (!hit) return null;
  const it = findInteractable(hit.object);
  const label = it?.label();
  if (it && label) return { label, run: it.use };
  const held = s.held;
  if (!held || !hit.face) return null;
  normal.copy(hit.face.normal).transformDirection(hit.object.matrixWorld);
  const p = hit.point;
  if (normal.y > 0.7) {
    camera.getWorldDirection(dir);
    const yaw = Math.atan2(-dir.x, -dir.z);
    const pos: [number, number, number] = [p.x, p.y + 0.001, p.z];
    return { label: PUT_LABEL[held], run: () => s.place(pos, yaw) };
  }
  if (held === 'note' && Math.abs(normal.y) < 0.3) {
    const n = new Vector3(normal.x, 0, normal.z).normalize();
    const pos: [number, number, number] = [p.x + n.x * 0.003, p.y, p.z + n.z * 0.003];
    return { label: 'Grudar o bilhete', run: () => s.place(pos, 0, [n.x, n.z]) };
  }
  return null;
}
