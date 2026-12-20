import { useState, useRef } from 'react';
import { StatusBar } from './components/StatusBar';
import { LockScreen } from './components/LockScreen';
import { HomeScreen } from './components/HomeScreen';
import { AppFrame } from './components/AppFrame';
import { AppSwitcher } from './components/AppSwitcher';
import { NotificationCenter } from './components/NotificationCenter';
import { ControlCenter } from './components/ControlCenter';
import { HomeIndicator } from './components/HomeIndicator';
import { AppView } from './AppView';
import { type MobileAppId } from './data/apps';

interface Notification {
  id: string;
  app: string;
  title: string;
  body: string;
  time: string;
}

const INITIAL_NOTIFICATIONS: Notification[] = [
  { id: 'n1', app: 'Mensagens', title: 'Marina', body: 'Não aguento mais. Descobri quem é.', time: '23:14' },
  { id: 'n2', app: 'Banco', title: 'PIX realizado', body: 'R$ 15.400,00 para Henrique Salles.', time: '18:07' },
  { id: 'n3', app: 'Corridas', title: 'Viagem concluída', body: 'Aeroporto → Terminal de Embarque.', time: 'ontem' },
];

const INITIAL_SETTINGS = {
  wifi: true,
  bluetooth: false,
  dark: false,
  brightness: 70,
  volume: 50,
};

/** Sistema operacional mobile. */
export function MobileOs() {
  const [locked, setLocked] = useState(true);
  const [current, setCurrent] = useState<MobileAppId | null>(null);
  const [recent, setRecent] = useState<MobileAppId[]>([]);
  const [switcher, setSwitcher] = useState(false);
  const [notifications, setNotifications] = useState(false);
  const [control, setControl] = useState(false);
  const [notifList, setNotifList] = useState<Notification[]>(INITIAL_NOTIFICATIONS);
  const [settings, setSettings] = useState(INITIAL_SETTINGS);

  const gesture = useRef<{ x: number; y: number; t: number } | null>(null);

  const now = new Date();
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const date = now.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });

  const openApp = (id: MobileAppId) => {
    setCurrent(id);
    setRecent((prev) => [id, ...prev.filter((x) => x !== id)].slice(0, 8));
    setSwitcher(false);
    setNotifications(false);
    setControl(false);
  };

  const goHome = () => {
    setCurrent(null);
    setSwitcher(false);
    setNotifications(false);
    setControl(false);
  };

  const closeApp = (id: MobileAppId) => {
    setRecent((prev) => prev.filter((x) => x !== id));
    if (current === id) setCurrent(null);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    gesture.current = { x: e.clientX, y: e.clientY, t: Date.now() };
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = gesture.current;
    gesture.current = null;
    if (!s) return;
    const dy = e.clientY - s.y;
    const dt = Date.now() - s.t;

    if (locked) {
      if (dy < -40) setLocked(false);
      return;
    }

    if (s.y < 28 && dy > 50) {
      if (s.x > 180) setControl(true);
      else setNotifications(true);
      return;
    }

    if (s.y > 612 && dy < -50) {
      if (dt > 260) setSwitcher(true);
      else goHome();
    }
  };

  return (
    <div className={`m-os ${settings.dark ? 'dark' : ''}`} onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
      <StatusBar time={time} onLeftTap={() => setNotifications(true)} onRightTap={() => setControl(true)} />

      {locked ? (
        <LockScreen time={time} date={date} onUnlock={() => setLocked(false)} />
      ) : (
        <>
          {current === null && !switcher && <HomeScreen onOpen={openApp} />}
          {current !== null && (
            <AppFrame app={current} onClose={goHome} onSwitcher={() => setSwitcher(true)}>
              <AppView app={current} settings={settings} onSettingsChange={setSettings} />
            </AppFrame>
          )}
          {switcher && (
            <AppSwitcher
              recent={recent}
              current={current}
              onOpen={openApp}
              onCloseApp={closeApp}
              onDone={() => setSwitcher(false)}
            />
          )}
        </>
      )}

      {notifications && (
        <NotificationCenter
          list={notifList}
          onClear={() => setNotifList([])}
          onClose={() => setNotifications(false)}
        />
      )}
      {control && <ControlCenter settings={settings} onChange={setSettings} onClose={() => setControl(false)} />}

      {!locked && <HomeIndicator onHome={goHome} onSwitcher={() => setSwitcher(true)} />}
    </div>
  );
}