import { useEffect, useState } from 'react';
import { Wallpaper } from '../shell/Wallpaper';
import type { MonopolyId } from '../brands/languages';
import { entryForBrand } from '../brands/sites/apps/monopolyApps';
import type { BrowserSessions } from '../browser/useBrowser';
import { StatusBar } from './components/StatusBar';
import { LockScreen } from './components/LockScreen';
import { HomeScreen } from './components/HomeScreen';
import { AppFrame } from './components/AppFrame';
import { AppSwitcher } from './components/AppSwitcher';
import { NotificationCenter } from './components/NotificationCenter';
import { ControlCenter } from './components/ControlCenter';
import { HomeIndicator } from './components/HomeIndicator';
import { AppView } from './AppView';
import { INSTALLED_APPS, type MobileAppId } from './data/apps';
import { INITIAL_SETTINGS } from './mobileSettings';
import { useDevice } from '../device/DeviceContext';
import { ownerSessions } from '../device/sessions';
import { useGame } from '../game/store';
import { useNotifications } from './useNotifications';
import { useNow } from './useNow';
import type { BrowserTarget, WebAppHost } from './webAppHost';

// Apps kept alive in the background (the switcher shows them; the oldest is closed past this).
const MAX_RECENT = 8;

// Legacy Mobile operating system (by Legacy): lock, home, apps kept alive, switcher and the two shades.
export function MobileOs() {
  const [locked, setLocked] = useState(true);
  const [current, setCurrent] = useState<MobileAppId | null>(null);
  const [recent, setRecent] = useState<MobileAppId[]>([]);
  const [switcher, setSwitcher] = useState(false);
  const [notifications, setNotifications] = useState(false);
  const [control, setControl] = useState(false);
  const [notifList, clearNotifs] = useNotifications();
  const [settings, setSettings] = useState(INITIAL_SETTINGS);
  const owner = useDevice();
  const [sessions, setSessions] = useState<BrowserSessions>(() => ownerSessions(owner));
  const [postRequests, setPostRequests] = useState<WebAppHost['postRequests']>({});
  const [browserTarget, setBrowserTarget] = useState<BrowserTarget | null>(null);
  const { time, date } = useNow();

  const openApp = (id: MobileAppId, itemId?: string) => {
    if (itemId && id.startsWith('web:')) {
      const appId = id.slice(4);
      setPostRequests((p) => ({ ...p, [appId]: { appId, itemId, nonce: Date.now() } }));
    }
    setCurrent(id);
    setRecent((prev) => [id, ...prev.filter((x) => x !== id)].slice(0, MAX_RECENT));
    setLocked(false);
    setSwitcher(false);
    setNotifications(false);
    setControl(false);
  };

  // The game took the phone out on an app (e.g.: Report, from the case board).
  const request = useGame((s) => (owner === 'player' ? s.phoneRequest : null));
  useEffect(() => {
    if (!request) return;
    openApp(request.app);
    useGame.setState({ phoneRequest: null });
  }, [request]);

  const host: WebAppHost = {
    sessions,
    setSession: (monopolyId: MonopolyId, email: string | null) =>
      setSessions((p) => {
        const n = { ...p };
        if (email) n[monopolyId] = email;
        else delete n[monopolyId];
        return n;
      }),
    openApp,
    openBrand: (brandId) => {
      const entry = entryForBrand(brandId);
      if (entry && INSTALLED_APPS.has(entry.appId)) openApp(`web:${entry.appId}`);
      else host.openInBrowser('brand', brandId);
    },
    openInBrowser: (kind, id) => {
      setBrowserTarget({ kind, id, nonce: Date.now() });
      openApp('browser');
    },
    postRequests,
    browserTarget,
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

  const dimOpacity = Math.max(0, (100 - settings.brightness) / 140);
  const inApp = !locked && current !== null && !switcher;

  return (
    <div className={`m-os ${settings.dark ? 'dark ob-dark' : ''} ${inApp ? 'in-app' : ''} ${locked ? 'is-locked' : ''}`}>
      <Wallpaper theme={settings.dark ? 'night' : 'dawn'} />
      <StatusBar
        time={time}
        wifi={settings.wifi}
        onLeftTap={() => setNotifications(true)}
        onRightTap={() => setControl(true)}
      />

      {locked ? (
        <LockScreen
          time={time}
          date={date}
          notifications={notifList}
          onUnlock={() => setLocked(false)}
          onOpen={(n) => openApp(n.open)}
          onCamera={() => openApp('camera')}
        />
      ) : (
        <>
          {current === null && !switcher && <HomeScreen time={time} date={date} wifi={settings.wifi} unread={notifList.length} onOpen={openApp} />}
          {recent.map((id) => (
            <AppFrame key={id} hidden={id !== current}>
              <AppView app={id} settings={settings} onSettingsChange={setSettings} host={host} />
            </AppFrame>
          ))}
          {switcher && (
            <AppSwitcher
              recent={recent}
              current={current}
              onOpen={openApp}
              onCloseApp={closeApp}
              onCloseAll={() => {
                setRecent([]);
                setCurrent(null);
              }}
              onDone={() => setSwitcher(false)}
            />
          )}
        </>
      )}

      {notifications && (
        <NotificationCenter
          time={time}
          date={date}
          list={notifList}
          onOpen={(n) => openApp(n.open)}
          onClear={clearNotifs}
          onClose={() => setNotifications(false)}
        />
      )}
      {control && <ControlCenter settings={settings} onChange={setSettings} onClose={() => setControl(false)} />}

      {!locked && <HomeIndicator onHome={goHome} onSwitcher={() => setSwitcher(true)} />}
      {dimOpacity > 0.01 && <div className="m-brightness-mask" style={{ opacity: dimOpacity }} aria-hidden />}
    </div>
  );
}
