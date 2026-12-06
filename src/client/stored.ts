/**
 * Safe, self-healing browser storage wrapper (Tweetcraft stored.js pattern).
 * Sanitizes corrupted keys on boot and wraps all calls in try/catch for
 * partitioned third-party X.com Player Card iframes.
 */
const RULES: Record<string, (v: string) => boolean> = {
  "regame.name": (v) => v.length > 0 && v.length <= 24 && !/[\x00-\x1f\x7f]/.test(v),
  "regame.skin": (v) => /^\d{1,3}$/.test(v),
  "regame.sid": (v) => /^[A-Za-z0-9_-]{4,64}$/.test(v),
  "regame.tok": (v) => v.length > 0 && v.length <= 256 && !/[\x00-\x1f\x7f]/.test(v),
};

export function cleanStored(): string[] {
  const dropped: string[] = [];
  if (typeof localStorage === "undefined") return dropped;
  try {
    for (const [k, valid] of Object.entries(RULES)) {
      const raw = localStorage.getItem(k);
      if (raw !== null && !valid(raw)) {
        localStorage.removeItem(k);
        dropped.push(k);
      }
    }
  } catch {}
  return dropped;
}

export function safeLocalGet(key: string): string {
  try {
    return localStorage.getItem(key) || "";
  } catch {
    return "";
  }
}

export function safeLocalSet(key: string, val: string): void {
  try {
    localStorage.setItem(key, val);
  } catch {}
}

export function safeSessionGet(key: string): string {
  try {
    return sessionStorage.getItem(key) || "";
  } catch {
    return "";
  }
}

export function safeSessionSet(key: string, val: string): void {
  try {
    sessionStorage.setItem(key, val);
  } catch {}
}
