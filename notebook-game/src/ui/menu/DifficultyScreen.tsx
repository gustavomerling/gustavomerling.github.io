import { useGame } from '../../game/store';
import { generateStory, type Difficulty } from '../../game/story';

const DIFFICULTIES: { id: Difficulty; label: string; desc: string }[] = [
  { id: 'easy', label: 'Fácil', desc: '2 lacunas: culpado e o que aconteceu' },
  { id: 'normal', label: 'Normal', desc: '5 lacunas: motivos e profissão do culpado' },
  { id: 'hard', label: 'Difícil', desc: '9 lacunas: data, lugar, método e cúmplice' },
  { id: 'master', label: 'Mestre', desc: '14 lacunas: pista falsa, localização e prova' },
];

export function DifficultyScreen() {
  const showStory = useGame((s) => s.showStory);
  const showMainMenu = useGame((s) => s.showMainMenu);

  const handleSelect = (difficulty: Difficulty) => {
    const story = generateStory(difficulty);
    showStory(story);
  };

  return (
    <div className="menu-screen">
      <h2 className="menu-subtitle">Escolha a dificuldade</h2>
      <div className="difficulty-options">
        {DIFFICULTIES.map(({ id, label, desc }) => (
          <button key={id} className="difficulty-btn" onClick={() => handleSelect(id)}>
            <div className="difficulty-label">{label}</div>
            <div className="difficulty-desc">{desc}</div>
          </button>
        ))}
      </div>
      <button className="menu-btn-back" onClick={showMainMenu}>
        Voltar
      </button>
    </div>
  );
}
