import { defineConfig } from 'vite';

// The GitHub Pages project site is served from /Nullpath/. Local dev and
// `preview` keep working because the base only changes for production builds.
// Override with BUILD_BASE (e.g. "/" for a user page or custom domain).
export default defineConfig(({ command }) => ({
  base: command === 'build' ? (process.env.BUILD_BASE || '/Nullpath/') : '/',
  server: {
    port: 3000,
    open: true,
  },
  // SPA fallback — all routes serve index.html
  appType: 'spa',
}));
