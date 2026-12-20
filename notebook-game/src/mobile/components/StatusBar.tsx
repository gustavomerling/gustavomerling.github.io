import { BatteryCharging, Signal, Wifi, WifiOff } from 'lucide-react';

interface StatusBarProps {
  time: string;
  wifi?: boolean;
  onLeftTap?: () => void;
  onRightTap?: () => void;
}

// Status bar: time (opens notifications), signal/wifi/battery (opens control center).
export function StatusBar({ time, wifi = true, onLeftTap, onRightTap }: StatusBarProps) {
  return (
    <div className="m-status">
      <button type="button" className="m-status-left" onClick={onLeftTap} aria-label="Open notifications">
        {time}
      </button>
      <div className="m-status-notch" aria-hidden />
      <button type="button" className="m-status-right" onClick={onRightTap} aria-label="Open control center">
        <Signal size={11} />
        {wifi ? <Wifi size={11} /> : <WifiOff size={11} />}
        <span className="m-status-battery">
          <BatteryCharging size={12} />
          87%
        </span>
      </button>
    </div>
  );
}
