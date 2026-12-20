import { useMemo, useState } from 'react';
import { Lock, KeyRound } from 'lucide-react';
import type { DiscoveryChain } from '../../game/discovery';
import {
  layoutGraph,
  getLockSource,
  getUnlockedNodes,
  GRAPH_NODE_WIDTH,
  GRAPH_NODE_HEIGHT,
  type EdgeKind,
} from '../../game/connections';
import { SOURCE_ICONS, ACCESS_LABELS } from './discoveryIcons';

const EDGE_COLORS: Record<EdgeKind, string> = {
  password: '#ffd966',
  date: '#66e0c2',
  coords: '#66b2ff',
  clue: '#b0a0e0',
  final: 'rgba(102, 178, 255, 0.35)',
};

const EDGE_LABELS: Record<EdgeKind, string> = {
  password: 'Password',
  date: 'Date',
  coords: 'Coordinate',
  clue: 'Clue',
  final: 'Report',
};

interface DiscoveryGraphProps {
  chain: DiscoveryChain;
}

export function DiscoveryGraph({ chain }: DiscoveryGraphProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const layout = useMemo(() => layoutGraph(chain), [chain]);

  const selected = selectedId ? chain.nodes.find((n) => n.id === selectedId) ?? null : null;
  const lockedByNode = selected ? getLockSource(chain, selected) : undefined;
  const unlockedNodes = selected ? getUnlockedNodes(chain, selected) : [];
  const SelectedIcon = selected ? SOURCE_ICONS[selected.source] : null;

  const isHighlighted = (from: string, to: string) =>
    selectedId !== null && (from === selectedId || to === selectedId);

  return (
    <div className="graph-wrap">
      <div className="graph-legend">
        {(Object.keys(EDGE_LABELS) as EdgeKind[]).map((kind) => (
          <span key={kind} className="graph-legend-item">
            <span className="graph-legend-line" style={{ background: EDGE_COLORS[kind] }} />
            {EDGE_LABELS[kind]}
          </span>
        ))}
      </div>

      <div className="graph-scroll">
        <div className="graph-canvas" style={{ width: layout.width, height: layout.height }}>
          <svg className="graph-edges" width={layout.width} height={layout.height}>
            {layout.edges.map(({ edge, x1, y1, x2, y2 }) => {
              const dx = Math.max(30, (x2 - x1) / 2);
              const highlighted = isHighlighted(edge.from, edge.to);
              const dimmed = selectedId !== null && !highlighted;
              const stroke = EDGE_COLORS[edge.kind];
              return (
                <g key={`${edge.from}-${edge.to}`}>
                  <path
                    d={`M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`}
                    fill="none"
                    stroke={stroke}
                    strokeWidth={highlighted ? 2.5 : 1.25}
                    strokeDasharray={edge.kind === 'final' ? '4 4' : undefined}
                    opacity={dimmed ? 0.15 : 1}
                  />
                  {highlighted && (
                    <text
                      x={(x1 + x2) / 2}
                      y={(y1 + y2) / 2 - 6}
                      textAnchor="middle"
                      className="graph-edge-label"
                      fill={stroke}
                    >
                      {edge.label}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>

          {layout.nodes.map(({ node, x, y }) => {
            const SourceIcon = SOURCE_ICONS[node.source];
            const isSelected = node.id === selectedId;
            return (
              <button
                key={node.id}
                type="button"
                className={`graph-node ${isSelected ? 'selected' : ''} ${node.access === 'final' ? 'final' : ''} ${node.lockedBy ? 'locked' : ''}`}
                style={{ left: x, top: y, width: GRAPH_NODE_WIDTH, height: GRAPH_NODE_HEIGHT }}
                onClick={() => setSelectedId(isSelected ? null : node.id)}
                aria-pressed={isSelected}
              >
                <span className="graph-node-icon"><SourceIcon size={16} /></span>
                <span className="graph-node-text">
                  <span className="graph-node-title">{node.title}</span>
                  <span className="graph-node-access">{ACCESS_LABELS[node.access]}</span>
                </span>
                {node.lockedBy && <Lock size={12} className="graph-node-lock" />}
              </button>
            );
          })}
        </div>
      </div>

      {selected && SelectedIcon && (
        <div className="graph-detail">
          <div className="graph-detail-head">
            <SelectedIcon size={18} />
            <strong>{selected.title}</strong>
            <span className="discovery-access">{ACCESS_LABELS[selected.access]}</span>
          </div>
          <p><strong>Place:</strong> {selected.location}</p>
          {lockedByNode && (
            <p className="graph-detail-link">
              <Lock size={13} />
              <strong>Unlocked by:</strong> {lockedByNode.title} — {selected.lockLabel}
            </p>
          )}
          {unlockedNodes.length > 0 && (
            <p className="graph-detail-link">
              <KeyRound size={13} />
              <strong>Unlocks:</strong>{' '}
              {unlockedNodes.map((n, i) => (
                <span key={n.id}>
                  {i > 0 && '; '}
                  {n.title} ({n.lockLabel})
                </span>
              ))}
            </p>
          )}
          <ul className="graph-detail-reveals">
            {selected.reveals.map((reveal, i) => (
              <li key={i}>{reveal}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
