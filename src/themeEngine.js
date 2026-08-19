// ============================================================
// NullPath Theme Engine — Multi-theme support with user prefs
// ============================================================

const THEME_KEY = 'nullpath_theme';
const PREFS_KEY = 'nullpath_prefs';

export const THEMES = {
  'deep-ocean': {
    id: 'deep-ocean',
    name: 'Deep Ocean',
    icon: '🌊',
    description: 'The classic dark theme — calm, deep, and focused',
    vars: {
      '--bg-deep':        'hsl(222, 47%, 5%)',
      '--bg-primary':     'hsl(222, 40%, 8%)',
      '--bg-secondary':   'hsl(222, 35%, 12%)',
      '--bg-tertiary':    'hsl(222, 30%, 16%)',
      '--bg-quaternary':  'hsl(222, 25%, 20%)',
      '--bg-glass':       'hsla(222, 40%, 15%, 0.6)',
      '--bg-glass-hover': 'hsla(222, 40%, 18%, 0.75)',
      '--bg-glass-active':'hsla(222, 40%, 22%, 0.8)',
      '--border-subtle':  'hsla(215, 20%, 30%, 0.3)',
      '--border-default': 'hsla(215, 20%, 35%, 0.4)',
      '--border-strong':  'hsla(215, 20%, 45%, 0.5)',
      '--border-glow':    'hsla(185, 80%, 55%, 0.3)',
      '--text-primary':   'hsl(210, 40%, 96%)',
      '--text-secondary': 'hsl(215, 20%, 65%)',
      '--text-muted':     'hsl(215, 15%, 45%)',
      '--text-inverse':   'hsl(222, 47%, 5%)',
      '--accent-cyan':    'hsl(185, 80%, 55%)',
      '--accent-emerald': 'hsl(160, 70%, 50%)',
      '--accent-amber':   'hsl(38, 92%, 60%)',
      '--accent-rose':    'hsl(350, 80%, 60%)',
      '--accent-violet':  'hsl(265, 70%, 65%)',
      '--accent-blue':    'hsl(215, 80%, 60%)',
      '--accent-orange':  'hsl(20, 90%, 55%)',
    }
  },
  'crimson-operator': {
    id: 'crimson-operator',
    name: 'Crimson Operator',
    icon: '🔴',
    description: 'Tactical dark theme with red & amber accents',
    vars: {
      '--bg-deep':        'hsl(0, 15%, 5%)',
      '--bg-primary':     'hsl(0, 12%, 8%)',
      '--bg-secondary':   'hsl(0, 10%, 12%)',
      '--bg-tertiary':    'hsl(0, 8%, 16%)',
      '--bg-quaternary':  'hsl(0, 6%, 20%)',
      '--bg-glass':       'hsla(0, 12%, 14%, 0.6)',
      '--bg-glass-hover': 'hsla(0, 12%, 18%, 0.75)',
      '--bg-glass-active':'hsla(0, 12%, 22%, 0.8)',
      '--border-subtle':  'hsla(0, 10%, 30%, 0.3)',
      '--border-default': 'hsla(0, 10%, 35%, 0.4)',
      '--border-strong':  'hsla(0, 10%, 45%, 0.5)',
      '--border-glow':    'hsla(0, 80%, 55%, 0.3)',
      '--text-primary':   'hsl(0, 10%, 95%)',
      '--text-secondary': 'hsl(0, 8%, 65%)',
      '--text-muted':     'hsl(0, 5%, 45%)',
      '--text-inverse':   'hsl(0, 15%, 5%)',
      '--accent-cyan':    'hsl(350, 85%, 60%)',
      '--accent-emerald': 'hsl(38, 90%, 55%)',
      '--accent-amber':   'hsl(28, 95%, 58%)',
      '--accent-rose':    'hsl(350, 80%, 55%)',
      '--accent-violet':  'hsl(330, 60%, 60%)',
      '--accent-blue':    'hsl(20, 85%, 55%)',
      '--accent-orange':  'hsl(15, 90%, 55%)',
    }
  },
  'midnight-purple': {
    id: 'midnight-purple',
    name: 'Midnight Purple',
    icon: '🟣',
    description: 'Rich dark theme with purple & gold accents',
    vars: {
      '--bg-deep':        'hsl(260, 30%, 5%)',
      '--bg-primary':     'hsl(260, 25%, 9%)',
      '--bg-secondary':   'hsl(260, 20%, 13%)',
      '--bg-tertiary':    'hsl(260, 18%, 17%)',
      '--bg-quaternary':  'hsl(260, 15%, 21%)',
      '--bg-glass':       'hsla(260, 25%, 16%, 0.6)',
      '--bg-glass-hover': 'hsla(260, 25%, 20%, 0.75)',
      '--bg-glass-active':'hsla(260, 25%, 24%, 0.8)',
      '--border-subtle':  'hsla(260, 15%, 35%, 0.3)',
      '--border-default': 'hsla(260, 15%, 40%, 0.4)',
      '--border-strong':  'hsla(260, 15%, 50%, 0.5)',
      '--border-glow':    'hsla(280, 70%, 60%, 0.3)',
      '--text-primary':   'hsl(260, 20%, 95%)',
      '--text-secondary': 'hsl(260, 12%, 65%)',
      '--text-muted':     'hsl(260, 8%, 45%)',
      '--text-inverse':   'hsl(260, 30%, 5%)',
      '--accent-cyan':    'hsl(280, 75%, 65%)',
      '--accent-emerald': 'hsl(160, 60%, 50%)',
      '--accent-amber':   'hsl(45, 90%, 60%)',
      '--accent-rose':    'hsl(340, 75%, 58%)',
      '--accent-violet':  'hsl(270, 80%, 70%)',
      '--accent-blue':    'hsl(220, 70%, 60%)',
      '--accent-orange':  'hsl(30, 85%, 55%)',
    }
  },
  'arctic-light': {
    id: 'arctic-light',
    name: 'Arctic Light',
    icon: '❄️',
    description: 'Clean light theme for daytime reading',
    vars: {
      '--bg-deep':        'hsl(210, 20%, 97%)',
      '--bg-primary':     'hsl(210, 20%, 95%)',
      '--bg-secondary':   'hsl(210, 15%, 92%)',
      '--bg-tertiary':    'hsl(210, 12%, 88%)',
      '--bg-quaternary':  'hsl(210, 10%, 84%)',
      '--bg-glass':       'hsla(210, 20%, 98%, 0.75)',
      '--bg-glass-hover': 'hsla(210, 20%, 95%, 0.85)',
      '--bg-glass-active':'hsla(210, 20%, 90%, 0.9)',
      '--border-subtle':  'hsla(210, 10%, 75%, 0.4)',
      '--border-default': 'hsla(210, 10%, 70%, 0.5)',
      '--border-strong':  'hsla(210, 10%, 60%, 0.6)',
      '--border-glow':    'hsla(200, 80%, 50%, 0.3)',
      '--text-primary':   'hsl(210, 30%, 15%)',
      '--text-secondary': 'hsl(210, 15%, 40%)',
      '--text-muted':     'hsl(210, 10%, 60%)',
      '--text-inverse':   'hsl(210, 20%, 97%)',
      '--accent-cyan':    'hsl(200, 85%, 45%)',
      '--accent-emerald': 'hsl(160, 75%, 38%)',
      '--accent-amber':   'hsl(38, 92%, 48%)',
      '--accent-rose':    'hsl(350, 80%, 50%)',
      '--accent-violet':  'hsl(265, 70%, 55%)',
      '--accent-blue':    'hsl(215, 80%, 50%)',
      '--accent-orange':  'hsl(20, 90%, 48%)',
    }
  },
  'matrix-green': {
    id: 'matrix-green',
    name: 'Matrix',
    icon: '💚',
    description: 'Classic green-on-black hacker aesthetic',
    vars: {
      '--bg-deep':        'hsl(120, 15%, 3%)',
      '--bg-primary':     'hsl(120, 12%, 6%)',
      '--bg-secondary':   'hsl(120, 10%, 10%)',
      '--bg-tertiary':    'hsl(120, 8%, 14%)',
      '--bg-quaternary':  'hsl(120, 6%, 18%)',
      '--bg-glass':       'hsla(120, 12%, 10%, 0.6)',
      '--bg-glass-hover': 'hsla(120, 12%, 14%, 0.75)',
      '--bg-glass-active':'hsla(120, 12%, 18%, 0.8)',
      '--border-subtle':  'hsla(120, 15%, 25%, 0.3)',
      '--border-default': 'hsla(120, 15%, 30%, 0.4)',
      '--border-strong':  'hsla(120, 15%, 40%, 0.5)',
      '--border-glow':    'hsla(120, 80%, 50%, 0.3)',
      '--text-primary':   'hsl(120, 60%, 80%)',
      '--text-secondary': 'hsl(120, 25%, 55%)',
      '--text-muted':     'hsl(120, 15%, 35%)',
      '--text-inverse':   'hsl(120, 15%, 3%)',
      '--accent-cyan':    'hsl(120, 80%, 55%)',
      '--accent-emerald': 'hsl(140, 70%, 50%)',
      '--accent-amber':   'hsl(60, 80%, 50%)',
      '--accent-rose':    'hsl(0, 70%, 55%)',
      '--accent-violet':  'hsl(120, 50%, 60%)',
      '--accent-blue':    'hsl(150, 60%, 50%)',
      '--accent-orange':  'hsl(90, 70%, 45%)',
    }
  },
};

// Default user preferences
const DEFAULT_PREFS = {
  fontSize: 'normal',  // 'compact', 'normal', 'large'
  sidebarCollapsed: false,
  rightPanelCollapsed: false,
  reducedMotion: false,
};

let currentTheme = null;
let prefs = null;
let themeListeners = [];

// ── Initialization ──────────────────────────────────────

export function initTheme() {
  const savedId = localStorage.getItem(THEME_KEY) || 'deep-ocean';
  applyTheme(savedId);
  prefs = loadPrefs();
  applyPrefs();
}

export function getTheme() {
  return currentTheme || THEMES['deep-ocean'];
}

export function getThemeId() {
  return (currentTheme || THEMES['deep-ocean']).id;
}

export function applyTheme(id) {
  const theme = THEMES[id];
  if (!theme) return;
  currentTheme = theme;
  localStorage.setItem(THEME_KEY, id);

  const root = document.documentElement;
  for (const [key, value] of Object.entries(theme.vars)) {
    root.style.setProperty(key, value);
  }
  // Also set dim/bg variants dynamically
  updateDimVars(theme);

  // Update body class for theme-specific overrides
  document.body.className = document.body.className
    .replace(/theme-\S+/g, '')
    .trim() + ` theme-${id}`;

  themeListeners.forEach(fn => fn(theme));
}

function updateDimVars(theme) {
  const root = document.documentElement;
  // Create dim versions from the accent colors
  const accents = ['cyan', 'emerald', 'amber', 'rose', 'violet', 'blue', 'orange'];
  accents.forEach(name => {
    const val = theme.vars[`--accent-${name}`];
    if (val) {
      // Extract HSL values and create a dim version
      const match = val.match(/hsl\(([^)]+)\)/);
      if (match) {
        root.style.setProperty(`--accent-${name}-dim`, `hsla(${match[1]}, 0.15)`);
      }
    }
  });
}

export function onThemeChange(fn) {
  themeListeners.push(fn);
}

// ── User Preferences ────────────────────────────────────

function loadPrefs() {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    return raw ? { ...DEFAULT_PREFS, ...JSON.parse(raw) } : { ...DEFAULT_PREFS };
  } catch {
    return { ...DEFAULT_PREFS };
  }
}

function savePrefs() {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch { /* silently fail */ }
}

export function getPrefs() {
  if (!prefs) prefs = loadPrefs();
  return { ...prefs };
}

export function setPref(key, value) {
  if (!prefs) prefs = loadPrefs();
  prefs[key] = value;
  savePrefs();
  applyPrefs();
}

function applyPrefs() {
  if (!prefs) return;
  const root = document.documentElement;

  // Font size
  const sizes = { compact: '14px', normal: '16px', large: '18px' };
  root.style.fontSize = sizes[prefs.fontSize] || '16px';

  // Reduced motion
  if (prefs.reducedMotion) {
    root.classList.add('reduce-motion');
  } else {
    root.classList.remove('reduce-motion');
  }
}

// ── Settings Modal ──────────────────────────────────────

export function renderSettingsModal() {
  const current = getTheme();
  const p = getPrefs();

  return `
    <div class="np-modal-overlay" id="settings-modal-overlay">
      <div class="np-modal np-modal--settings" id="settings-modal">
        <div class="np-modal__header">
          <h2 class="np-modal__title">⚙️ Settings</h2>
          <button class="np-modal__close" id="settings-close" aria-label="Close settings">×</button>
        </div>
        <div class="np-modal__body">
          <div class="np-settings-section">
            <div class="np-settings-section__title">🎨 Theme</div>
            <div class="np-settings-themes" id="theme-picker">
              ${Object.values(THEMES).map(t => `
                <button class="np-settings-theme ${t.id === current.id ? 'is-active' : ''}"
                  data-theme="${t.id}" title="${t.description}">
                  <span class="np-settings-theme__icon">${t.icon}</span>
                  <span class="np-settings-theme__name">${t.name}</span>
                  ${t.id === current.id ? '<span class="np-settings-theme__check">✓</span>' : ''}
                </button>
              `).join('')}
            </div>
          </div>
          <div class="np-settings-section">
            <div class="np-settings-section__title">📐 Display</div>
            <div class="np-settings-row">
              <label>Font Size</label>
              <div class="np-settings-toggle-group" id="font-size-picker">
                ${['compact', 'normal', 'large'].map(s => `
                  <button class="np-settings-toggle ${p.fontSize === s ? 'is-active' : ''}" data-size="${s}">
                    ${s.charAt(0).toUpperCase() + s.slice(1)}
                  </button>
                `).join('')}
              </div>
            </div>
            <div class="np-settings-row">
              <label>Reduce Animations</label>
              <button class="np-settings-switch ${p.reducedMotion ? 'is-on' : ''}" id="reduce-motion-toggle">
                <span class="np-settings-switch__track">
                  <span class="np-settings-switch__thumb"></span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function setupSettingsModal() {
  const overlay = document.getElementById('settings-modal-overlay');
  if (!overlay) return;

  // Close
  const close = () => {
    overlay.classList.add('closing');
    setTimeout(() => overlay.remove(), 200);
  };
  document.getElementById('settings-close')?.addEventListener('click', close);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });

  // Theme picker
  document.getElementById('theme-picker')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-theme]');
    if (!btn) return;
    applyTheme(btn.dataset.theme);
    // Refresh the modal
    const modal = document.getElementById('settings-modal');
    if (modal) {
      const parent = overlay.parentNode;
      close();
      setTimeout(() => openSettingsModal(), 50);
    }
  });

  // Font size
  document.getElementById('font-size-picker')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-size]');
    if (!btn) return;
    setPref('fontSize', btn.dataset.size);
    document.querySelectorAll('#font-size-picker .np-settings-toggle').forEach(b => {
      b.classList.toggle('is-active', b.dataset.size === btn.dataset.size);
    });
  });

  // Reduced motion
  document.getElementById('reduce-motion-toggle')?.addEventListener('click', (e) => {
    const btn = e.currentTarget;
    const newVal = !getPrefs().reducedMotion;
    setPref('reducedMotion', newVal);
    btn.classList.toggle('is-on', newVal);
  });
}

export function openSettingsModal() {
  // Remove any existing modal
  document.getElementById('settings-modal-overlay')?.remove();

  const div = document.createElement('div');
  div.innerHTML = renderSettingsModal();
  document.body.appendChild(div.firstElementChild);
  setupSettingsModal();
}
