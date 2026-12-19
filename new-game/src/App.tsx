// Telas (menu, jogo, pausa, fim) e ligação entre a interface e a cena. Sem lógica de jogo aqui.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Objective, Snapshot, ToolKind, WorldScene } from './game/config';
import { mountWorld } from './game/scene3d';
import { generateWorld } from './game/world';
import { getLang, setLang, type Lang } from './i18n';
import { randomSeed } from './ui/seed';
import { AchievementModal } from './ui/AchievementModal';
import { EndModal } from './ui/EndModal';
import { HelpModal } from './ui/HelpModal';
import { HumanPanel } from './ui/HumanPanel';
import { MainMenu } from './ui/MainMenu';
import { Objectives } from './ui/Objectives';
import { PauseMenu } from './ui/PauseMenu';
import { Roster } from './ui/Roster';
import { Toasts, type Toast } from './ui/Toasts';
import { Toolbar, TOOLS } from './ui/Toolbar';
import { TopBar } from './ui/TopBar';

type Screen = 'menu' | 'game';

export default function App() {
  const [screen, setScreen] = useState<Screen>('menu');
  const [seed, setSeed] = useState(randomSeed); // mundo novo a cada vez que abre o jogo
  const [gameKey, setGameKey] = useState(0); // muda para recomeçar do zero com a mesma semente
  const [tool, setTool] = useState<ToolKind>('select');
  const [speed, setSpeed] = useState(1);
  const [paused, setPaused] = useState(false);
  const [help, setHelp] = useState(false);
  const [snap, setSnap] = useState<Snapshot | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [endSeen, setEndSeen] = useState({ won: false, lost: false });
  const [lang, setLangState] = useState<Lang>(getLang());
  const changeLang = (l: Lang) => {
    setLang(l);
    setLangState(l);
  };
  /** Conquistas a mostrar (uma por vez, com o jogo pausado) e objetivos já vistos. */
  const [achievements, setAchievements] = useState<Objective[]>([]);
  const doneRef = useRef(new Set<string>());
  const lastSpeed = useRef(1);

  const world = useMemo(() => generateWorld(seed), [seed]);
  const hostRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<WorldScene | null>(null);
  const screenRef = useRef(screen);
  screenRef.current = screen;

  const toast = useCallback((text: string, tone: Toast['tone']) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t.slice(-4), { id, text, tone }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 5000);
  }, []);

  // Monta a cena (mundo novo ou recomeço).
  useEffect(() => {
    if (!hostRef.current) return;
    const scene = mountWorld(hostRef.current, world, {
      onEvent: (text, tone) => {
        if (screenRef.current === 'game') toast(text, tone);
      },
      onSelect: () => {},
      onToolDone: () => setTool('select'),
    });
    scene.setMenu(screenRef.current === 'menu');
    sceneRef.current = scene;
    setSnap(scene.snapshot());
    setEndSeen({ won: false, lost: false });
    doneRef.current = new Set();
    setAchievements([]);
    return () => {
      sceneRef.current = null;
      scene.dispose();
    };
  }, [world, gameKey, toast]);

  // Estado do jogo para a interface, 5 vezes por segundo.
  useEffect(() => {
    const id = setInterval(() => sceneRef.current && setSnap(sceneRef.current.snapshot()), 200);
    return () => clearInterval(id);
  }, []);

  const scene = sceneRef.current;
  // Objetivo novo cumprido: entra na fila de conquistas.
  useEffect(() => {
    if (!snap || screen !== 'game') return;
    const fresh = snap.objectives.filter((o) => o.done && !doneRef.current.has(o.id));
    if (!fresh.length) return;
    for (const o of fresh) doneRef.current.add(o.id);
    setAchievements((q) => [...q, ...fresh]);
  }, [snap, screen]);
  useEffect(() => {
    if (speed > 0) lastSpeed.current = speed;
  }, [speed]);

  const achievement = screen === 'game' ? achievements[0] : undefined;
  const effectiveSpeed = paused || help || achievement || screen === 'menu' ? 0 : speed;
  useEffect(() => sceneRef.current?.setSpeed(effectiveSpeed), [effectiveSpeed, gameKey, world]);
  useEffect(() => sceneRef.current?.setTool(tool), [tool, gameKey, world]);
  useEffect(() => sceneRef.current?.setMenu(screen === 'menu'), [screen, gameKey, world]);

  const startGame = (s: string) => {
    setSeed(s);
    setGameKey((k) => k + 1);
    setTool('select');
    setSpeed(1);
    setPaused(false);
    setToasts([]);
    setScreen('game');
  };
  const toMenu = () => {
    setPaused(false);
    setGameKey((k) => k + 1);
    setScreen('menu');
  };

  // Atalhos: Esc pausa, espaço pausa/continua, 1-7 ferramentas.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (screen !== 'game' || document.activeElement instanceof HTMLInputElement) return;
      if (achievement) {
        if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setAchievements((q) => q.slice(1));
        }
        return;
      }
      if (e.key === 'Escape') {
        if (help) setHelp(false);
        else if (tool !== 'select') setTool('select');
        else setPaused((p) => !p);
      } else if (e.key === ' ') {
        e.preventDefault();
        setSpeed((s) => (s === 0 ? lastSpeed.current : 0));
      } else {
        const t = TOOLS.find((x) => x.key === e.key);
        if (t) setTool(t.id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [screen, help, tool, achievement]);

  const selected = snap?.humans.find((h) => h.id === snap.selected) ?? null;
  const showEnd = snap && screen === 'game' && ((snap.won && !endSeen.won) || (snap.lost && !endSeen.lost));

  return (
    <div className={`app tool-${tool}`}>
      <div ref={hostRef} className="stage" />

      {screen === 'menu' && <MainMenu seed={seed} lang={lang} onLang={changeLang} onStart={startGame} onHelp={() => setHelp(true)} />}

      {screen === 'game' && snap && (
        <>
          <TopBar
            snap={snap}
            speed={speed}
            onSpeed={setSpeed}
            onRotate={(dir) => scene?.rotateCamera(dir)}
            onHouseView={(m) => scene?.setHouseView(m)}
            onMenu={() => setPaused(true)}
            onHelp={() => setHelp(true)}
          />
          <Roster humans={snap.humans} selected={snap.selected} onSelect={(id) => scene?.select(id)} />
          <Objectives objectives={snap.objectives} />
          {selected && (
            <HumanPanel
              human={selected}
              following={snap.following}
              onFollow={(on) => scene?.setFollow(on)}
              onClose={() => scene?.select(null)}
            />
          )}
          <Toolbar tool={tool} onTool={setTool} />
          <Toasts toasts={toasts} />
        </>
      )}

      {paused && screen === 'game' && (
        <PauseMenu
          seed={seed}
          lang={lang}
          onLang={changeLang}
          onResume={() => setPaused(false)}
          onRestart={() => startGame(seed)}
          onMenu={toMenu}
          onHelp={() => setHelp(true)}
        />
      )}
      {showEnd && (
        <EndModal
          won={snap.won && !endSeen.won}
          day={snap.day}
          onContinue={() => setEndSeen({ won: snap.won, lost: snap.lost })}
          onRestart={() => startGame(seed)}
          onMenu={toMenu}
        />
      )}
      {achievement && snap && !showEnd && (
        <AchievementModal
          objective={achievement}
          done={snap.objectives.filter((o) => o.done).length}
          total={snap.objectives.length}
          onClose={() => setAchievements((q) => q.slice(1))}
        />
      )}
      {help && <HelpModal onClose={() => setHelp(false)} />}
    </div>
  );
}
