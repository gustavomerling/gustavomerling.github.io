import type { Slice } from './types';
import { APP_META, type AppId } from '../../os/appMeta';
import { OS } from '../../os/layout';
import { TRAY_DEFAULTS, type TraySettings } from '../../os/trayState';

export type OsProfile = 'work' | 'case';

export interface OsWindow {
  id: number;
  app: AppId;
  title: string;
  x: number;
  y: number;
  w: number;
  h: number;
  minimized: boolean;
  maximized: boolean;
  z: number;
  // File opened in the text editor, when coming from Files.
  fileId?: string;
}

export interface OsSlice {
  // 'work' = work notebook (clean); 'case' = inherited notebook (messy).
  osProfile: OsProfile;
  // The inherited notebook already accepted the note password.
  caseUnlocked: boolean;
  unlockCase: () => void;
  osWindows: OsWindow[];
  osActive: number | null;
  osStartOpen: boolean;
  osSeq: number;
  osZ: number;
  openApp: (app: AppId, opts?: { fileId?: string }) => void;
  closeWindow: (id: number) => void;
  focusWindow: (id: number) => void;
  minimizeWindow: (id: number) => void;
  toggleMaximize: (id: number) => void;
  moveWindow: (id: number, x: number, y: number) => void;
  resizeWindow: (id: number, w: number, h: number) => void;
  // Quick settings shared by the tray, the desktop widget, Settings and the browser.
  osTray: TraySettings;
  setOsTray: (patch: Partial<TraySettings>) => void;
  setOsProfile: (profile: OsProfile) => void;
  toggleStart: (open?: boolean) => void;
}

function initialProfile(): OsProfile {
  if (typeof window === 'undefined') return 'work';
  return new URLSearchParams(window.location.search).get('profile') === 'case' ? 'case' : 'work';
}

// Smallest window a resize can reach.
const MIN_W = 240;
const MIN_H = 160;

function topWindow(windows: OsWindow[]) {
  const visible = windows.filter((w) => !w.minimized);
  if (!visible.length) return null;
  return visible.reduce((a, b) => (b.z > a.z ? b : a)).id;
}

export const createOsSlice: Slice<OsSlice> = (set, get) => ({
  osProfile: initialProfile(),
  caseUnlocked: false,
  unlockCase: () => set({ caseUnlocked: true }),
  osWindows: [],
  osActive: null,
  osStartOpen: false,
  osSeq: 0,
  osZ: 0,

  openApp: (app, opts) => {
    const s = get();
    const z = s.osZ + 1;
    const existing = s.osWindows.find((w) => w.app === app);
    if (existing) {
      set({
        osWindows: s.osWindows.map((w) =>
          w.id === existing.id
            ? { ...w, minimized: false, z, ...(opts?.fileId ? { fileId: opts.fileId } : {}) }
            : w,
        ),
        osActive: existing.id,
        osStartOpen: false,
        osZ: z,
      });
      return;
    }
    const meta = APP_META[app];
    const cascade = s.osWindows.length;
    const ww = Math.min(meta.w, OS.w);
    const wh = Math.min(meta.h, OS.h - OS.taskbar);
    const maxX = OS.w - ww;
    const maxY = OS.h - OS.taskbar - wh;
    const x = Math.max(0, Math.min(24 + cascade * 18, maxX));
    const y = Math.max(0, Math.min(18 + cascade * 16, maxY));
    const id = s.osSeq + 1;
    const win: OsWindow = {
      id,
      app,
      title: meta.title,
      x,
      y,
      w: ww,
      h: wh,
      minimized: false,
      maximized: Boolean(meta.startMaximized),
      z,
      fileId: opts?.fileId,
    };
    set({
      osWindows: [...s.osWindows, win],
      osActive: id,
      osSeq: id,
      osZ: z,
      osStartOpen: false,
    });
  },

  closeWindow: (id) =>
    set((s) => {
      const osWindows = s.osWindows.filter((w) => w.id !== id);
      return { osWindows, osActive: s.osActive === id ? topWindow(osWindows) : s.osActive };
    }),

  focusWindow: (id) =>
    set((s) => {
      const z = s.osZ + 1;
      return {
        osWindows: s.osWindows.map((w) => (w.id === id ? { ...w, minimized: false, z } : w)),
        osActive: id,
        osZ: z,
        osStartOpen: false,
      };
    }),

  minimizeWindow: (id) =>
    set((s) => {
      const osWindows = s.osWindows.map((w) => (w.id === id ? { ...w, minimized: true } : w));
      return { osWindows, osActive: s.osActive === id ? topWindow(osWindows) : s.osActive };
    }),

  toggleMaximize: (id) =>
    set((s) => ({
      osWindows: s.osWindows.map((w) => (w.id === id ? { ...w, maximized: !w.maximized } : w)),
    })),

  moveWindow: (id, x, y) =>
    set((s) => ({
      osWindows: s.osWindows.map((w) => {
        if (w.id !== id || w.maximized) return w;
        const nx = Math.max(-(w.w - 96), Math.min(x, OS.w - 96));
        const ny = Math.max(0, Math.min(y, OS.h - OS.taskbar - 26));
        return { ...w, x: nx, y: ny };
      }),
    })),

  resizeWindow: (id, w, h) =>
    set((s) => ({
      osWindows: s.osWindows.map((win) => {
        if (win.id !== id || win.maximized) return win;
        const nw = Math.max(MIN_W, Math.min(w, OS.w - win.x));
        const nh = Math.max(MIN_H, Math.min(h, OS.h - OS.taskbar - win.y));
        return { ...win, w: nw, h: nh };
      }),
    })),

  osTray: TRAY_DEFAULTS,
  setOsTray: (patch) => set((s) => ({ osTray: { ...s.osTray, ...patch } })),

  setOsProfile: (osProfile) =>
    set({ osProfile, osWindows: [], osActive: null, osStartOpen: false }),

  toggleStart: (open) =>
    set((s) => ({ osStartOpen: open ?? !s.osStartOpen })),
});
