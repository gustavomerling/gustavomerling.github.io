import { Fragment, useMemo, useState } from 'react';
import { ArrowDownLeft, ArrowLeftRight, ArrowUpRight, CreditCard, Landmark, PiggyBank, Receipt, Search, Zap } from 'lucide-react';
import { useDevice, useDeviceItems } from '../../../../device/DeviceContext';
import { useGame } from '../../../../game/store';
import { AccountAvatar } from '../shared/AccountAvatar';
import { LogotypeView } from '../../../logotypes/LogotypeView';
import {
  BANCO_ACCOUNT,
  BANCO_BRANCH,
  BANCO_CHECKING_START,
  BANCO_MOVEMENTS,
  BANCO_SAVINGS_START,
  BANCO_SAVINGS_YIELD,
  formatBRL,
  parseAmount,
  type BankMovement,
  type BancoAccount,
} from './bancoData';

const CHANNEL_ICON = {
  Instant: Zap,
  Wire: ArrowDownLeft,
  'Card purchase': CreditCard,
  Bill: Receipt,
  Transfer: ArrowLeftRight,
  Yield: PiggyBank,
} as const;

interface BancoHomeProps {
  mobile: boolean;
  palette: string[];
  holder: string;
}

/** Estate Bank home: checking and savings, a savings transfer form and the statement. */
export function BancoHome({ mobile, palette, holder }: BancoHomeProps) {
  // The player's account is the real money of the game; the others are only a statement.
  const isPlayer = useDevice() === 'player';
  const balance = useGame((s) => s.balance);
  const recorded = useDeviceItems('movements', BANCO_MOVEMENTS);
  const [demoChecking, setChecking] = useState(BANCO_CHECKING_START);
  const [savings, setSavings] = useState(BANCO_SAVINGS_START);
  const [moved, setMovements] = useState<BankMovement[]>([]);
  const checking = isPlayer ? balance : demoChecking;
  const movements = useMemo(() => [...moved, ...recorded], [moved, recorded]);
  const [query, setQuery] = useState('');
  const [amountDraft, setAmountDraft] = useState('');
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [accountFilter, setAccountFilter] = useState<'all' | BancoAccount>('all');

  const term = query.trim().toLowerCase();
  const visible = useMemo(
    () =>
      movements.filter(
        (m) =>
          (accountFilter === 'all' || m.account === accountFilter) &&
          (!term ||
            `${m.title} ${m.party} ${m.date} ${m.channel} ${m.account}`.toLowerCase().includes(term)),
      ),
    [movements, term, accountFilter],
  );

  const move = (direction: 'deposit' | 'withdraw') => {
    const amount = parseAmount(amountDraft);
    if (amount === null) {
      setError('Enter an amount, for example 150.00.');
      setNotice(null);
      return;
    }
    if (direction === 'deposit' && amount > checking) {
      setError('Not enough money in checking for this deposit.');
      setNotice(null);
      return;
    }
    if (direction === 'withdraw' && amount > savings) {
      setError('Not enough money in savings for this withdrawal.');
      setNotice(null);
      return;
    }
    const id = `t${Date.now()}`;
    const date = 'today';
    if (direction === 'deposit') {
      setChecking((v) => v - amount);
      setSavings((v) => v + amount);
      setMovements((prev) => [
        { id: `${id}b`, title: 'Deposit to savings', party: 'From checking', date, channel: 'Transfer', amount: -amount, account: 'checking' },
        { id, title: 'Deposit from checking', party: 'From checking', date, channel: 'Transfer', amount, account: 'savings' },
        ...prev,
      ]);
      setNotice(`${formatBRL(amount)} moved to savings.`);
    } else {
      setSavings((v) => v - amount);
      setChecking((v) => v + amount);
      setMovements((prev) => [
        { id: `${id}b`, title: 'Withdrawal to checking', party: 'To checking', date, channel: 'Transfer', amount: -amount, account: 'savings' },
        { id, title: 'Withdrawal from savings', party: 'From savings', date, channel: 'Transfer', amount, account: 'checking' },
        ...prev,
      ]);
      setNotice(`${formatBRL(amount)} moved to checking.`);
    }
    setError(null);
    setAmountDraft('');
  };

  return (
    <div className={`bs-gh bs-bank${mobile ? ' bs-gh--mobile' : ''}`}>
      <header className="bs-gh-head">
        <span className="bs-gh-logo">
          <LogotypeView id="bank" kind="brand" name="Estate Bank" palette={palette} />
        </span>
        <span className="bs-mail-search">
          <Search size={16} aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search statement by name or date"
            aria-label="Search statement"
          />
        </span>
      </header>

      <div className="bs-bank-cards">
        <section className="bs-gh-card bs-bank-card" aria-label="Checking account">
          <div className="bs-bank-card-top">
            <span className="bs-bank-icon" aria-hidden>
              <Landmark size={18} />
            </span>
            <AccountAvatar seed={holder} className="bs-bank-holderavatar" />
            <span className="bs-gh-muted">Checking · {holder}</span>
          </div>
          <span className="bs-bank-label">Available balance</span>
          <strong className="bs-bank-balance">{formatBRL(checking)}</strong>
          <span className="bs-bank-acct">
            Branch {BANCO_BRANCH} · Account {BANCO_ACCOUNT}
          </span>
        </section>

        {!isPlayer && <section className="bs-gh-card bs-bank-card" aria-label="Savings account">
          <div className="bs-bank-card-top">
            <span className="bs-bank-icon is-gold" aria-hidden>
              <PiggyBank size={18} />
            </span>
            <span className="bs-gh-muted">Savings · {BANCO_SAVINGS_YIELD}</span>
          </div>
          <span className="bs-bank-label">Savings balance</span>
          <strong className="bs-bank-balance">{formatBRL(savings)}</strong>
          <div className="bs-bank-form">
            <input
              type="text"
              inputMode="decimal"
              value={amountDraft}
              onChange={(e) => setAmountDraft(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && move('deposit')}
              placeholder="Amount, e.g. 150.00"
              aria-label="Amount in reais"
            />
            <div className="bs-bank-formbtns">
              <button type="button" className="bs-gh-action" onClick={() => move('deposit')}>
                Deposit
              </button>
              <button type="button" className="bs-gh-action is-outline" onClick={() => move('withdraw')}>
                Withdraw
              </button>
            </div>
          </div>
          {notice && (
            <p className="bs-bank-notice" role="status">
              {notice}
            </p>
          )}
          {error && (
            <p className="bs-mail-error bs-bank-error" role="alert">
              {error}
            </p>
          )}
        </section>}
      </div>

      <section aria-label="Statement">
        <h3 className="bs-gh-h">
          Statement <span className="bs-gh-muted">({visible.length})</span>
        </h3>
        <div className="bs-bank-tabs" role="group" aria-label="Filter statement by account">
          {([['all', 'All accounts'], ['checking', 'Checking'], ['savings', 'Savings']] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              className={`bs-gh-pillbtn${accountFilter === id ? ' is-on' : ''}`}
              onClick={() => setAccountFilter(id)}
              aria-pressed={accountFilter === id}
            >
              {label}
            </button>
          ))}
        </div>
        {visible.length === 0 ? (
          <p className="bs-gh-empty bs-gh-card">{query ? `No movements match “${query}”.` : 'No movements yet.'}</p>
        ) : (
          <ul className="bs-bank-list">
            {visible.map((m, i) => {
              const isIn = m.amount >= 0;
              const RowIcon = CHANNEL_ICON[m.channel as keyof typeof CHANNEL_ICON] ?? (isIn ? ArrowDownLeft : ArrowUpRight);
              return (
                <Fragment key={m.id}>
                  {(i === 0 || visible[i - 1].date !== m.date) && (
                    <li key={`day-${m.date}-${i}`} className="bs-bank-group" aria-hidden>{m.date}</li>
                  )}
                <li key={m.id} className="bs-gh-card bs-bank-row">
                  <span className={`bs-bank-row-icon${isIn ? ' is-in' : ''}`} aria-hidden>
                    <RowIcon size={16} />
                  </span>
                  <span className="bs-bank-row-main">
                    <strong>{m.title}</strong>
                    <span className="bs-gh-muted">
                      {m.party} · {m.date} · {m.channel} · {m.account === 'savings' ? 'Savings' : 'Checking'}
                    </span>
                  </span>
                  <strong className={`bs-bank-amt${isIn ? ' is-in' : ''}`}>
                    {isIn ? '+' : '-'}
                    {formatBRL(m.amount)}
                  </strong>
                </li>
                </Fragment>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
