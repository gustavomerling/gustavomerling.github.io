import { useGame } from '../../game/store';
import { formatStory, generateStory } from '../../game/story';

function HighlightedText({ text }: { text: string }) {
  // Detecta texto entre ** e destaca com cor e bold
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          const content = part.slice(2, -2);
          return (
            <strong key={i} className="story-highlight">
              {content}
            </strong>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

export function StoryPreview() {
  const story = useGame((s) => s.currentStory);
  const showStory = useGame((s) => s.showStory);
  const startGame = useGame((s) => s.startGame);
  const showDifficulty = useGame((s) => s.showDifficulty);

  if (!story) return null;

  const lines = formatStory(story);

  const handleRegenerate = () => {
    const newStory = generateStory(story.difficulty);
    showStory(newStory);
  };

  return (
    <div className="menu-screen story-screen">
      <div className="story-container">
        <div className="story-content">
          {lines.map((line, i) => {
            if (line === '') return <div key={i} className="story-break" />;
            if (line === '---') return <hr key={i} className="story-divider" />;
            return (
              <p key={i} className="story-line">
                <HighlightedText text={line} />
              </p>
            );
          })}
        </div>
      </div>
      <div className="story-actions">
        <button className="menu-btn" onClick={startGame}>
          Começar
        </button>
        <button className="menu-btn-secondary" onClick={handleRegenerate}>
          Gerar nova história
        </button>
        <button className="menu-btn-back" onClick={showDifficulty}>
          Voltar
        </button>
      </div>
    </div>
  );
}
