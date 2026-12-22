import { BatteryCharging, Wifi, WifiOff } from 'lucide-react';

interface ClockWidgetProps {
  time: string;
  date: string;
  wifi: boolean;
  unread: number;
}

// First home page widget: time and date, with the battery ring and connection state on the right.
export function ClockWidget({ time, date, wifi, unread }: ClockWidgetProps) {
  return (
    <div className="m-widget m-clock-widget">
      <div className="m-clock-main">
        <span className="m-widget-kicker">{date}</span>
        <strong>{time}</strong>
        <span className="m-widget-sub">{unread ? `${unread} notifications` : 'No new notifications'}</span>
      </div>
      <div className="m-clock-side">
        <div className="m-ring" style={{ ['--p' as string]: '87%' }}>
          <BatteryCharging size={15} />
        </div>
        <span>87%</span>
        <span className={`m-net ${wifi ? '' : 'off'}`}>
          {wifi ? <Wifi size={11} /> : <WifiOff size={11} />}
          {wifi ? 'Home_5G' : 'Offline'}
        </span>
      </div>
    </div>
  );
}
