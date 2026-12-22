import { Signal, Wifi, WifiOff } from 'lucide-react';
import { BatteryGlyph } from './BatteryGlyph';

interface StatusBarProps {
  time: string;
  wifi?: boolean;
  onLeftTap?: () => void;
  onRightTap?: () => void;
}

// Status bar: time (opens notifications), camera island, signal/wifi/battery (opens control center).
export function StatusBar({ time, wifi = true, onLeftTap, onRightTap }: StatusBarProps) {
  return (
    <div className="m-status">
      <button type="button" className="m-status-left" onClick={onLeftTap} aria-label="Open notifications">
        {time}
      </button>
      <div className="m-status-island" aria-hidden>
        <span />
      </div>
      <button type="button" className="m-status-right" onClick={onRightTap} aria-label="Open control center">
        <Signal size={12} strokeWidth={2.6} />
        {wifi ? <Wifi size={12} strokeWidth={2.6} /> : <WifiOff size={12} strokeWidth={2.6} />}
        <BatteryGlyph level={87} />
      </button>
    </div>
  );
}
