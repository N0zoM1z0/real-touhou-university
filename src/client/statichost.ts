/** Is there nobody behind this page to connect to? */
export function isStaticOnlyHost(): boolean {
  if (typeof location === "undefined") return false;
  const params = new URLSearchParams(location.search);
  if (params.has("ws") || params.has("multiplayer")) return false;
  if (params.has("solo") || params.has("local")) return true;
  if (location.protocol === "file:") return true;
  const h = location.hostname.toLowerCase();
  return h.endsWith(".github.io") || h.endsWith(".pages.dev") || h.endsWith(".netlify.app");
}
