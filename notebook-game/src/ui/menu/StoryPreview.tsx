import { useState } from 'react';
import { useGame } from '../../game/store';
import { generateStory } from '../../game/story';
import type { DiscoveryNode } from '../../game/discovery';
import { ChevronDown, ChevronRight } from 'lucide-react';

const SOURCE_ICONS: Record<string, string> = {
  letter: '✉',
  email: '📧',
  message: '💬',
  forum: '🌐',
  site: '🔗',
  file: '📄',
  note: '📝',
  terminal: '⌨',
  photo: '📷',
  maps: '🗺',
  calendar: '📅',
  browser: '🔍',
  cloud: '☁',
  social: '📱',
  bank: '💳',
  uber: '🚗',
  boApp: '🚔',
};

const ACCESS_LABELS: Record<string, string> = {
  public: 'Público',
  unlocked: 'Desbloqueado',
  search: 'Investigar',
  hidden: 'Oculto',
  final: 'Resolução',
};

function DiscoveryAccordion({ node, isFirst, isLast }: { node: DiscoveryNode; isFirst: boolean; isLast: boolean }) {
  const [isOpen, setIsOpen] = useState(isFirst || isLast);
  
  return (
    <div className={`discovery-accordion ${isOpen ? 'open' : ''} ${isFirst ? 'first' : ''} ${isLast ? 'last' : ''}`}>
      <button className="discovery-header" onClick={() => setIsOpen(!isOpen)}>
        <span className="discovery-icon">{isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}</span>
        <span className="discovery-source-icon">{SOURCE_ICONS[node.source]}</span>
        <span className="discovery-title">{node.title}</span>
        <span className="discovery-access">{ACCESS_LABELS[node.access]}</span>
      </button>
      
      {isOpen && (
        <div className="discovery-body">
          <div className="discovery-location">
            <strong>Localização:</strong> {node.location}
          </div>
          
          <div className="discovery-reveals">
            <strong>Informações reveladas:</strong>
            <ul>
              {node.reveals.map((reveal, i) => (
                <li key={i}>{reveal}</li>
              ))}
            </ul>
          </div>
          
          <div className="discovery-content">
            <strong>Conteúdo:</strong>
            <pre dangerouslySetInnerHTML={{ 
              __html: node.content
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/__(.+?)__/g, '<u>$1</u>') 
            }} />
          </div>
        </div>
      )}
    </div>
  );
}

export function StoryPreview() {
  const story = useGame((s) => s.currentStory);
  const showStory = useGame((s) => s.showStory);
  const startGame = useGame((s) => s.startGame);
  const showDifficulty = useGame((s) => s.showDifficulty);

  if (!story || !story.discoveryChain) return null;

  const { nodes } = story.discoveryChain;

  const handleRegenerate = () => {
    const newStory = generateStory(story.difficulty);
    showStory(newStory);
  };

  return (
    <div className="menu-screen story-screen">
      <div className="story-container">
        <div className="story-header">
          <h2>Cadeia de Descobertas</h2>
          <p className="story-subtitle">
            Dificuldade: <strong>{story.difficulty === 'easy' ? 'Fácil' : story.difficulty === 'normal' ? 'Normal' : story.difficulty === 'hard' ? 'Difícil' : 'Mestre'}</strong>
            {' · '}
            {nodes.length} descoberta{nodes.length > 1 ? 's' : ''}
          </p>
        </div>
        
        <div className="discovery-chain">
          {nodes.map((node, i) => (
            <DiscoveryAccordion
              key={node.id}
              node={node}
              isFirst={i === 0}
              isLast={i === nodes.length - 1}
            />
          ))}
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
