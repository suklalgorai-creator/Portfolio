const BASE_URL = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

/**
 * Prefixes root-relative public asset URLs (e.g. `/assets/...`) with Vite's
 * configured `base` path so assets load both at `/` (local dev) and under
 * subpaths such as `/Portfolio/` (GitHub Pages).
 */
export function assetPath(path) {
  if (!path || !path.startsWith('/') || path.startsWith('//')) return path;
  if (!BASE_URL) return path;
  if (path === BASE_URL || path.startsWith(`${BASE_URL}/`)) return path;
  return `${BASE_URL}${path}`;
}

/**
 * Strips Vite's configured `base` path from `window.location.pathname` so the
 * internal route matcher always sees `/`, `/projects`, `/about`, etc.
 */
export function stripBasePath(pathname) {
  let clean = pathname || '/';
  if (BASE_URL && (clean === BASE_URL || clean.startsWith(`${BASE_URL}/`))) {
    clean = clean.slice(BASE_URL.length) || '/';
  }
  clean = clean.replace(/\/+$/, '');
  return clean || '/';
}

/**
 * Prepends Vite's configured `base` path when writing URLs via `history.pushState`.
 */
export function withBasePath(pathname) {
  const clean = stripBasePath(pathname);
  if (!BASE_URL) return clean;
  return clean === '/' ? `${BASE_URL}/` : `${BASE_URL}${clean}`;
}
