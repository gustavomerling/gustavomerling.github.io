import { useId } from 'react';
import { Camera, MailCheck, Phone, Settings, SwatchBook, type LucideIcon } from 'lucide-react';
import type { SystemIconId } from './tokens';

interface SystemIconSpec {
  icon: LucideIcon;
  tint: string;
  core: string;
  deep: string;
  label: string;
}

const SPECS: Record<SystemIconId, SystemIconSpec> = {
  phone: { icon: Phone, tint: '#DCFCE7', core: '#16A34A', deep: '#14532D', label: 'Phone' },
  camera: { icon: Camera, tint: '#E2E8F0', core: '#475569', deep: '#0F172A', label: 'Camera' },
  settings: { icon: Settings, tint: '#E2E8F0', core: '#64748B', deep: '#1E293B', label: 'Settings' },
  mailgame: { icon: MailCheck, tint: '#DBEAFE', core: '#2563EB', deep: '#1E3A8A', label: 'Email game' },
  design: { icon: SwatchBook, tint: '#EDE9FE', core: '#7C3AED', deep: '#3B0764', label: 'Design System' },
};

function safeId(raw: string) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '');
}

interface SystemIconProps {
  id: SystemIconId;
  size: number;
}

/**
 * Renders a system utility icon on the exact same 64×64 squircle plate (rx=12)
 * as the bespoke brand marks in src/brands/marks/OblivionPlate.tsx.
 */
export function SystemIcon({ id, size }: SystemIconProps) {
  const uid = safeId(useId());
  const spec = SPECS[id];
  const Icon = spec.icon;
  const glyphSize = 31;
  const glyphPos = (64 - glyphSize) / 2;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      role="img"
      aria-label={`${spec.label} icon`}
      style={{ display: 'block', flexShrink: 0 }}
    >
      <defs>
        <linearGradient id={`sys-plate-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor={spec.tint} />
          <stop offset="100%" stopColor={spec.tint} />
        </linearGradient>
      </defs>
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="12"
        fill={`url(#sys-plate-${uid})`}
        stroke={spec.core}
        strokeOpacity="0.28"
        strokeWidth="1.5"
      />
      <Icon
        x={glyphPos}
        y={glyphPos}
        width={glyphSize}
        height={glyphSize}
        color={spec.deep}
        stroke={spec.core}
        strokeWidth={2.15}
      />
    </svg>
  );
}
