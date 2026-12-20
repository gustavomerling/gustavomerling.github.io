import { Bike, Smartphone, UtensilsCrossed } from 'lucide-react';
import { useGame } from '../game/store';
import { formatClock } from '../game/routine';
import { usePhoneKey } from './usePhoneKey';

// Phone in front of the player. At 6pm it orders food (E).
export function Phone() {
  usePhoneKey();
  const open = useGame((s) => s.modal === 'phone');
  const phase = useGame((s) => s.phase);
  const minutes = useGame((s) => s.minutes);
  const arrived = useGame((s) => !!s.placed.food);
  if (!open) return null;
  return (
    <div className="phone-modal">
      <div className="phone">
        <div className="phone-bar">
          <Smartphone size={12} />
          <span>{formatClock(minutes)}</span>
        </div>
        <div className="phone-app">
          <div className="phone-title">Food delivery</div>
          {phase === 'order' && (
            <div className="phone-card">
              <UtensilsCrossed size={28} />
              <div>
                <strong>Daily meal</strong>
                <span>Rice, beans, grilled chicken</span>
                <span>R$ 24.90</span>
              </div>
            </div>
          )}
          {phase === 'food' && (
            <div className="phone-card">
              <Bike size={28} />
              <div>
                <strong>{arrived ? 'Order delivered' : 'Order on the way'}</strong>
                <span>{arrived ? 'It is on the lobby table.' : 'It will be left in the lobby.'}</span>
              </div>
            </div>
          )}
          {phase !== 'order' && phase !== 'food' && <p className="phone-empty">No orders right now.</p>}
        </div>
        <div className="phone-keys">
          {phase === 'order' && (
            <span>
              <kbd>E</kbd> Order
            </span>
          )}
          <span>
            <kbd>C</kbd> Close
          </span>
        </div>
      </div>
    </div>
  );
}
