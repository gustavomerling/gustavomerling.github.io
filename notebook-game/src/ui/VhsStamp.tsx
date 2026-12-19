import { useEffect, useState } from 'react';
import { Play } from 'lucide-react';

const MONTHS = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];

function pad(n: number) {
  return String(n).padStart(2, '0');
}

/** Carimbo de fita no canto: PLAY, data e hora (por enquanto a hora real; o relógio do jogo vem depois). */
export function VhsStamp() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <>
      <div className="vhs-stamp top-left">
        <Play size={18} fill="currentColor" strokeWidth={0} />
        <span>PLAY</span>
      </div>
      <div className="vhs-stamp bottom-left">
        <div>{`${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`}</div>
        <div>{`${MONTHS[now.getMonth()]}. ${pad(now.getDate())} ${now.getFullYear()}`}</div>
      </div>
    </>
  );
}
