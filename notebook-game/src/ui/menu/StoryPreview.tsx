import { useState } from 'react';
import { Network, List } from 'lucide-react';
import { useGame } from '../../game/store';
import { generateStory } from '../../game/story';
import { DiscoveryDetails } from './DiscoveryDetails';
import { DiscoveryGraph } from './DiscoveryGraph';
import './story.css';

type StoryTab = 'connections' | 'details';

export function StoryPreview() {
  const story = useGame((s) => s.currentStory);
  const showStory = useGame((s) => s.showStory);
  const startGame = useGame((s) => s.startGame);
  const setMenuScreen = useGame((s) => s.setMenuScreen);
  const [tab, setTab] = useState<StoryTab>('connections');

  if (!story || !story.discoveryChain) return null;

  const chain = story.discoveryChain;
  const { nodes } = chain;

  const handleRegenerate = () => {
    const newStory = generateStory(story.difficulty);
    showStory(newStory, true);
  };

  return (
    <div className="story-screen">
      <div className="story-container">
        <div className="story-header">
          <h2>Discovery chain</h2>
          <p className="story-subtitle">
            Difficulty: <strong>{story.difficulty === 'easy' ? 'Easy' : story.difficulty === 'normal' ? 'Normal' : story.difficulty === 'hard' ? 'Hard' : 'Master'}</strong>
            {' · '}
            {nodes.length} discover{nodes.length > 1 ? 'ies' : 'y'}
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
            Connections
          </button>
          <button
            role="tab"
            aria-selected={tab === 'details'}
            className={`story-tab ${tab === 'details' ? 'active' : ''}`}
            onClick={() => setTab('details')}
          >
            <List size={16} />
            Details
          </button>
        </div>

        <div className="story-tab-body">
          {tab === 'connections'
            ? <DiscoveryGraph chain={chain} />
            : <DiscoveryDetails nodes={nodes} />}
        </div>
      </div>

      <div className="story-actions">
        <button className="ui-btn" onClick={startGame}>
          Start
        </button>
        <button className="ui-btn is-quiet" onClick={handleRegenerate}>
          Generate new story
        </button>
        <button className="ui-btn is-quiet" onClick={() => setMenuScreen('difficulty')}>
          Back
        </button>
      </div>
    </div>
  );
}
