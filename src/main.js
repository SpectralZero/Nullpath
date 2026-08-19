// ============================================================
// NullPath — Main Entry Point
// ============================================================

import './styles/design-system.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/masterplan.css';
import './styles/ambient.css';
import './styles/operator.css';
import './styles/polish.css';
import './styles/vault.css';
import './styles/library.css';
import './styles/settings.css';
import './styles/reader.css';

import { initializeData } from './data/index.js';
import { initializeSearch } from './search/searchEngine.js';
import { renderShell, updateActiveSidebar } from './app.js';
import { registerRoute, resolve, onNavigate } from './router.js';
import { stripBase } from './basePath.js';

// Page renderers
import { renderHome } from './pages/home.js';
import { renderTechnology } from './pages/technology.js';
import { renderFinding } from './pages/finding.js';
import { renderToolFamily } from './pages/toolFamily.js';
import { renderExplore } from './pages/explore.js';
import { renderUnknown } from './pages/unknown.js';
import { renderGraphExplorer } from './pages/graphExplorer.js';
import { renderRevShell } from './pages/revshell.js';

// ── Master Plan Page Renderers ──
import { renderToolDoc, renderToolIndex } from './pages/toolDoc.js';
import { renderDomainPage, renderDomainIndex } from './pages/domainPage.js';
import { renderPortEncyclopedia, renderPortPage } from './pages/portEncyclopedia.js';
import { renderMasteryIndex, renderMasterySection } from './pages/masteryPage.js';
import { renderBookmarks } from './pages/bookmarks.js';
import { renderKBIndex, renderKBSource, renderKBArticle } from './pages/kbViewer.js';
import { renderFlowIndex, renderFlowPage } from './pages/attackFlows.js';
import { renderVaultIndex, renderVaultFolder, renderVaultTag, renderVaultNote } from './pages/vault.js';
import { renderLibraryHome, renderLibraryCategory, renderLibraryArticle, renderMyNotes, renderMyNote } from './pages/library.js';
import { trackVisit } from './progress.js';
import { setupCommandPalette, addVaultCommands } from './commandPalette.js';
import { getVaultManifest } from './data/vault.js';
import { addSearchItems } from './search/searchEngine.js';
import { initTheme } from './themeEngine.js';
import { initReaderInteractions } from './lib/markdown/index.js';

// ── Initialize ────────────────────────────────────────────
console.log('[NullPath] Initializing...');
initializeData();
initializeSearch();
initTheme();

// Render app shell
renderShell();
setupCommandPalette();
initReaderInteractions();

// ── Register Routes ───────────────────────────────────────
registerRoute('/', renderHome);
registerRoute('/technology/:id', renderTechnology);
registerRoute('/finding/:id', renderFinding);
registerRoute('/tool/:id', renderToolFamily);
registerRoute('/explore/:id', renderExplore);
registerRoute('/unknown', renderUnknown);
registerRoute('/graph', renderGraphExplorer);
registerRoute('/revshell', renderRevShell);

// ── Master Plan Routes ──
registerRoute('/tools', renderToolIndex);
registerRoute('/tools/:id', (params) => renderToolDoc(params));
registerRoute('/domains', renderDomainIndex);
registerRoute('/domains/:id', (params) => renderDomainPage(params));
registerRoute('/ports', renderPortEncyclopedia);
registerRoute('/ports/:number', (params) => renderPortPage(params));
registerRoute('/mastery', renderMasteryIndex);
registerRoute('/mastery/:id', (params) => renderMasterySection(params));
registerRoute('/bookmarks', renderBookmarks);
registerRoute('/kb', renderKBIndex);
registerRoute('/kb/:id', (params) => renderKBSource(params));
registerRoute('/kb/:source/*', (params) => renderKBArticle(params));
registerRoute('/flows', renderFlowIndex);
registerRoute('/flows/:id', (params) => renderFlowPage(params));

// ── Unified Knowledge Library Routes ──
registerRoute('/library', renderLibraryHome);
registerRoute('/library/my-notes', renderMyNotes);
registerRoute('/library/my-notes/*', (params) => renderMyNote(params));
registerRoute('/library/:category', (params) => renderLibraryCategory(params));
registerRoute('/library/:category/*', (params) => renderLibraryArticle(params));

// ── Legacy Obsidian Vault Routes (keep working) ──
registerRoute('/vault', renderVaultIndex);
registerRoute('/vault/folder/:dir', (params) => renderVaultFolder(params));
registerRoute('/vault/tag/:tag', (params) => renderVaultTag(params));
registerRoute('/vault/note/:path', (params) => renderVaultNote(params));

registerRoute('*', renderHome);

// Track active sidebar on navigation
onNavigate((path) => {
  updateActiveSidebar(path);
  trackVisit(path);
  window.scrollTo(0, 0);
});

// Initial resolution
resolve(stripBase(window.location.pathname));
updateActiveSidebar(stripBase(window.location.pathname));

// Index vault notes into the global search + command palette once loaded
getVaultManifest().then(manifest => {
  if (!manifest) return;
  const countEl = document.getElementById('vault-sidebar-count');
  if (countEl) countEl.textContent = manifest.stats.notes;
  addSearchItems(manifest.notes.map(n => ({
    id: `vault-${n.path}`,
    type: 'vault',
    name: n.title,
    aliases: `${n.basename} ${n.tags.join(' ')}`,
    description: n.excerpt,
    category: n.dir || 'Vault',
    platforms: '',
    route: `/vault/note/${encodeURIComponent(n.path)}`,
  })));
  addVaultCommands(manifest);
});

console.log('[NullPath] Ready.');

