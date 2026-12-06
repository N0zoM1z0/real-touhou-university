/**
 * Zero-OAuth Tweet-to-Verify helper (shared by Bun server.ts and Cloudflare worker.ts).
 * Uses X's public oEmbed endpoint (no paid X API key / OAuth required) to verify
 * that a posted tweet contains the player's 5-char nonce code and extract their @handle.
 */
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export class TweetVerifier {
  private pending = new Map<string, { code: string; expiresAt: number }>();
  private lastPruneAt = 0;

  private pruneExpired(now: number): void {
    if (now - this.lastPruneAt < 60_000 && this.pending.size < 512) return;
    this.lastPruneAt = now;
    for (const [k, rec] of this.pending) {
      if (rec.expiresAt <= now) this.pending.delete(k);
    }
    // Hard cap to prevent unbounded memory growth under bot probing
    while (this.pending.size > 2048) {
      const oldest = this.pending.keys().next().value;
      if (oldest === undefined) break;
      this.pending.delete(oldest);
    }
  }

  issueCode(sessionId: string): string {
    const sid = sessionId.trim().slice(0, 64);
    const now = Date.now();
    this.pruneExpired(now);
    const existing = this.pending.get(sid);
    if (existing && existing.expiresAt > now + 60_000) return existing.code;

    const bytes = new Uint8Array(5);
    crypto.getRandomValues(bytes);
    let code = "";
    for (let i = 0; i < 5; i++) {
      code += ALPHABET[bytes[i] % ALPHABET.length];
    }
    this.pending.set(sid, { code, expiresAt: now + 15 * 60_000 });
    return code;
  }

  async verify(sessionId: string, tweetUrl: string): Promise<{ ok: boolean; handle?: string; error?: string }> {
    const rec = this.pending.get(sessionId.trim().slice(0, 64));
    if (!rec || rec.expiresAt < Date.now()) {
      return { ok: false, error: "Verification code expired — generate a new code." };
    }

    const m = tweetUrl.trim().match(/^https?:\/\/(?:www\.)?(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)/i);
    if (!m) {
      return { ok: false, error: "Paste a valid x.com/<handle>/status/<id> URL." };
    }
    const handle = m[1];
    const canonical = `https://twitter.com/${handle}/status/${m[2]}`;

    try {
      const oembed = await fetch(`https://publish.twitter.com/oembed?omit_script=1&url=${encodeURIComponent(canonical)}`, {
        signal: AbortSignal.timeout(5000),
      });
      if (!oembed.ok) {
        return { ok: false, error: `Could not fetch tweet (HTTP ${oembed.status}). Make sure it is public.` };
      }
      const cl = Number(oembed.headers.get("content-length") ?? 0);
      if (cl > 131072) {
        return { ok: false, error: "Unexpectedly large oEmbed response." };
      }
      const data = (await oembed.json()) as { html?: string; author_url?: string };
      // Strip HTML tags so code must appear in tweet text, not tag attributes/URLs
      const textOnly = (data.html ?? "").replace(/<[^>]+>/g, " ");
      if (!textOnly.toUpperCase().includes(rec.code)) {
        return { ok: false, error: `Tweet does not contain code ${rec.code}.` };
      }
      const authorMatch = (data.author_url ?? "").match(/\/([A-Za-z0-9_]{1,15})\/?$/i);
      if (!authorMatch) {
        return { ok: false, error: "Could not confirm tweet author handle from X oEmbed." };
      }
      this.pending.delete(sessionId.trim().slice(0, 64));
      return { ok: true, handle: `@${authorMatch[1]}` };
    } catch (err) {
      return { ok: false, error: `Verification lookup failed: ${String(err)}` };
    }
  }
}
