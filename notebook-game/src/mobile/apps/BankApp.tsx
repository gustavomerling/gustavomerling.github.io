import { ArrowLeftRight, CreditCard, QrCode, Zap } from 'lucide-react';
import { BrandLogo } from '../../brands/BrandLogo';
import { getBrandPalette } from '../../brands/brandLookup';

// Banco app (Iron Vault): balance card, Swipex badge, English actions, and statement.
export function BankApp() {
  return (
    <div className="m-bank">
      <div className="m-bank-balance">
        <div className="m-bank-card-top">
          <div className="m-bank-brand">
            <BrandLogo brandId="bank" size={24} palette={getBrandPalette('bank')} />
            <div>
              <strong>Banco</strong>
              <small>Iron Vault · Checking</small>
            </div>
          </div>
          <span className="m-swipex-chip">
            <BrandLogo brandId="card-network" size={14} palette={getBrandPalette('card-network')} bare />
            <span>Swipex</span>
          </span>
        </div>
        <span className="m-bank-balance-label">Available balance</span>
        <strong className="m-bank-amount">R$ 3,214.80</strong>
        <small className="m-bank-acct">Branch 1234 · Account 56789-0</small>
      </div>

      <div className="m-bank-actions">
        <button type="button">
          <Zap size={15} />
          <span>Instant</span>
        </button>
        <button type="button">
          <ArrowLeftRight size={15} />
          <span>Transfer</span>
        </button>
        <button type="button">
          <QrCode size={15} />
          <span>Pay</span>
        </button>
      </div>

      <div className="m-section-label">Recent activity</div>
      <div className="m-bank-list">
        <div className="m-bank-item">
          <div>
            <strong>Instant sent</strong>
            <small>03/14 · Henrique Salles</small>
          </div>
          <span className="m-amt out">-R$ 15,400.00</span>
        </div>
        <div className="m-bank-item">
          <div>
            <strong>Baixa Hotel</strong>
            <small>03/12 · Swipex debit</small>
          </div>
          <span className="m-amt out">-R$ 420.00</span>
        </div>
        <div className="m-bank-item">
          <div>
            <strong>Salary deposit</strong>
            <small>03/09 · Wire</small>
          </div>
          <span className="m-amt in">+R$ 4,100.00</span>
        </div>
      </div>

      <div className="m-bank-card-foot">
        <CreditCard size={13} />
        <span>Swipex virtual card ending 4821</span>
      </div>
    </div>
  );
}
