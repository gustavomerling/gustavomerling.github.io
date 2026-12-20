import { useState } from 'react';
import { Network, List } from 'lucide-react';
import { useGame } from '../../game/store';
import { generateStory } from '../../game/story';
import { DiscoveryDetails } from './DiscoveryDetails';
import { DiscoveryGraph } from './DiscoveryGraph';

type StoryTab = 'connections' | 'details';

export function StoryPreview() {
  const story = useGame((s) => s.currentStory);
  const showStory = useGame((s) => s.showStory);
  const startGame = useGame((s) => s.startGame);
  const showDifficulty = useGame((s) => s.showDifficulty);
  const [tab, setTab] = useState<StoryTab>('connections');

  if (!story || !story.discoveryChain) return null;

  const chain = story.discoveryChain;
  const { nodes } = chain;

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

        <div className="story-tabs" role="tablist">
          <button
            role="tab"
            aria-selected={tab === 'connections'}
            className={`story-tab ${tab === 'connections' ? 'active' : ''}`}
            onClick={() => setTab('connections')}
          >
            <Network size={16} />
            Conexões
          </button>
          <button
            role="tab"
            aria-selected={tab === 'details'}
            className={`story-tab ${tab === 'details' ? 'active' : ''}`}
            onClick={() => setTab('details')}
          >
            <List size={16} />
            Detalhes
          </button>
        </div>

        <div className="story-tab-body">
          {tab === 'connections'
            ? <DiscoveryGraph chain={chain} />
            : <DiscoveryDetails nodes={nodes} />}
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
