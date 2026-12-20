import { useState } from 'react';
import { ChevronDown, ChevronRight, Lock } from 'lucide-react';
import type { DiscoveryNode } from '../../game/discovery';
import { SOURCE_ICONS, ACCESS_LABELS } from './discoveryIcons';

interface DiscoveryAccordionProps {
  node: DiscoveryNode;
  isFirst: boolean;
  isLast: boolean;
}

function DiscoveryAccordion({ node, isFirst, isLast }: DiscoveryAccordionProps) {
  const [isOpen, setIsOpen] = useState(isFirst || isLast);
  const SourceIcon = SOURCE_ICONS[node.source];
  const locked = Boolean(node.lockedBy);

  return (
    <div className={`discovery-accordion ${isOpen ? 'open' : ''} ${isFirst ? 'first' : ''} ${isLast ? 'last' : ''}`}>
      <button className="discovery-header" onClick={() => setIsOpen(!isOpen)}>
        <span className="discovery-icon">{isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}</span>
        <span className="discovery-source-icon"><SourceIcon size={18} /></span>
        <span className="discovery-title">{node.title}</span>
        {locked && (
          <span className="discovery-lock" title={node.lockLabel}>
            <Lock size={13} />
          </span>
        )}
        <span className="discovery-access">{ACCESS_LABELS[node.access]}</span>
      </button>

      {isOpen && (
        <div className="discovery-body">
          <div className="discovery-location">
            <strong>Localização:</strong> {node.location}
          </div>

          {node.lockLabel && (
            <div className="discovery-location">
              <strong>Como liberar:</strong> {node.lockLabel}
            </div>
          )}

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
                .replace(/__(.+?)__/g, '<u>$1</u>'),
            }} />
          </div>
        </div>
      )}
    </div>
  );
}

interface DiscoveryDetailsProps {
  nodes: DiscoveryNode[];
}

export function DiscoveryDetails({ nodes }: DiscoveryDetailsProps) {
  return (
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
  );
}
