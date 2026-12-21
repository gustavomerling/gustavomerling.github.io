export interface TraySettings {
  wifi: boolean;
  volume: number;
  night: boolean;
}

export const TRAY_DEFAULTS: TraySettings = { wifi: true, volume: 60, night: false };
