// Phone quick settings (control center and Settings app).
export interface MobileSettings {
  wifi: boolean;
  bluetooth: boolean;
  dark: boolean;
  brightness: number;
  volume: number;
}

export const INITIAL_SETTINGS: MobileSettings = {
  wifi: true,
  bluetooth: false,
  dark: false,
  brightness: 88,
  volume: 55,
};
