// ============================================================
// NullPath Knowledge Browser
// Browse HackTricks, GTFOBins, PayloadsAllTheThings inline
// ============================================================

import { setPageContent } from '../app.js';
import { knowledgeIndex } from '../data/knowledge-index.js';

export function renderKnowledge() {
  setPageContent(`
    <div class="np-page-header">
      <h1 class="np-page-header__title">📚 Knowledge Base</h1>
      <p style="color: var(--text-secondary); margin-top: var(--space-2);">
        Browse the full HackTricks wiki, GTFOBins reference, and PayloadsAllTheThings — all rendered inline with images.
      </p>
    </div>

    <div style="display: flex; gap: var(--space-4); margin-top: var(--space-4); height: calc(100vh - 200px); min-height: 500px;">
      <!-- File Tree Sidebar -->
      <div id="kb-tree" style="width: 320px; min-width: 280px; overflow-y: auto; background: var(--bg-secondary); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: var(--space-3);">
        <div style="margin-bottom: var(--space-3);">
          <input id="kb-search" type="text" placeholder="Search files..." style="width: 100%; padding: 8px 12px; background: var(--bg-primary); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); color: var(--text-primary); font-size: 13px; outline: none;" />
        </div>
        <div id="kb-repos">
          ${Object.entries(knowledgeIndex).map(([id, repo]) => `
            <div class="kb-repo" style="margin-bottom: var(--space-3);">
              <div class="kb-repo-header" data-repo="${id}" style="display: flex; align-items: center; gap: 8px; padding: 8px; cursor: pointer; border-radius: var(--radius-sm); background: var(--bg-tertiary); transition: background 0.2s;">
                <span style="font-size: 18px;">${repo.icon}</span>
                <div style="flex: 1;">
                  <div style="font-weight: 700; font-size: 13px; color: var(--text-primary);">${repo.name}</div>
                  <div style="font-size: 11px; color: var(--text-muted);">${repo.count} files</div>
                </div>
                <span style="color: var(--text-muted); font-size: 14px; transition: transform 0.2s;" class="kb-chevron">▶</span>
              </div>
              <div id="kb-tree-${id}" class="kb-tree-content" style="display: none; margin-top: 4px; margin-left: 12px;"></div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Content Viewer -->
      <div id="kb-viewer" style="flex: 1; overflow-y: auto; background: var(--bg-secondary); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: var(--space-4);">
        <div id="kb-content" style="max-width: 900px;">
          <div style="text-align: center; padding: var(--space-8); color: var(--text-muted);">
            <div style="font-size: 48px; margin-bottom: var(--space-3);">📖</div>
            <div style="font-size: 16px; font-weight: 600;">Select a file to view</div>
            <div style="font-size: 13px; margin-top: var(--space-2);">
              Browse ${Object.values(knowledgeIndex).reduce((t, r) => t + r.count, 0).toLocaleString()} files across 3 security knowledge repositories
            </div>
          </div>
        </div>
      </div>
    </div>
  `);

  initKnowledgeBrowser();
}

function initKnowledgeBrowser() {
  // Repo expand/collapse
  document.querySelectorAll('.kb-repo-header').forEach(header => {
    header.addEventListener('click', () => {
      const repoId = header.dataset.repo;
      const content = document.getElementById('kb-tree-' + repoId);
      const chevron = header.querySelector('.kb-chevron');
      
      if (content.style.display === 'none') {
        content.style.display = 'block';
        chevron.style.transform = 'rotate(90deg)';
        // Lazy-render the tree
        if (!content.dataset.loaded) {
          const repo = knowledgeIndex[repoId];
          content.innerHTML = renderTree(repo.tree, repo.dir, 0);
          content.dataset.loaded = 'true';
          attachTreeListeners(content);
        }
      } else {
        content.style.display = 'none';
        chevron.style.transform = '';
      }
    });
  });

  // Search
  const searchInput = document.getElementById('kb-search');
  let searchTimeout;
  searchInput.addEventListener('input', () => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      const query = searchInput.value.toLowerCase().trim();
      if (query.length < 2) {
        // Reset visibility
        document.querySelectorAll('.kb-item').forEach(el => el.style.display = '');
        return;
      }
      // Filter tree items
      document.querySelectorAll('.kb-item').forEach(el => {
        const name = (el.dataset.name || '').toLowerCase();
        const path = (el.dataset.path || '').toLowerCase();
        if (name.includes(query) || path.includes(query)) {
          el.style.display = '';
          // Show parent directories
          let parent = el.parentElement;
          while (parent) {
            if (parent.classList && parent.classList.contains('kb-dir-content')) {
              parent.style.display = 'block';
            }
            parent = parent.parentElement;
          }
        } else {
          el.style.display = 'none';
        }
      });
      // Expand all repos
      document.querySelectorAll('.kb-tree-content').forEach(c => {
        c.style.display = 'block';
        if (!c.dataset.loaded) {
          const repoId = c.id.replace('kb-tree-', '');
          const repo = knowledgeIndex[repoId];
          c.innerHTML = renderTree(repo.tree, repo.dir, 0);
          c.dataset.loaded = 'true';
          attachTreeListeners(c);
        }
      });
    }, 200);
  });
}

function renderTree(entries, repoDir, depth) {
  if (!entries) return '';
  return entries.map(entry => {
    if (entry.type === 'dir') {
      return `
        <div class="kb-item kb-dir" data-name="${esc(entry.name)}" data-path="${esc(entry.path)}" style="margin-bottom: 1px;">
          <div class="kb-dir-toggle" style="display: flex; align-items: center; gap: 4px; padding: 3px 6px; cursor: pointer; border-radius: 3px; font-size: 12px; color: var(--text-secondary); transition: background 0.15s;" onmouseover="this.style.background='var(--bg-tertiary)'" onmouseout="this.style.background=''">
            <span class="kb-dir-arrow" style="font-size: 10px; transition: transform 0.15s; width: 12px;">▶</span>
            <span style="color: var(--accent-amber);">📁</span>
            <span style="flex: 1;">${esc(entry.name)}</span>
            <span style="font-size: 10px; color: var(--text-muted);">${entry.count}</span>
          </div>
          <div class="kb-dir-content" style="display: none; margin-left: 16px;">
            ${renderTree(entry.children, repoDir, depth + 1)}
          </div>
        </div>`;
    } else {
      const icon = entry.type === 'image' ? '🖼️' : getFileIcon(entry.ext);
      const sizeStr = entry.size > 1024*1024 ? (entry.size/1024/1024).toFixed(1)+'MB' 
        : entry.size > 1024 ? Math.round(entry.size/1024)+'KB' : entry.size+'B';
      return `
        <div class="kb-item kb-file" data-name="${esc(entry.name)}" data-path="${esc(entry.path)}" data-repo-dir="${esc(repoDir)}" data-ext="${entry.ext}" data-filetype="${entry.type}" style="margin-bottom: 1px;">
          <div class="kb-file-link" style="display: flex; align-items: center; gap: 4px; padding: 3px 6px 3px 28px; cursor: pointer; border-radius: 3px; font-size: 12px; color: var(--text-secondary); transition: background 0.15s;" onmouseover="this.style.background='var(--bg-tertiary)'" onmouseout="this.style.background=''">
            <span>${icon}</span>
            <span style="flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${esc(entry.name)}</span>
            <span style="font-size: 10px; color: var(--text-muted);">${sizeStr}</span>
          </div>
        </div>`;
    }
  }).join('');
}

function attachTreeListeners(container) {
  // Directory toggle
  container.querySelectorAll('.kb-dir-toggle').forEach(toggle => {
    toggle.addEventListener('click', () => {
      const dir = toggle.closest('.kb-dir');
      const content = dir.querySelector('.kb-dir-content');
      const arrow = toggle.querySelector('.kb-dir-arrow');
      if (content.style.display === 'none') {
        content.style.display = 'block';
        arrow.style.transform = 'rotate(90deg)';
      } else {
        content.style.display = 'none';
        arrow.style.transform = '';
      }
    });
  });

  // File click
  container.querySelectorAll('.kb-file-link').forEach(link => {
    link.addEventListener('click', () => {
      const item = link.closest('.kb-file');
      const filePath = item.dataset.path;
      const repoDir = item.dataset.repoDir;
      const ext = item.dataset.ext;
      const fileType = item.dataset.filetype;
      
      // Highlight active
      document.querySelectorAll('.kb-file-link').forEach(l => l.style.background = '');
      link.style.background = 'var(--bg-tertiary)';
      
      loadFile(repoDir + '/' + filePath, ext, fileType);
    });
  });
}

async function loadFile(path, ext, fileType) {
  const viewer = document.getElementById('kb-content');
  viewer.innerHTML = '<div style="text-align: center; padding: var(--space-6); color: var(--text-muted);"><div style="font-size: 24px;">⏳</div>Loading...</div>';

  if (fileType === 'image') {
    viewer.innerHTML = `
      <div style="text-align: center;">
        <div style="font-size: 12px; color: var(--text-muted); margin-bottom: var(--space-2); font-family: var(--font-mono);">${esc(path)}</div>
        <img src="/${path}" style="max-width: 100%; border-radius: var(--radius-md); border: 1px solid var(--border-subtle);" onerror="this.parentElement.innerHTML='<div style=\\'color: var(--text-muted);\\'>Image could not be loaded</div>'" />
      </div>`;
    return;
  }

  try {
    const resp = await fetch('/' + path);
    if (!resp.ok) throw new Error('HTTP ' + resp.status);
    const text = await resp.text();

    const fileName = path.split('/').pop();
    const breadcrumb = path.split('/').map(p => esc(p)).join(' <span style="color: var(--text-muted);">/</span> ');

    if (ext === '.md') {
      viewer.innerHTML = `
        <div style="font-size: 11px; color: var(--text-muted); margin-bottom: var(--space-3); font-family: var(--font-mono); word-break: break-all;">${breadcrumb}</div>
        <div class="kb-markdown">${renderMarkdown(text, path)}</div>`;
    } else {
      const lang = getLangClass(ext);
      viewer.innerHTML = `
        <div style="font-size: 11px; color: var(--text-muted); margin-bottom: var(--space-3); font-family: var(--font-mono); word-break: break-all;">${breadcrumb}</div>
        <pre style="background: var(--bg-primary); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: var(--space-3); overflow-x: auto; font-size: 12px; line-height: 1.6; color: var(--accent-cyan);"><code>${esc(text)}</code></pre>`;
    }
  } catch(e) {
    // Build a link to the original source website
    let originalUrl = '#';
    if (path.startsWith('hacktricks-source/')) {
      const cleanPath = path.replace('hacktricks-source/src/', '').replace(/\/README\.md$/, '').replace(/\.md$/, '');
      originalUrl = `https://book.hacktricks.wiki/en/${cleanPath}`;
    } else if (path.startsWith('gtfobins-source/')) {
      const binary = path.split('/').pop().replace('.md', '');
      originalUrl = `https://gtfobins.github.io/gtfobins/${binary}/`;
    } else if (path.startsWith('payloads-source/')) {
      const relPath = path.replace('payloads-source/', '');
      originalUrl = `https://github.com/swisskyrepo/PayloadsAllTheThings/tree/master/${relPath}`;
    }
    viewer.innerHTML = `
      <div style="text-align: center; padding: var(--space-6);">
        <div style="font-size: 40px; margin-bottom: var(--space-3);">📄</div>
        <div style="font-size: var(--text-md); font-weight: 600; color: var(--text-primary); margin-bottom: var(--space-2);">File Unavailable Locally</div>
        <p style="color: var(--text-secondary); font-size: var(--text-sm); max-width: 400px; margin: 0 auto var(--space-3); line-height: 1.6;">
          This file couldn't be loaded. You can view it on the original website.
        </p>
        <p style="color: var(--text-muted); font-size: var(--text-xs); margin-bottom: var(--space-4);">${esc(e.message)}</p>
        <a href="${originalUrl}" target="_blank" rel="noopener noreferrer"
          style="display: inline-flex; align-items: center; gap: 6px; padding: 8px 18px; background: linear-gradient(135deg, var(--accent-cyan), var(--accent-violet)); color: #fff; font-weight: 600; font-size: var(--text-sm); border-radius: var(--radius-md); text-decoration: none;">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          View on Original Site
        </a>
      </div>`;
  }
}

function renderMarkdown(md, filePath) {
  // Get the base directory for relative image paths
  const baseDir = filePath.substring(0, filePath.lastIndexOf('/'));

  // Simple but effective markdown renderer
  let html = md
    // Code blocks
    .replace(/```(\w*)\n([\s\S]*?)```/g, (_, lang, code) => 
      `<pre style="background: var(--bg-primary); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); padding: var(--space-3); overflow-x: auto; font-size: 12px; line-height: 1.6; color: var(--accent-cyan); margin: var(--space-3) 0;"><code>${esc(code.trim())}</code></pre>`)
    // Inline code
    .replace(/`([^`]+)`/g, '<code style="background: var(--bg-tertiary); padding: 1px 5px; border-radius: 3px; font-size: 12px; color: var(--accent-amber);">$1</code>')
    // Headers
    .replace(/^#### (.+)$/gm, '<h4 style="color: var(--text-primary); margin: var(--space-3) 0 var(--space-1); font-size: 14px;">$1</h4>')
    .replace(/^### (.+)$/gm, '<h3 style="color: var(--text-primary); margin: var(--space-4) 0 var(--space-2); font-size: 16px; border-bottom: 1px solid var(--border-subtle); padding-bottom: var(--space-1);">$1</h3>')
    .replace(/^## (.+)$/gm, '<h2 style="color: var(--accent-cyan); margin: var(--space-5) 0 var(--space-2); font-size: 18px; border-bottom: 1px solid var(--border-subtle); padding-bottom: var(--space-2);">$1</h2>')
    .replace(/^# (.+)$/gm, '<h1 style="color: var(--accent-cyan); margin: 0 0 var(--space-3); font-size: 22px;">$1</h1>')
    // Images - resolve relative paths
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, src) => {
      const resolvedSrc = src.startsWith('http') ? src : '/' + baseDir + '/' + src.replace(/^\.\//, '');
      return `<img src="${resolvedSrc}" alt="${esc(alt)}" style="max-width: 100%; border-radius: var(--radius-sm); margin: var(--space-2) 0; border: 1px solid var(--border-subtle);" onerror="this.style.display='none'" />`;
    })
    // Links
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener" style="color: var(--accent-cyan); text-decoration: underline;">$1</a>')
    // Bold
    .replace(/\*\*([^*]+)\*\*/g, '<strong style="color: var(--text-primary);">$1</strong>')
    // Italic
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    // Strikethrough
    .replace(/~~([^~]+)~~/g, '<del>$1</del>')
    // Tables
    .replace(/^\|(.+)\|$/gm, (match) => {
      const cells = match.split('|').filter(c => c.trim()).map(c => c.trim());
      if (cells.every(c => /^[-:]+$/.test(c))) return ''; // separator row
      return '<tr>' + cells.map(c => `<td style="padding: 6px 10px; border: 1px solid var(--border-subtle);">${c}</td>`).join('') + '</tr>';
    })
    // Blockquotes
    .replace(/^> (.+)$/gm, '<blockquote style="border-left: 3px solid var(--accent-cyan); padding-left: var(--space-3); margin: var(--space-2) 0; color: var(--text-secondary);">$1</blockquote>')
    // Unordered lists
    .replace(/^[\-\*] (.+)$/gm, '<li style="margin-left: 20px; margin-bottom: 2px;">$1</li>')
    // Ordered lists
    .replace(/^\d+\. (.+)$/gm, '<li style="margin-left: 20px; margin-bottom: 2px; list-style: decimal;">$1</li>')
    // Line breaks
    .replace(/\n\n/g, '<br/><br/>')
    // Horizontal rules
    .replace(/^---+$/gm, '<hr style="border: none; border-top: 1px solid var(--border-subtle); margin: var(--space-4) 0;" />');

  // Wrap table rows
  html = html.replace(/(<tr>[\s\S]*?<\/tr>)+/g, '<table style="width: 100%; border-collapse: collapse; margin: var(--space-3) 0; font-size: 12px;">$&</table>');

  return `<div style="line-height: 1.7; font-size: 14px; color: var(--text-secondary);">${html}</div>`;
}

function getFileIcon(ext) {
  const icons = {
    '.md': '📝', '.txt': '📄', '.yml': '⚙️', '.yaml': '⚙️', '.json': '📊',
    '.py': '🐍', '.rb': '💎', '.sh': '🐚', '.ps1': '💠', '.bat': '🖥️',
    '.php': '🐘', '.java': '☕', '.js': '🟡', '.go': '🔷', '.c': '🔵', '.cpp': '🔵',
    '.xml': '📰', '.html': '🌐', '.css': '🎨',
  };
  return icons[ext] || '📄';
}

function getLangClass(ext) {
  const map = { '.py': 'python', '.rb': 'ruby', '.sh': 'bash', '.js': 'javascript', '.json': 'json', '.yml': 'yaml', '.yaml': 'yaml' };
  return map[ext] || 'text';
}

function esc(str) {
  if (str == null) return '';
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
