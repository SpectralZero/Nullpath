// ============================================================
// NullPath Router — Client-Side History API Router
// ============================================================

import { withBase, stripBase } from './basePath.js';

const routes = {};
let currentRoute = null;
let onNavigateCallback = null;

export function registerRoute(path, handler) {
  routes[path] = handler;
}

export function navigate(path, pushState = true) {
  // Accept both base-relative ("/vault") and already-based URLs.
  const relative = stripBase(path);
  if (pushState) {
    window.history.pushState({ path: relative }, '', withBase(relative));
  }
  resolve(relative);
}

export function resolve(path) {
  path = stripBase(path || window.location.pathname);

  // Separate a trailing hash (e.g. /vault/note/x#heading) so it never
  // interferes with route matching, then scroll to the target element.
  let hash = '';
  const hashIndex = path.indexOf('#');
  if (hashIndex !== -1) {
    hash = path.slice(hashIndex + 1);
    path = path.slice(0, hashIndex);
  }

  currentRoute = path;

  // Vault pages use a wider content column so the reader fills big windows.
  const inner = document.getElementById('page-content');
  if (inner) {
    inner.classList.toggle('np-content__inner--wide', path === '/vault' || path.startsWith('/vault/') || path === '/library' || path.startsWith('/library/'));
  }
  
  // Try exact match first
  if (routes[path]) {
    routes[path]();
    if (onNavigateCallback) onNavigateCallback(path);
    if (hash) scrollToHash(hash);
    return;
  }

  // Try parameterized routes
  for (const [pattern, handler] of Object.entries(routes)) {
    const params = matchRoute(pattern, path);
    if (params) {
      handler(params);
      if (onNavigateCallback) onNavigateCallback(path);
      if (hash) scrollToHash(hash);
      return;
    }
  }

  // 404 fallback
  if (routes['*']) {
    routes['*']();
    if (hash) scrollToHash(hash);
  }
}

function scrollToHash(hash) {
  setTimeout(() => {
    const el = document.getElementById(decodeURIComponent(hash));
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, 80);
}

function matchRoute(pattern, path) {
  const patternParts = pattern.split('/');
  const pathParts = path.split('/');

  // Wildcard routes (e.g. /kb/:source/*) may have fewer pattern segments
  const hasWildcard = patternParts.includes('*');
  if (!hasWildcard && patternParts.length !== pathParts.length) return null;
  if (hasWildcard && pathParts.length < patternParts.length - 1) return null;

  const params = {};
  for (let i = 0; i < patternParts.length; i++) {
    if (patternParts[i] === '*') {
      // Collect all remaining path segments into a 'splat' param
      params.splat = pathParts.slice(i).map(decodeURIComponent).join('/');
      return params;
    } else if (patternParts[i].startsWith(':')) {
      if (i >= pathParts.length) return null;
      params[patternParts[i].slice(1)] = decodeURIComponent(pathParts[i]);
    } else if (patternParts[i] !== pathParts[i]) {
      return null;
    }
  }
  if (pathParts.length !== patternParts.length) return null;
  return params;
}

export function onNavigate(callback) {
  onNavigateCallback = callback;
}

export function getCurrentRoute() {
  return currentRoute;
}

// Initialize popstate listener
window.addEventListener('popstate', (e) => {
  resolve(stripBase(window.location.pathname));
});

// Intercept link clicks
document.addEventListener('click', (e) => {
  const link = e.target.closest('[data-link]');
  if (link) {
    e.preventDefault();
    const href = link.getAttribute('href');
    if (href) navigate(href);
  }
});
