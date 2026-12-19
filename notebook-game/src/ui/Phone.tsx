import { Bike, Smartphone, UtensilsCrossed } from 'lucide-react';
import { useGame } from '../game/store';
import { formatClock } from '../game/routine';
import { usePhoneKey } from './usePhoneKey';

/** Celular na frente do jogador. Às 18h ele pede o iFood (E). */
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
          <div className="phone-title">iFood</div>
          {phase === 'order' && (
            <div className="phone-card">
              <UtensilsCrossed size={28} />
              <div>
                <strong>Marmita do dia</strong>
                <span>Arroz, feijão, frango grelhado</span>
                <span>R$ 24,90</span>
              </div>
            </div>
          )}
          {phase === 'food' && (
            <div className="phone-card">
              <Bike size={28} />
              <div>
                <strong>{arrived ? 'Pedido entregue' : 'Pedido a caminho'}</strong>
                <span>{arrived ? 'Está na mesa da recepção.' : 'Será deixado na recepção.'}</span>
              </div>
            </div>
          )}
          {phase !== 'order' && phase !== 'food' && <p className="phone-empty">Nenhum pedido agora.</p>}
        </div>
        <div className="phone-keys">
          {phase === 'order' && (
            <span>
              <kbd>E</kbd> Pedir
            </span>
          )}
          <span>
            <kbd>C</kbd> Fechar
          </span>
        </div>
      </div>
    </div>
  );
}
