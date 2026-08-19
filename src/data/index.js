// ============================================================
// NullPath Data Initialization
// Loads all data modules and builds the knowledge graph
// ============================================================

import { graph } from './graph.js';
import { EntityType, RelationshipType } from './schema.js';
import { technologies } from './technologies.js';
import { findings } from './findings.js';
import { toolFamilies } from './toolFamilies.js';
import { checkClasses } from './checkClasses.js';
import { sources } from './sources.js';
import { platforms } from './platforms.js';

export function initializeData() {
  // Register all nodes
  technologies.forEach(t => graph.addNode(t.id, EntityType.TECHNOLOGY, t));
  findings.forEach(f => graph.addNode(f.id, EntityType.FINDING, f));
  toolFamilies.forEach(tf => graph.addNode(tf.id, EntityType.TOOL_FAMILY, tf));
  checkClasses.forEach(cc => graph.addNode(cc.id, EntityType.CHECK_CLASS, cc));
  sources.forEach(s => graph.addNode(s.id, EntityType.SOURCE, s));
  platforms.forEach(p => graph.addNode(p.id, EntityType.PLATFORM, p));

  // Build relationships from technology data
  technologies.forEach(tech => {
    // Technology → Finding
    if (tech.commonFindings) {
      tech.commonFindings.forEach(fId => {
        if (graph.getNode(fId)) {
          graph.addEdge(tech.id, fId, RelationshipType.HAS_FINDING, 0.9);
        }
      });
    }
    // Technology → Platform
    if (tech.platforms) {
      tech.platforms.forEach(pId => {
        if (graph.getNode(pId)) {
          graph.addEdge(tech.id, pId, RelationshipType.BELONGS_TO_PLATFORM, 1.0);
        }
      });
    }
    // Technology → ToolFamily
    if (tech.toolFamilies) {
      tech.toolFamilies.forEach(tfId => {
        if (graph.getNode(tfId)) {
          graph.addEdge(tech.id, tfId, RelationshipType.USES_TOOL_FAMILY, 0.8);
        }
      });
    }
    // Technology → CheckClass
    if (tech.checkClasses) {
      tech.checkClasses.forEach(ccId => {
        if (graph.getNode(ccId)) {
          graph.addEdge(tech.id, ccId, RelationshipType.SUGGESTS_CHECK, 0.8);
        }
      });
    }
    // Technology → Related Technology
    if (tech.relatedTechnologies) {
      tech.relatedTechnologies.forEach(rtId => {
        if (graph.getNode(rtId)) {
          graph.addEdge(tech.id, rtId, RelationshipType.RELATED_TO, 0.6);
        }
      });
    }
    // Technology → Source
    if (tech.sources) {
      tech.sources.forEach(sId => {
        if (graph.getNode(sId)) {
          graph.addEdge(tech.id, sId, RelationshipType.SUPPORTS, 0.5);
        }
      });
    }
  });

  // Build relationships from findings data
  findings.forEach(finding => {
    if (finding.whereItAppears) {
      finding.whereItAppears.forEach(techId => {
        if (graph.getNode(techId)) {
          graph.addEdge(finding.id, techId, RelationshipType.APPEARS_IN, 0.9);
        }
      });
    }
    if (finding.checkClasses) {
      finding.checkClasses.forEach(ccId => {
        if (graph.getNode(ccId)) {
          graph.addEdge(finding.id, ccId, RelationshipType.SUGGESTS_CHECK, 0.8);
        }
      });
    }
    if (finding.toolFamilies) {
      finding.toolFamilies.forEach(tfId => {
        if (graph.getNode(tfId)) {
          graph.addEdge(finding.id, tfId, RelationshipType.VALIDATED_BY_TOOL, 0.7);
        }
      });
    }
    if (finding.relatedFindings) {
      finding.relatedFindings.forEach(rfId => {
        if (graph.getNode(rfId)) {
          graph.addEdge(finding.id, rfId, RelationshipType.CHAINS_WITH, 0.5);
        }
      });
    }
    if (finding.sources) {
      finding.sources.forEach(sId => {
        if (graph.getNode(sId)) {
          graph.addEdge(finding.id, sId, RelationshipType.SUPPORTS, 0.5);
        }
      });
    }
  });

  // Build relationships from tool family data
  toolFamilies.forEach(tf => {
    if (tf.relatedCheckClasses) {
      tf.relatedCheckClasses.forEach(ccId => {
        if (graph.getNode(ccId)) {
          graph.addEdge(tf.id, ccId, RelationshipType.USES_TOOL_FAMILY, 0.7);
        }
      });
    }
    if (tf.sources) {
      tf.sources.forEach(sId => {
        if (graph.getNode(sId)) {
          graph.addEdge(tf.id, sId, RelationshipType.SUPPORTS, 0.5);
        }
      });
    }
  });

  console.log(`[NullPath] Graph initialized: ${graph.stats.totalNodes} nodes, ${graph.stats.totalEdges} edges`);
  return graph;
}

// Category navigation structure
export const categoryNavigation = [
  { id: 'web', label: 'Web', icon: '🌐', description: 'Web servers, applications, and frameworks', categories: ['web-server', 'app-server', 'web-application', 'framework'], color: 'var(--accent-cyan)' },
  { id: 'linux', label: 'Linux / Unix', icon: '🐧', description: 'Linux services, privilege escalation, and OS security', categories: ['remote-access', 'file-sharing', 'os-service'], platformFilter: 'linux', color: 'var(--accent-emerald)' },
  { id: 'windows', label: 'Windows / AD', icon: '🪟', description: 'Active Directory, Windows services, and enterprise infrastructure', categories: ['identity', 'remote-access', 'file-sharing'], platformFilter: 'windows', color: 'var(--accent-blue)' },
  { id: 'databases', label: 'Databases', icon: '🗄️', description: 'Relational databases, NoSQL, caches, and data stores', categories: ['database', 'cache'], color: 'var(--accent-violet)' },
  { id: 'network', label: 'Network Services', icon: '📡', description: 'DNS, SNMP, SMTP, and network infrastructure services', categories: ['network-service', 'mail-server'], color: 'var(--accent-amber)' },
  { id: 'cicd', label: 'CI/CD & DevOps', icon: '🔄', description: 'Continuous integration, deployment, and monitoring', categories: ['ci-cd', 'monitoring'], color: 'var(--accent-orange)' },
  { id: 'unknown', label: 'Unknown Services', icon: '❓', description: 'Investigate unidentified services and protocols', categories: ['unknown'], color: 'var(--text-muted)' },
];
