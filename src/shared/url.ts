/** Strict RFC host[:port] validator (hostname, IPv4, or bracketed IPv6 + optional port). */
const VALID_HOST_RE =
  /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*|\[[0-9a-f:]+\])(?::(\d{1,5}))?$/i;

/** Escape characters unsafe inside double-quoted HTML attributes or text nodes. */
export function escapeHtmlAttr(val: string): string {
  return val.replace(/[&<>"']/g, (c) => {
    switch (c) {
      case "&": return "&amp;";
      case "<": return "&lt;";
      case ">": return "&gt;";
      case '"': return "&quot;";
      default: return "&#39;";
    }
  });
}

/** Validate a candidate HTTP Host / X-Forwarded-Host value. */
export function isValidHost(host: string): boolean {
  if (!host || host.length > 255) return false;
  const m = VALID_HOST_RE.exec(host);
  if (!m) return false;
  if (m[1] !== undefined) {
    const port = Number(m[1]);
    if (port < 1 || port > 65535) return false;
  }
  return true;
}

/** Normalize a configured base path (e.g. "foo/bar/" -> "/foo/bar", "/" -> ""). */
export function normalizeBasePath(raw: string | null | undefined): string {
  const trimmed = (raw ?? "").trim().replace(/\/+$/, "");
  if (!trimmed || trimmed === "/") return "";
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

/**
 * Derive the app's base path from an explicit `<base href>` (if present) or a
 * browser `location.pathname`. Strips trailing `/play` or `/index.html`.
 */
export function resolveBasePath(pathname: string, baseHref?: string | null): string {
  if (baseHref) {
    try {
      const parsed = new URL(baseHref, "http://localhost");
      return normalizeBasePath(parsed.pathname);
    } catch {
      return normalizeBasePath(baseHref);
    }
  }
  const stripped = pathname.replace(/\/(?:play|index\.html)?\/?$/, "");
  return normalizeBasePath(stripped);
}

/** Join a normalized base path with an app-relative path. */
export function joinAppUrl(basePath: string, relPath: string): string {
  const base = normalizeBasePath(basePath);
  const clean = relPath.replace(/^\/+/, "");
  return base ? `${base}/${clean}` : `/${clean}`;
}

/** Strip a configured base path prefix from an incoming request pathname. */
export function stripBasePath(pathname: string, basePath: string): string {
  const base = normalizeBasePath(basePath);
  if (!base) return pathname;
  if (pathname === base) return "/";
  if (pathname.startsWith(`${base}/`)) return pathname.slice(base.length) || "/";
  return pathname;
}

/** Resolve public request origin, validating X-Forwarded-Proto and X-Forwarded-Host strictly. */
export function resolveRequestOrigin(req: Request, url: URL): string {
  const rawProto = req.headers.get("x-forwarded-proto")?.split(",")[0]?.trim().toLowerCase();
  const proto = rawProto === "http" || rawProto === "https" ? `${rawProto}:` : url.protocol;
  const rawHost = req.headers.get("x-forwarded-host")?.split(",")[0]?.trim() ?? "";
  const host = isValidHost(rawHost) ? rawHost : url.host;
  return `${proto}//${host}`;
}
