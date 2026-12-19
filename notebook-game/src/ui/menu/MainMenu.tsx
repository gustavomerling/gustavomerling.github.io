import { useGame } from '../../game/store';
import { clearGameData } from '../../game/slices/menu';

export function MainMenu() {
  const showDifficulty = useGame((s) => s.showDifficulty);

  const handleNewGame = () => {
    showDifficulty();
  };

  return (
    <div className="menu-screen">
      <h1 className="menu-title">Caixa sem remetente</h1>
      <div className="menu-options">
        <button className="menu-btn" onClick={handleNewGame}>
          Novo Jogo
        </button>
        <button className="menu-btn" disabled>
          Continuar
        </button>
        <button className="menu-btn" onClick={() => window.close()}>
          Sair
        </button>
      </div>
      <button className="menu-btn-clear" onClick={clearGameData} title="Limpar todos os dados salvos">
        Limpar dados
      </button>
    </div>
  );
}
