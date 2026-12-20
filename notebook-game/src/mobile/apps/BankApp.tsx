/** App Banco: saldo e extrato. */
export function BankApp() {
  return (
    <div className="m-bank">
      <div className="m-bank-balance">
        <span>Saldo</span>
        <strong>R$ 3.214,80</strong>
      </div>
      <div className="m-bank-actions">
        <button type="button">PIX</button>
        <button type="button">Transferir</button>
        <button type="button">Pagar</button>
      </div>
      <div className="m-bank-list">
        <div className="m-bank-item">
          <span>14/03 — PIX enviado</span>
          <strong>-R$ 15.400,00</strong>
        </div>
        <div className="m-bank-item">
          <span>12/03 — Compra no débito</span>
          <strong>-R$ 420,00</strong>
        </div>
        <div className="m-bank-item">
          <span>09/03 — Salário</span>
          <strong>+R$ 4.100,00</strong>
        </div>
      </div>
    </div>
  );
}