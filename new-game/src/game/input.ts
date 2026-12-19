// Entrada do jogador: arrastar/zoom (OrbitControls sem rotação livre), ferramentas da barra, clique no humano,
// teclado (WASD/setas, Q/E gira a câmera 90°, V troca o modo da casa), câmera que segue o humano e câmera passeando no menu.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { ToolKind, WorldOptions } from './config';
import type { Ctx } from './ctx';
import { azOf, type Screen } from './render/camera';
import type { Simulation } from './sim/simulation';
import { idx } from './world';
import { tr } from '../i18n';

interface InputDeps {
  ctx: Ctx;
  camera: THREE.OrthographicCamera;
  canvas: HTMLCanvasElement;
  screen: Screen;
  sim: Simulation;
  opts: WorldOptions;
  /** Objetos para achar a célula sob o ponteiro (terreno instanciado e a base). */
  terrain: THREE.InstancedMesh;
  floor: THREE.Mesh;
  /** Copa e tronco (para marcar árvore clicando nela). */
  treeMeshes: THREE.Object3D[];
  treeOwner(mesh: THREE.Object3D, instance: number): number;
  setHover(c: number, valid: boolean, size?: number): void;
  /** Tecla V: alterna casa completa / casa de boneca. */
  toggleHouseView(): void;
}

export function createInput(d: InputDeps) {
  const { ctx, camera, canvas, screen, sim, opts } = d;
  const { n, half, cols } = ctx;
  const st = sim.st;
  const controls = new OrbitControls(camera, canvas);
  controls.enableRotate = false;
  controls.screenSpacePanning = true;
  controls.zoomToCursor = true;
  controls.minZoom = 0.4;
  controls.maxZoom = 4;
  /** Ângulo da câmera (k·90°, k inteiro sem limite) e azimute atual (anima até o do ângulo). */
  let angle = 0;
  let az = azOf(0);
  /** Gira o mundo 90° na tela (+1 = sentido horário): a câmera anda ao contrário em volta do alvo. */
  const rotate = (dir: number) => {
    angle -= dir;
  };

  let tool: ToolKind = 'select';
  let menu = false;
  let selected: number | null = null;
  let following = false;
  controls.addEventListener('start', () => (following = false));

  // --- Ponteiro → célula, árvore, humano ---
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const aim = (x: number, y: number) => {
    const r = canvas.getBoundingClientRect();
    ndc.set(((x - r.left) / r.width) * 2 - 1, -((y - r.top) / r.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
  };
  const cellAt = (x: number, y: number): number => {
    aim(x, y);
    const hit = raycaster.intersectObjects([d.terrain, d.floor], false)[0];
    if (!hit) return -1;
    if (hit.object === d.terrain && hit.instanceId !== undefined) return hit.instanceId;
    return idx(Math.min(n - 1, Math.max(0, Math.floor(hit.point.x + half))), Math.min(n - 1, Math.max(0, Math.floor(hit.point.z + half))));
  };
  const treeAt = (x: number, y: number): number => {
    aim(x, y);
    const hit = raycaster.intersectObjects([...d.treeMeshes, d.terrain], false)[0];
    if (!hit || hit.instanceId === undefined) return -1;
    const c = hit.object === d.terrain ? hit.instanceId : d.treeOwner(hit.object, hit.instanceId);
    return c >= 0 && st.solidTree(c) ? c : -1;
  };
  const v = new THREE.Vector3();
  /** Humano mais perto do ponteiro na tela (até 30 px). */
  const humanAt = (x: number, y: number): number | null => {
    const r = canvas.getBoundingClientRect();
    let best: number | null = null;
    let bestD = 30;
    for (const h of st.humans) {
      v.copy(h.m.group.position);
      v.y += 0.9;
      v.project(camera);
      const dd = Math.hypot(((v.x + 1) / 2) * r.width + r.left - x, ((1 - v.y) / 2) * r.height + r.top - y);
      if (dd < bestD) {
        bestD = dd;
        best = h.id;
      }
    }
    return best;
  };

  // --- Ferramentas ---
  const validFor = (c: number): boolean => {
    switch (tool) {
      case 'human':
        return st.canSpawn(c);
      case 'chop':
        return st.solidTree(c);
      case 'mine':
        return st.isRock(c);
      case 'path':
        return (st.pathOk(c) && cols[c].ground !== 'path') || st.bridgeOk(c);
      case 'torch':
        return st.torchOk(c);
      case 'farm':
        return st.tillOk(c);
      case 'pen':
        return !!sim.pens.fits(c);
      case 'level':
        return st.levelOk(c) && (levelTarget < 0 || cols[c].h !== levelTarget);
      case 'storey': {
        const H = sim.storeys.houseAt(c);
        return !!H && !sim.storeys.why(H);
      }
      case 'erase':
        return st.pathMarks.has(c) || st.torchMarks.has(c) || st.mineMarks.has(c) || st.chopMarks.has(c) || st.farmMarks.has(c) || st.levelMarks.has(c) || !!st.penCells[c];
      default:
        return false;
    }
  };
  /** Nivelar: altura da célula onde o arraste começou. */
  let levelTarget = -1;
  const hover = (c: number) => d.setHover(menu || tool === 'select' ? -1 : c, c >= 0 && validFor(c), tool === 'pen' ? 5 : 1);
  function apply(c: number, toggle: boolean) {
    if (c < 0) return;
    if (tool === 'path') {
      if (validFor(c) && !st.pathMarks.has(c)) st.pathMarks.add(c);
    } else if (tool === 'farm') {
      if (validFor(c)) st.farmMarks.add(c);
    } else if (tool === 'level') {
      if (levelTarget >= 0 && st.levelOk(c)) sim.terra.mark(c, levelTarget);
    } else if (tool === 'storey') {
      const H = sim.storeys.houseAt(c);
      if (!H) ctx.event(tr('Clique numa casa pronta para subir um andar.', 'Click a finished house to add a floor.'), 'bad');
      else sim.storeys.order(H);
    } else if (tool === 'pen') {
      if (!sim.pens.place(c)) ctx.event(tr('O cercado (5×5) precisa de chão livre e quase plano.', 'The pen (5×5) needs clear, nearly flat ground.'), 'bad');
    } else if (tool === 'erase') {
      for (const s of [st.pathMarks, st.torchMarks, st.mineMarks, st.chopMarks, st.farmMarks]) s.delete(c);
      st.levelMarks.delete(c);
      sim.pens.remove(c);
    } else if (tool === 'chop' || tool === 'mine' || tool === 'torch') {
      const set = tool === 'chop' ? st.chopMarks : tool === 'mine' ? st.mineMarks : st.torchMarks;
      if (set.has(c) && toggle) set.delete(c);
      else if (validFor(c)) set.add(c);
    }
    st.marksVersion++;
  }
  /** Pinta a linha entre duas células (arrastar rápido não pula células). */
  function paintLine(a: number, b: number) {
    let x0 = a % n;
    let y0 = (a / n) | 0;
    const x1 = b % n;
    const y1 = (b / n) | 0;
    const dx = Math.abs(x1 - x0);
    const dy = -Math.abs(y1 - y0);
    const sx = x0 < x1 ? 1 : -1;
    const sy = y0 < y1 ? 1 : -1;
    let err = dx + dy;
    for (let guard = 0; guard < 400; guard++) {
      apply(idx(x0, y0), false);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * err;
      if (e2 >= dy) {
        err += dy;
        x0 += sx;
      }
      if (e2 <= dx) {
        err += dx;
        y0 += sy;
      }
    }
  }
  const painter = () => tool === 'path' || tool === 'erase' || tool === 'farm' || tool === 'level';

  let downX = 0;
  let downY = 0;
  let painting = false;
  let lastPaint = -1;
  const onDown = (e: PointerEvent) => {
    downX = e.clientX;
    downY = e.clientY;
    if (menu || e.button !== 0 || !painter()) return;
    painting = true;
    lastPaint = cellAt(e.clientX, e.clientY);
    levelTarget = tool === 'level' && lastPaint >= 0 ? cols[lastPaint].h : -1;
    apply(lastPaint, false);
  };
  const onMove = (e: PointerEvent) => {
    if (menu) return;
    const c = cellAt(e.clientX, e.clientY);
    hover(c);
    if (painting && c >= 0 && c !== lastPaint) {
      if (lastPaint >= 0) paintLine(lastPaint, c);
      else apply(c, false);
      lastPaint = c;
    }
  };
  const onLeave = () => d.setHover(-1, false);
  const onUp = (e: PointerEvent) => {
    const wasPainting = painting;
    painting = false;
    levelTarget = -1;
    if (menu || e.button !== 0 || wasPainting || Math.hypot(e.clientX - downX, e.clientY - downY) > 5) return; // arraste não é clique
    if (tool === 'select') {
      selected = humanAt(e.clientX, e.clientY);
      if (selected === null) following = false;
      opts.onSelect(selected);
    } else if (tool === 'human') {
      const c = cellAt(e.clientX, e.clientY);
      if (c < 0 || !st.canSpawn(c)) return;
      if (st.aliveCount() >= st.popCap()) {
        ctx.event(tr(`Limite de ${st.popCap()} humanos. Termine uma casa para caber mais 2.`, `Limit of ${st.popCap()} humans. Finish a house to fit 2 more.`), 'bad');
        return;
      }
      sim.spawn(c);
      opts.onToolDone();
    } else if (tool === 'chop') apply(treeAt(e.clientX, e.clientY), true);
    else apply(cellAt(e.clientX, e.clientY), true);
  };
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerleave', onLeave);
  canvas.addEventListener('pointerup', onUp);

  // --- Teclado ---
  const keys = new Set<string>();
  const typing = () => document.activeElement instanceof HTMLInputElement;
  const onKeyDown = (e: KeyboardEvent) => {
    if (typing()) return;
    const key = e.key.toLowerCase();
    keys.add(key);
    if (menu || e.repeat) return;
    if (key === 'q') rotate(-1);
    else if (key === 'e') rotate(1);
    else if (key === 'v') d.toggleHouseView();
  };
  const onKeyUp = (e: KeyboardEvent) => keys.delete(e.key.toLowerCase());
  const onBlur = () => keys.clear();
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', onBlur);

  const move = new THREE.Vector3();
  const follow = new THREE.Vector3();
  function shift(dx: number, dz: number) {
    controls.target.x += dx;
    controls.target.z += dz;
    camera.position.x += dx;
    camera.position.z += dz;
  }

  return {
    controls,
    get selected() {
      return selected;
    },
    get following() {
      return following;
    },
    setTool(t: ToolKind) {
      tool = t;
      painting = false;
      // Ferramentas de pintar usam o botão esquerdo; arrastar fica no direito.
      controls.mouseButtons = { LEFT: painter() ? null : THREE.MOUSE.PAN, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.PAN };
      d.setHover(-1, false);
    },
    setMenu(on: boolean) {
      menu = on;
      controls.enabled = !on;
      d.setHover(-1, false);
      if (on) {
        selected = null;
        following = false;
      }
    },
    select(id: number | null) {
      selected = id;
      if (id === null) following = false;
    },
    setFollow(on: boolean) {
      following = on && selected !== null;
    },
    rotate,
    /** Ângulo atual (0 a 3). */
    get angle() {
      return ((angle % 4) + 4) % 4;
    },
    /** Move a câmera: menu (passeio), teclado ou seguindo o humano. Mantém dentro do mapa. */
    update(realDt: number) {
      if (menu) {
        const a = performance.now() / 20000;
        controls.target.set(Math.cos(a) * 14, 0, Math.sin(a) * 14);
        screen.aim(controls.target, az);
        return;
      }
      move.set(0, 0, 0);
      if (keys.has('w') || keys.has('arrowup')) move.add(screen.groundUp);
      if (keys.has('s') || keys.has('arrowdown')) move.sub(screen.groundUp);
      if (keys.has('d') || keys.has('arrowright')) move.add(screen.groundRight);
      if (keys.has('a') || keys.has('arrowleft')) move.sub(screen.groundRight);
      if (move.lengthSq()) {
        following = false;
        move.normalize().multiplyScalar((30 * realDt) / camera.zoom);
        shift(move.x, move.z);
      } else if (following && selected !== null) {
        const h = st.humans.find((q) => q.id === selected);
        if (h) {
          follow.copy(h.m.group.position).sub(controls.target).multiplyScalar(Math.min(1, realDt * 4));
          controls.target.y += follow.y;
          camera.position.y += follow.y;
          shift(follow.x, follow.z);
        }
      }
      const lim = half + 5;
      shift(THREE.MathUtils.clamp(controls.target.x, -lim, lim) - controls.target.x, THREE.MathUtils.clamp(controls.target.z, -lim, lim) - controls.target.z);
      // Giro animado em volta do alvo (a posição sai sempre do alvo + ângulo).
      const goal = azOf(angle);
      az = Math.abs(goal - az) < 0.002 ? goal : az + (goal - az) * Math.min(1, realDt * 10);
      screen.aim(controls.target, az);
    },
    dispose() {
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('pointerup', onUp);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
      controls.dispose();
    },
  };
}
