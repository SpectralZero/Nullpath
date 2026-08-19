// ============================================================
// NullPath Client-Side Graph Engine
// Stores nodes and edges, supports traversal, filtering, 
// neighbor queries, and confidence scoring.
// ============================================================

export class KnowledgeGraph {
  constructor() {
    this.nodes = new Map();     // id -> { id, type, data }
    this.edges = [];            // [{ source, target, type, weight, sourceRef }]
    this.adjacency = new Map(); // id -> [{ neighbor, edgeIdx }]
  }

  addNode(id, type, data) {
    this.nodes.set(id, { id, type, data });
    if (!this.adjacency.has(id)) {
      this.adjacency.set(id, []);
    }
  }

  addEdge(source, target, type, weight = 1.0, sourceRef = null) {
    const idx = this.edges.length;
    this.edges.push({ source, target, type, weight, sourceRef });
    
    if (!this.adjacency.has(source)) this.adjacency.set(source, []);
    if (!this.adjacency.has(target)) this.adjacency.set(target, []);
    
    this.adjacency.get(source).push({ neighbor: target, edgeIdx: idx });
    this.adjacency.get(target).push({ neighbor: source, edgeIdx: idx });
  }

  getNode(id) {
    return this.nodes.get(id);
  }

  getNeighbors(id, filterType = null) {
    const adj = this.adjacency.get(id);
    if (!adj) return [];
    
    return adj
      .map(({ neighbor, edgeIdx }) => ({
        node: this.nodes.get(neighbor),
        edge: this.edges[edgeIdx],
      }))
      .filter(({ node, edge }) => {
        if (!node) return false;
        if (filterType && node.type !== filterType) return false;
        return true;
      });
  }

  getNeighborsByRelationship(id, relType) {
    const adj = this.adjacency.get(id);
    if (!adj) return [];
    
    return adj
      .filter(({ edgeIdx }) => this.edges[edgeIdx].type === relType)
      .map(({ neighbor, edgeIdx }) => ({
        node: this.nodes.get(neighbor),
        edge: this.edges[edgeIdx],
      }))
      .filter(({ node }) => node != null);
  }

  getNodesByType(type) {
    const result = [];
    for (const node of this.nodes.values()) {
      if (node.type === type) result.push(node);
    }
    return result;
  }

  // BFS from a starting node, returns nodes up to maxDepth
  bfs(startId, maxDepth = 2, filterType = null) {
    const visited = new Set([startId]);
    const queue = [{ id: startId, depth: 0 }];
    const result = [];

    while (queue.length > 0) {
      const { id, depth } = queue.shift();
      if (depth > 0) {
        const node = this.nodes.get(id);
        if (node && (!filterType || node.type === filterType)) {
          result.push({ node, depth });
        }
      }
      if (depth < maxDepth) {
        const adj = this.adjacency.get(id) || [];
        for (const { neighbor } of adj) {
          if (!visited.has(neighbor)) {
            visited.add(neighbor);
            queue.push({ id: neighbor, depth: depth + 1 });
          }
        }
      }
    }
    return result;
  }

  // Get subgraph centered on a node (for visualization)
  getSubgraph(centerId, maxDepth = 2, maxNodes = 30) {
    const visited = new Set([centerId]);
    const queue = [{ id: centerId, depth: 0 }];
    const subNodes = [this.nodes.get(centerId)];
    const subEdges = [];
    const edgeSet = new Set();

    while (queue.length > 0 && subNodes.length < maxNodes) {
      const { id, depth } = queue.shift();
      if (depth >= maxDepth) continue;

      const adj = this.adjacency.get(id) || [];
      for (const { neighbor, edgeIdx } of adj) {
        if (subNodes.length >= maxNodes) break;
        
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          const node = this.nodes.get(neighbor);
          if (node) {
            subNodes.push(node);
            queue.push({ id: neighbor, depth: depth + 1 });
          }
        }
        
        if (!edgeSet.has(edgeIdx) && visited.has(neighbor)) {
          edgeSet.add(edgeIdx);
          subEdges.push(this.edges[edgeIdx]);
        }
      }
    }
    return { nodes: subNodes, edges: subEdges };
  }

  // Calculate confidence score for a node based on source diversity
  getConfidenceScore(id) {
    const adj = this.adjacency.get(id);
    if (!adj) return 0;
    
    const sources = new Set();
    let totalWeight = 0;
    let count = 0;

    for (const { edgeIdx } of adj) {
      const edge = this.edges[edgeIdx];
      if (edge.sourceRef) sources.add(edge.sourceRef);
      totalWeight += edge.weight;
      count++;
    }

    const sourceDiversity = Math.min(sources.size / 3, 1.0);
    const connectionDensity = Math.min(count / 10, 1.0);
    const avgWeight = count > 0 ? totalWeight / count : 0;

    return (sourceDiversity * 0.4 + connectionDensity * 0.3 + avgWeight * 0.3);
  }

  get stats() {
    const typeCounts = {};
    for (const node of this.nodes.values()) {
      typeCounts[node.type] = (typeCounts[node.type] || 0) + 1;
    }
    return {
      totalNodes: this.nodes.size,
      totalEdges: this.edges.length,
      typeCounts,
    };
  }
}

// Singleton instance
export const graph = new KnowledgeGraph();
