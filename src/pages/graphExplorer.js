// ============================================================
// NullPath Graph Explorer Page
// ============================================================

import { setPageContent, setRightPanel } from '../app.js';
import { graph } from '../data/graph.js';
import { EntityType, CategoryMeta, StageMeta, SeverityMeta } from '../data/schema.js';
import * as d3 from 'd3';

export function renderGraphExplorer() {
  setPageContent(`
    <div class="np-page-header">
      <div class="np-page-header__breadcrumbs">
        <a class="np-page-header__breadcrumb-link" href="/" data-link>Home</a>
        <span class="np-page-header__breadcrumb-sep">›</span>
        <span style="color: var(--text-secondary)">Knowledge Graph</span>
      </div>
      <h1 class="np-page-header__title">Knowledge Graph Explorer</h1>
      <p class="np-page-header__description">Interactive visualization of technology, finding, and tool family relationships. Click nodes to explore.</p>
      <div style="display: flex; gap: var(--space-2); margin-top: var(--space-3); flex-wrap: wrap;">
        <button class="np-btn np-btn--sm np-btn--secondary graph-filter active" data-type="all">All</button>
        <button class="np-btn np-btn--sm np-btn--secondary graph-filter" data-type="${EntityType.TECHNOLOGY}">Technologies</button>
        <button class="np-btn np-btn--sm np-btn--secondary graph-filter" data-type="${EntityType.FINDING}">Findings</button>
        <button class="np-btn np-btn--sm np-btn--secondary graph-filter" data-type="${EntityType.TOOL_FAMILY}">Tool Families</button>
      </div>
    </div>
    <div id="graph-container" style="width: 100%; height: 600px; background: var(--bg-primary); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); overflow: hidden; position: relative;"></div>
    <div id="graph-info" style="margin-top: var(--space-4);"></div>
  `);

  renderGraph('all');

  document.querySelectorAll('.graph-filter').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.graph-filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderGraph(btn.dataset.type);
    });
  });

  setRightPanel(`
    <div class="np-right-panel__section">
      <div class="np-right-panel__section-title">Graph Legend</div>
      <div style="font-size: var(--text-xs); line-height: 2.2;">
        <div style="display: flex; align-items: center; gap: 8px;"><span style="width: 10px; height: 10px; border-radius: 50%; background: var(--accent-cyan); display: inline-block;"></span> Technology</div>
        <div style="display: flex; align-items: center; gap: 8px;"><span style="width: 10px; height: 10px; border-radius: 50%; background: var(--accent-amber); display: inline-block;"></span> Finding</div>
        <div style="display: flex; align-items: center; gap: 8px;"><span style="width: 10px; height: 10px; border-radius: 50%; background: var(--accent-emerald); display: inline-block;"></span> Tool Family</div>
        <div style="display: flex; align-items: center; gap: 8px;"><span style="width: 10px; height: 10px; border-radius: 50%; background: var(--accent-violet); display: inline-block;"></span> Check Class</div>
        <div style="display: flex; align-items: center; gap: 8px;"><span style="width: 10px; height: 10px; border-radius: 50%; background: var(--accent-rose); display: inline-block;"></span> Source</div>
      </div>
    </div>
    <div class="np-right-panel__section">
      <div class="np-right-panel__section-title">Controls</div>
      <div style="font-size: var(--text-xs); color: var(--text-muted); line-height: 2;">
        <div>🖱️ Drag to pan</div>
        <div>🔍 Scroll to zoom</div>
        <div>👆 Click node to navigate</div>
        <div>🖱️ Drag node to reposition</div>
      </div>
    </div>
  `);
}

function renderGraph(filterType) {
  const container = document.getElementById('graph-container');
  container.innerHTML = '';
  const width = container.clientWidth;
  const height = 600;

  // Build filtered graph data
  const nodeTypes = filterType === 'all'
    ? [EntityType.TECHNOLOGY, EntityType.FINDING, EntityType.TOOL_FAMILY]
    : [filterType];

  const visibleNodes = [];
  const visibleNodeIds = new Set();

  for (const type of nodeTypes) {
    const nodes = graph.getNodesByType(type);
    nodes.forEach(n => {
      visibleNodes.push(n);
      visibleNodeIds.add(n.id);
    });
  }

  // Limit to prevent performance issues
  const maxNodes = 80;
  const limitedNodes = visibleNodes.slice(0, maxNodes);
  const limitedIds = new Set(limitedNodes.map(n => n.id));

  const visibleEdges = graph.edges.filter(e => limitedIds.has(e.source) && limitedIds.has(e.target));

  const nodeColorMap = {
    [EntityType.TECHNOLOGY]: '#4dd9e8',
    [EntityType.FINDING]: '#f0a050',
    [EntityType.TOOL_FAMILY]: '#40c87a',
    [EntityType.CHECK_CLASS]: '#9b7be8',
    [EntityType.SOURCE]: '#e85070',
    [EntityType.PLATFORM]: '#6088e8',
  };

  const d3Nodes = limitedNodes.map(n => ({
    id: n.id,
    type: n.type,
    name: n.data.name || n.id,
    color: nodeColorMap[n.type] || '#888',
    radius: n.type === EntityType.TECHNOLOGY ? 8 : n.type === EntityType.FINDING ? 6 : 5,
  }));

  const d3Links = visibleEdges.map(e => ({
    source: e.source,
    target: e.target,
  }));

  const svg = d3.select(container).append('svg')
    .attr('width', width)
    .attr('height', height)
    .attr('viewBox', [0, 0, width, height]);

  const g = svg.append('g');

  const zoom = d3.zoom()
    .scaleExtent([0.3, 5])
    .on('zoom', (event) => g.attr('transform', event.transform));
  svg.call(zoom);

  const simulation = d3.forceSimulation(d3Nodes)
    .force('link', d3.forceLink(d3Links).id(d => d.id).distance(60))
    .force('charge', d3.forceManyBody().strength(-120))
    .force('center', d3.forceCenter(width / 2, height / 2))
    .force('collision', d3.forceCollide().radius(d => d.radius + 4));

  const link = g.append('g')
    .selectAll('line')
    .data(d3Links)
    .join('line')
    .attr('stroke', 'hsla(215, 20%, 35%, 0.3)')
    .attr('stroke-width', 0.5);

  const node = g.append('g')
    .selectAll('circle')
    .data(d3Nodes)
    .join('circle')
    .attr('r', d => d.radius)
    .attr('fill', d => d.color)
    .attr('opacity', 0.85)
    .attr('cursor', 'pointer')
    .attr('stroke', 'transparent')
    .attr('stroke-width', 2)
    .on('click', (event, d) => {
      const routes = {
        [EntityType.TECHNOLOGY]: `/technology/${d.id}`,
        [EntityType.FINDING]: `/finding/${d.id}`,
        [EntityType.TOOL_FAMILY]: `/tool/${d.id}`,
      };
      if (routes[d.type]) {
        window.history.pushState({}, '', routes[d.type]);
        window.dispatchEvent(new PopStateEvent('popstate'));
      }
    })
    .on('mouseover', function(event, d) {
      d3.select(this).attr('stroke', d.color).attr('opacity', 1).attr('r', d.radius + 3);
      tooltip.style('display', 'block').text(d.name);
    })
    .on('mousemove', function(event) {
      tooltip.style('left', (event.offsetX + 15) + 'px').style('top', (event.offsetY - 10) + 'px');
    })
    .on('mouseout', function(event, d) {
      d3.select(this).attr('stroke', 'transparent').attr('opacity', 0.85).attr('r', d.radius);
      tooltip.style('display', 'none');
    })
    .call(d3.drag()
      .on('start', (event, d) => { if (!event.active) simulation.alphaTarget(0.3).restart(); d.fx = d.x; d.fy = d.y; })
      .on('drag', (event, d) => { d.fx = event.x; d.fy = event.y; })
      .on('end', (event, d) => { if (!event.active) simulation.alphaTarget(0); d.fx = null; d.fy = null; })
    );

  const tooltip = d3.select(container).append('div')
    .style('position', 'absolute')
    .style('display', 'none')
    .style('background', 'var(--bg-tertiary)')
    .style('border', '1px solid var(--border-default)')
    .style('padding', '4px 10px')
    .style('border-radius', '6px')
    .style('font-size', '12px')
    .style('color', 'var(--text-primary)')
    .style('pointer-events', 'none')
    .style('z-index', '10')
    .style('box-shadow', 'var(--shadow-md)');

  simulation.on('tick', () => {
    link
      .attr('x1', d => d.source.x)
      .attr('y1', d => d.source.y)
      .attr('x2', d => d.target.x)
      .attr('y2', d => d.target.y);
    node
      .attr('cx', d => d.x)
      .attr('cy', d => d.y);
  });

  // Initial zoom to fit
  svg.call(zoom.transform, d3.zoomIdentity.translate(0, 0).scale(0.9));
}
