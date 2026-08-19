// ============================================================
// NullPath — Base path helper
// The app can be served from the domain root (local dev, custom
// domain) OR from a project sub-path on GitHub Pages
// (https://<user>.github.io/Nullpath/). Vite injects the correct
// base via import.meta.env.BASE_URL; these helpers keep runtime
// routes, fetches, and asset URLs correct in both cases.
// ============================================================

// e.g. "" at root, or "/Nullpath" under a project page.
export const BASE = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');

// Prefix an absolute in-app path ("/vault/x") with the base.
// Leaves external URLs, data:, #anchors and relative paths untouched.
export function withBase(path) {
  if (!path) return path;
  if (/^([a-z][a-z0-9+.-]*:|\/\/)/i.test(path) || path.startsWith('#') || path.startsWith('data:')) return path;
  if (!path.startsWith('/')) return path;
  if (BASE && path.startsWith(BASE + '/')) return path; // already prefixed
  return BASE + path;
}

// Remove the base prefix from a location pathname so the router can
// match its base-relative route table ("/vault/...").
export function stripBase(path) {
  if (!path) return '/';
  if (BASE && (path === BASE || path.startsWith(BASE + '/'))) {
    return path.slice(BASE.length) || '/';
  }
  return path;
}
