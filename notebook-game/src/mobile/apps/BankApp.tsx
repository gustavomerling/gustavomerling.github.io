// Bank app: balance and statement.
export function BankApp() {
  return (
    <div className="m-bank">
      <div className="m-bank-balance">
        <span>Balance</span>
        <strong>R$ 3.214,80</strong>
      </div>
      <div className="m-bank-actions">
        <button type="button">Instant</button>
        <button type="button">Transferir</button>
        <button type="button">Pagar</button>
      </div>
      <div className="m-bank-list">
        <div className="m-bank-item">
          <span>03/14 — Instant sent</span>
          <strong>-R$ 15.400,00</strong>
        </div>
        <div className="m-bank-item">
          <span>03/12 — Debit purchase</span>
          <strong>-R$ 420,00</strong>
        </div>
        <div className="m-bank-item">
          <span>03/09 — Salary</span>
          <strong>+R$ 4.100,00</strong>
        </div>
      </div>
    </div>
  );
}