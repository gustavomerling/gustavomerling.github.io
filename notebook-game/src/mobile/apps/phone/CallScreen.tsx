import { useEffect, useState } from 'react';
import { Grid3x3, Mic, MicOff, PhoneOff, Volume2 } from 'lucide-react';
import { ProcImage } from '../../../photos/ProcImage';
import { formatDuration } from './phoneData';

interface CallScreenProps {
  name: string;
  number: string;
  onEnd: (seconds: number, answered: boolean) => void;
}

// Full-screen call: rings, "connects" after a moment, counts the time. Everything is a click.
export function CallScreen({ name, number, onEnd }: CallScreenProps) {
  const [seconds, setSeconds] = useState(0);
  const [connected, setConnected] = useState(false);
  const [muted, setMuted] = useState(false);
  const [speaker, setSpeaker] = useState(false);

  useEffect(() => {
    const ring = window.setTimeout(() => setConnected(true), 1800);
    return () => window.clearTimeout(ring);
  }, []);

  useEffect(() => {
    if (!connected) return;
    const tick = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(tick);
  }, [connected]);

  return (
    <div className="m-call">
      <ProcImage kind="avatar" seed={name} alt={name} className="m-call-avatar" />
      <strong className="m-call-name">{name}</strong>
      <small className="m-call-number">{number}</small>
      <span className={`m-call-state ${connected ? 'on' : ''}`}>{connected ? formatDuration(seconds) : 'Calling…'}</span>
      <div className="m-call-tools">
        <button type="button" className={muted ? 'on' : ''} onClick={() => setMuted((v) => !v)}>
          {muted ? <MicOff size={20} /> : <Mic size={20} />}
          <span>Mute</span>
        </button>
        <button type="button" disabled>
          <Grid3x3 size={20} />
          <span>Keypad</span>
        </button>
        <button type="button" className={speaker ? 'on' : ''} onClick={() => setSpeaker((v) => !v)}>
          <Volume2 size={20} />
          <span>Speaker</span>
        </button>
      </div>
      <button type="button" className="m-call-end" onClick={() => onEnd(seconds, connected)} aria-label="End call">
        <PhoneOff size={24} />
      </button>
    </div>
  );
}
