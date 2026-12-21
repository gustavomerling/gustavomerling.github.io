import { useRef, useState } from 'react';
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

export interface MobileNotification {
  id: string;
  brandId: string;
  app: string;
  title: string;
  body: string;
  time: string;
}

const INITIAL_NOTIFICATIONS: MobileNotification[] = [
  {
    id: 'n1',
    brandId: 'messaging',
    app: 'Chat',
    title: 'Marina',
    body: 'I cannot take it anymore. I found out who it is.',
    time: '23:14',
  },
  {
    id: 'n2',
    brandId: 'bank',
    app: 'Estate Bank',
    title: 'Instant transfer sent',
    body: 'R$ 15,400.00 to Henrique Salles.',
    time: '18:07',
  },
  {
    id: 'n3',
    brandId: 'ride-hailing',
    app: 'Last Ride',
    title: 'Trip completed',
    body: 'Airport → Departure Terminal · R$ 47.20.',
    time: 'yesterday',
  },
  {
    id: 'n4',
    brandId: 'food-delivery',
    app: 'Takeout',
    title: 'Order delivered',
    body: 'Left at reception. Probably still lukewarm.',
    time: 'yesterday',
  },
];

const INITIAL_SETTINGS = {
  wifi: true,
  bluetooth: false,
  dark: true,
  brightness: 88,
  volume: 55,
};

// Legacy Mobile mobile operating system (by Legacy).
export function MobileOs() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [locked, setLocked] = useState(true);
  const [current, setCurrent] = useState<MobileAppId | null>(null);
  const [recent, setRecent] = useState<MobileAppId[]>([]);
  const [switcher, setSwitcher] = useState(false);
  const [notifications, setNotifications] = useState(false);
  const [control, setControl] = useState(false);
  const [notifList, setNotifList] = useState<MobileNotification[]>(INITIAL_NOTIFICATIONS);
  const [settings, setSettings] = useState(INITIAL_SETTINGS);

  const gesture = useRef<{ x: number; y: number; t: number } | null>(null);

  const now = new Date();
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const date = now.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' });

  const toLocal = (clientX: number, clientY: number) => {
    const rect = rootRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return { x: clientX, y: clientY };
    return {
      x: ((clientX - rect.left) / rect.width) * 360,
      y: ((clientY - rect.top) / rect.height) * 640,
    };
  };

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
    const p = toLocal(e.clientX, e.clientY);
    gesture.current = { x: p.x, y: p.y, t: Date.now() };
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = gesture.current;
    gesture.current = null;
    if (!s) return;
    const end = toLocal(e.clientX, e.clientY);
    const dy = end.y - s.y;
    const dt = Date.now() - s.t;

    if (locked) {
      if (dy < -40) setLocked(false);
      return;
    }

    if (s.y < 36 && dy > 45) {
      if (s.x > 180) setControl(true);
      else setNotifications(true);
      return;
    }

    if (s.y > 604 && dy < -45) {
      if (dt > 240) setSwitcher(true);
      else goHome();
    }
  };

  const dimOpacity = Math.max(0, (100 - settings.brightness) / 140);

  return (
    <div
      ref={rootRef}
      className={`m-os ${settings.dark ? 'dark ob-dark' : ''}`}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      <StatusBar
        time={time}
        wifi={settings.wifi}
        onLeftTap={() => setNotifications(true)}
        onRightTap={() => setControl(true)}
      />

      {locked ? (
        <LockScreen time={time} date={date} notifications={notifList} onUnlock={() => setLocked(false)} />
      ) : (
        <>
          {current === null && !switcher && (
            <HomeScreen time={time} date={date} wifi={settings.wifi} onOpen={openApp} />
          )}
          {current !== null && (
            <AppFrame app={current} onClose={goHome} onSwitcher={() => setSwitcher(true)}>
              <AppView app={current} settings={settings} onSettingsChange={setSettings} onOpenApp={openApp} />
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
      {dimOpacity > 0.01 && <div className="m-brightness-mask" style={{ opacity: dimOpacity }} aria-hidden />}
    </div>
  );
}
