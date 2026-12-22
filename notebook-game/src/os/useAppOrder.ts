import { useDevice } from '../device/DeviceContext';
import { APP_ORDER, type AppId } from './appMeta';

// Showcase apps: only on the preview route. The email game shows up as a work task instead.
const PREVIEW_ONLY: AppId[] = ['mailgame', 'designsystem'];
const GAME_ORDER = APP_ORDER.filter((id) => !PREVIEW_ONLY.includes(id));

export function useAppOrder() {
  return useDevice() ? GAME_ORDER : APP_ORDER;
}
