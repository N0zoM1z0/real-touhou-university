import { joinAppUrl, resolveBasePath } from "../shared/url";

/**
 * Base path prefix when mounted under a subpath (e.g. Tailscale Funnel
 * `--set-path=/<slug>`). Evaluates to `""` when hosted at `/`.
 */
export const BASE_PATH: string = (() => {
  const baseHref = typeof document !== "undefined" ? document.querySelector("base")?.getAttribute("href") : null;
  const pathname = typeof location !== "undefined" ? location.pathname : "/";
  return resolveBasePath(pathname, baseHref);
})();

/** Resolve an app-relative path against `BASE_PATH`. */
export function appUrl(relPath: string): string {
  return joinAppUrl(BASE_PATH, relPath);
}
