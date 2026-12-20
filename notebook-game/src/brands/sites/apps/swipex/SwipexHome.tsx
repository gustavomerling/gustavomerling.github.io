import { useMemo, useState } from 'react';
import { CalendarDays, CheckCircle2, CreditCard, Search } from 'lucide-react';
import { LogotypeView } from '../../../logotypes/LogotypeView';
import { SwipexCard } from './SwipexCard';
import {
  formatBRL,
  SWIPEX_CARD,
  SWIPEX_PREVIOUS_INVOICES,
  SWIPEX_PURCHASES,
} from './swipexData';

interface SwipexHomeProps {
  mobile: boolean;
  palette: string[];
  holder: string;
}

/** Swipex home: the card, the open invoice with limit, purchases and past invoices. */
export function SwipexHome({ mobile, palette, holder }: SwipexHomeProps) {
  const [query, setQuery] = useState('');
  const [paid, setPaid] = useState(false);

  const invoiceTotal = useMemo(
    () => SWIPEX_PURCHASES.reduce((sum, p) => sum + p.amount, 0),
    [],
  );
  const available = SWIPEX_CARD.limit - (paid ? 0 : invoiceTotal);
  const usedPct = Math.min(100, Math.round(((SWIPEX_CARD.limit - available) / SWIPEX_CARD.limit) * 100));

  const term = query.trim().toLowerCase();
  const purchases = useMemo(
    () =>
      SWIPEX_PURCHASES.filter(
        (p) => !term || `${p.merchant} ${p.category} ${p.date}`.toLowerCase().includes(term),
      ),
    [term],
  );

  return (
    <div className={`bs-gh bs-swx${mobile ? ' bs-gh--mobile' : ''}`}>
      <header className="bs-gh-head">
        <span className="bs-gh-logo">
          <LogotypeView id="card-network" kind="brand" name="Swipex" palette={palette} />
        </span>
        <span className="bs-mail-search">
          <Search size={16} aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search purchases or merchants"
            aria-label="Search purchases"
          />
        </span>
      </header>

      <div className="bs-swx-top">
        <SwipexCard holder={holder} />

        <section className="bs-gh-card bs-swx-invoice" aria-label="Open invoice">
          <div className="bs-swx-invoice-top">
            <span className="bs-gh-muted">
              <CreditCard size={13} aria-hidden /> Credit card •••• {SWIPEX_CARD.last4}
            </span>
            <span className={`bs-swx-status${paid ? ' is-paid' : ''}`}>
              {paid ? 'Paid' : 'Open'}
            </span>
          </div>
          <span className="bs-bank-label">Current invoice</span>
          <strong className="bs-bank-balance">{formatBRL(invoiceTotal)}</strong>
          <span className="bs-swx-due">
            <CalendarDays size={13} aria-hidden /> Due {SWIPEX_CARD.dueDate}
          </span>

          <div className="bs-swx-limit" aria-label="Credit limit usage">
            <div className="bs-swx-limit-bar">
              <span style={{ width: `${usedPct}%` }} />
            </div>
            <div className="bs-swx-limit-meta">
              <span>
                <strong>{formatBRL(available)}</strong> available
              </span>
              <span>Limit {formatBRL(SWIPEX_CARD.limit)}</span>
            </div>
          </div>

          {paid ? (
            <p className="bs-swx-paid" role="status">
              <CheckCircle2 size={15} aria-hidden /> Invoice paid. The limit is free again.
            </p>
          ) : (
            <button type="button" className="bs-gh-action bs-swx-pay" onClick={() => setPaid(true)}>
              Pay invoice · {formatBRL(invoiceTotal)}
            </button>
          )}
        </section>
      </div>

      <section aria-label="Purchases">
        <h3 className="bs-gh-h">
          Purchases <span className="bs-gh-muted">({purchases.length})</span>
        </h3>
        {purchases.length === 0 ? (
          <p className="bs-gh-empty bs-gh-card">No purchases match “{query}”.</p>
        ) : (
          <ul className="bs-bank-list">
            {purchases.map((p) => (
              <li key={p.id} className="bs-gh-card bs-bank-row">
                <span className="bs-bank-row-main">
                  <strong>{p.merchant}</strong>
                  <span className="bs-gh-muted">
                    {p.date} · {p.category}
                  </span>
                </span>
                <strong className="bs-bank-amt">{formatBRL(p.amount)}</strong>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="bs-swx-past" aria-label="Previous invoices">
        <h3 className="bs-gh-h">Previous invoices</h3>
        <ul className="bs-bank-list">
          {SWIPEX_PREVIOUS_INVOICES.map((inv) => (
            <li key={inv.month} className="bs-gh-card bs-bank-row">
              <span className="bs-bank-row-main">
                <strong>{inv.month}</strong>
                <span className="bs-gh-muted">Closed invoice</span>
              </span>
              <strong className="bs-bank-amt">
                {formatBRL(inv.total)} <span className="bs-swx-status is-paid">{inv.status}</span>
              </strong>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
