// Map of connections of the discovery chain: who unlocks what.

import type { DiscoveryChain, DiscoveryNode, LockKind } from './discovery';

export type EdgeKind = LockKind | 'final';

export interface ConnectionEdge {
  from: string;
  to: string;
  label: string;
  kind: EdgeKind;
}

/** Builds the edges: keys (password, date) and the report entries. */
export function buildEdges(chain: DiscoveryChain): ConnectionEdge[] {
  const edges: ConnectionEdge[] = [];
  for (const node of chain.nodes) {
    if (node.lockedBy) {
      edges.push({
        from: node.lockedBy,
        to: node.id,
        label: node.lockLabel ?? 'Clue',
        kind: node.lockKind ?? 'clue',
      });
    }
    for (const dep of node.dependsOn ?? []) {
      edges.push({ from: dep, to: node.id, label: 'Goes into the report', kind: 'final' });
    }
  }
  return edges;
}

export const GRAPH_NODE_WIDTH = 190;
export const GRAPH_NODE_HEIGHT = 60;

const COL_GAP = 76;
const ROW_GAP = 16;
const PAD = 20;

export interface PlacedNode {
  node: DiscoveryNode;
  x: number;
  y: number;
}

export interface PlacedEdge {
  edge: ConnectionEdge;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface GraphLayout {
  width: number;
  height: number;
  nodes: PlacedNode[];
  edges: PlacedEdge[];
}

/**
 * Column layout: the level of each node is the number of keys until it.
 * The BO sits in the last column.
 */
export function layoutGraph(chain: DiscoveryChain): GraphLayout {
  const edges = buildEdges(chain);
  const depth = new Map<string, number>();

  const depthOf = (id: string, seen = new Set<string>()): number => {
    const cached = depth.get(id);
    if (cached !== undefined) return cached;
    if (seen.has(id)) return 0;
    seen.add(id);
    const parents = edges.filter((e) => e.to === id && e.kind !== 'final');
    let d = 0;
    for (const parent of parents) {
      d = Math.max(d, depthOf(parent.from, seen) + 1);
    }
    depth.set(id, d);
    return d;
  };

  const others = chain.nodes.filter((n) => n.id !== chain.finalNodeId);
  let maxDepth = 0;
  for (const node of others) {
    maxDepth = Math.max(maxDepth, depthOf(node.id));
  }
  depth.set(chain.finalNodeId, maxDepth + 1);

  const columns = new Map<number, DiscoveryNode[]>();
  for (const node of chain.nodes) {
    const d = depth.get(node.id) ?? 0;
    const col = columns.get(d) ?? [];
    col.push(node);
    columns.set(d, col);
  }

  const maxRows = Math.max(...[...columns.values()].map((c) => c.length), 1);
  const contentHeight = maxRows * GRAPH_NODE_HEIGHT + (maxRows - 1) * ROW_GAP;

  const placed = new Map<string, PlacedNode>();
  let usedColumns = 0;
  for (const [d, col] of [...columns.entries()].sort((a, b) => a[0] - b[0])) {
    usedColumns = Math.max(usedColumns, d + 1);
    const colHeight = col.length * GRAPH_NODE_HEIGHT + (col.length - 1) * ROW_GAP;
    const offsetY = (contentHeight - colHeight) / 2;
    col.forEach((node, row) => {
      const x = PAD + d * (GRAPH_NODE_WIDTH + COL_GAP);
      const y = PAD + offsetY + row * (GRAPH_NODE_HEIGHT + ROW_GAP);
      placed.set(node.id, { node, x, y });
    });
  }

  const placedEdges: PlacedEdge[] = [];
  for (const edge of edges) {
    const a = placed.get(edge.from);
    const b = placed.get(edge.to);
    if (!a || !b) continue;
    placedEdges.push({
      edge,
      x1: a.x + GRAPH_NODE_WIDTH,
      y1: a.y + GRAPH_NODE_HEIGHT / 2,
      x2: b.x,
      y2: b.y + GRAPH_NODE_HEIGHT / 2,
    });
  }

  return {
    width: PAD * 2 + usedColumns * GRAPH_NODE_WIDTH + (usedColumns - 1) * COL_GAP,
    height: PAD * 2 + contentHeight,
    nodes: [...placed.values()],
    edges: placedEdges,
  };
}

// Returns the node that unlocks this node (if any).
export function getLockSource(chain: DiscoveryChain, node: DiscoveryNode): DiscoveryNode | undefined {
  if (!node.lockedBy) return undefined;
  return chain.nodes.find((n) => n.id === node.lockedBy);
}

// Returns the nodes that depend on this key.
export function getUnlockedNodes(chain: DiscoveryChain, node: DiscoveryNode): DiscoveryNode[] {
  return chain.nodes.filter((n) => n.lockedBy === node.id);
}
