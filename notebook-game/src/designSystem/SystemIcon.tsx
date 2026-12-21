import type { ComponentType } from 'react';
import { CameraAlt } from '../icons/alt/CameraAlt';
import { DesignAlt } from '../icons/alt/DesignAlt';
import { MailgameAlt } from '../icons/alt/MailgameAlt';
import { PhoneAlt } from '../icons/alt/PhoneAlt';
import { SettingsAlt } from '../icons/alt/SettingsAlt';
import type { AltMarkProps } from '../icons/alt/types';
import type { SystemIconId } from './tokens';

interface SystemIconSpec {
  mark: ComponentType<AltMarkProps>;
  /** [tint, light, core, deep, accent]. */
  palette: string[];
  label: string;
}

// System apps joined the Legacy family on /icons (round 1): each one is drawn on the Legacy squircle.
const SPECS: Record<SystemIconId, SystemIconSpec> = {
  phone: { mark: PhoneAlt, palette: ['#DCFCE7', '#86EFAC', '#16A34A', '#14532D', '#16A34A'], label: 'Phone' },
  camera: { mark: CameraAlt, palette: ['#E2E8F0', '#CBD5E1', '#475569', '#0F172A', '#475569'], label: 'Camera' },
  settings: { mark: SettingsAlt, palette: ['#E2E8F0', '#CBD5E1', '#64748B', '#1E293B', '#64748B'], label: 'Settings' },
  mailgame: { mark: MailgameAlt, palette: ['#DBEAFE', '#93C5FD', '#2563EB', '#1E3A8A', '#2563EB'], label: 'Email game' },
  design: { mark: DesignAlt, palette: ['#EDE9FE', '#C4B5FD', '#7C3AED', '#3B0764', '#7C3AED'], label: 'Design System' },
};

interface SystemIconProps {
  id: SystemIconId;
  size: number;
}

/** System utility icon (Phone, Camera, Settings, Email game, Design System) on the Legacy squircle. */
export function SystemIcon({ id, size }: SystemIconProps) {
  const spec = SPECS[id];
  const Mark = spec.mark;
  return <Mark size={size} palette={spec.palette} label={spec.label} />;
}
