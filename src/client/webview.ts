/**
 * Mobile In-App WebView detection & platform-specific browser escape hatch
 * (inspired by Spawn's `spawn-handoff-at-parse` / `mobile-webview-handoff.md`).
 */
const IAB_RE =
  /FBAN|FBAV|FB_IAB|Instagram|Twitter|Line\/|BytedanceWebview|TikTok|musical_ly|trill_|Snapchat|LinkedInApp|MicroMessenger|KAKAOTALK|Pinterest|Barcelona|; wv\)|IABMV/i;

export type WebViewKind = "none" | "x-android" | "x-ios" | "android-intent" | "ios-safari";

export function detectWebView(ua = typeof navigator !== "undefined" ? navigator.userAgent : ""): WebViewKind {
  if (typeof window !== "undefined" && window.matchMedia?.("(display-mode: standalone)").matches) {
    return "none";
  }
  if (!IAB_RE.test(ua)) return "none";
  const isTwitter = /\bTwitter/i.test(ua);
  const isAndroid = /Android/i.test(ua);
  const isIOS = /iPhone|iPad|iPod/i.test(ua);

  if (isTwitter && isAndroid) return "x-android";
  if (isTwitter && isIOS) return "x-ios";
  if (isAndroid) return "android-intent";
  if (isIOS) return "ios-safari";
  return "none";
}

function tryWithFallback(primaryUrl: string, fallbackUrl: string, timeoutMs = 700): void {
  let cancelled = false;
  const onVis = () => {
    if (document.hidden) {
      cancelled = true;
      document.removeEventListener("visibilitychange", onVis);
    }
  };
  document.addEventListener("visibilitychange", onVis);
  location.href = primaryUrl;
  setTimeout(() => {
    document.removeEventListener("visibilitychange", onVis);
    if (!cancelled && !document.hidden) location.href = fallbackUrl;
  }, timeoutMs);
}

/**
 * Attempts to open `targetUrl` in the user's real OS browser.
 * Returns a hint string if the host app blocks deep-link breakouts (e.g. X mobile WebView).
 */
export function escapeWebView(targetUrl: string, onBlocked?: (hint: string) => void): string | null {
  const kind = detectWebView();
  if (kind === "none") {
    window.open(targetUrl, "_blank", "noopener");
    return null;
  }

  const parsed = new URL(targetUrl, location.origin);
  if (kind === "android-intent") {
    parsed.searchParams.set("ho", "a0");
    const safePath = `${parsed.pathname}${parsed.search}`.replaceAll(";", "%3B");
    const intentUrl =
      `intent://${parsed.host}${safePath}${parsed.hash}` +
      `#Intent;scheme=${parsed.protocol.replace(":", "")};package=com.android.chrome;` +
      `S.browser_fallback_url=${encodeURIComponent(parsed.href)};end`;
    if (typeof document !== "undefined" && document.body) {
      for (const old of Array.from(document.querySelectorAll("iframe[data-regame-handoff]"))) {
        old.remove();
      }
      const frame = document.createElement("iframe");
      frame.setAttribute("data-regame-handoff", "");
      frame.setAttribute("aria-hidden", "true");
      frame.tabIndex = -1;
      frame.style.display = "none";
      let left = false;
      const cleanup = () => {
        window.clearTimeout(timer);
        document.removeEventListener("visibilitychange", onHide);
        window.removeEventListener("pagehide", onHide);
        window.removeEventListener("blur", onBlur);
        frame.remove();
      };
      const onBlur = () => { left = true; };
      const onHide = () => {
        if (document.visibilityState !== "visible") {
          left = true;
          cleanup();
        }
      };
      const timer = window.setTimeout(() => {
        const stillHere = !left && document.visibilityState === "visible";
        cleanup();
        if (stillHere && onBlocked) {
          try { navigator.clipboard?.writeText(targetUrl).catch(() => {}); } catch {}
          onBlocked("Link copied! Tap the ⋮ menu → Open in browser.");
        }
      }, 2500);
      document.addEventListener("visibilitychange", onHide);
      window.addEventListener("pagehide", onHide);
      window.addEventListener("blur", onBlur);
      frame.src = intentUrl;
      document.body.appendChild(frame);
    } else {
      location.href = intentUrl;
    }
    return null;
  }

  if (kind === "ios-safari") {
    parsed.searchParams.set("ho", "o0");
    const safariUrl = `x-safari-${parsed.protocol}//${parsed.host}${parsed.pathname}${parsed.search}${parsed.hash}`;
    const isTikTok = /BytedanceWebview|TikTok|musical_ly|trill_/i.test(navigator.userAgent);
    if (isTikTok) {
      const chromeScheme = parsed.protocol === "https:" ? "googlechromes://" : "googlechrome://";
      tryWithFallback(safariUrl, `${chromeScheme}${parsed.host}${parsed.pathname}${parsed.search}${parsed.hash}`);
    } else {
      location.href = safariUrl;
    }
    return null;
  }

  // X Android & X iOS block intent:// and x-safari-https:// — stamp ?ho=h3, copy link & show host-menu hint
  if (kind === "x-android" && typeof window !== "undefined") {
    try {
      const cur = new URL(window.location.href);
      if (!cur.searchParams.has("ho")) {
        cur.searchParams.set("ho", "h3");
        window.history.replaceState(window.history.state, "", cur.href);
      }
    } catch {}
  }
  try {
    navigator.clipboard?.writeText(targetUrl).catch(() => {});
  } catch {}
  return kind === "x-android"
    ? "Link copied! Tap the ⋮ menu → Open in Chrome."
    : "Link copied! Tap Share → Open in Safari.";
}
