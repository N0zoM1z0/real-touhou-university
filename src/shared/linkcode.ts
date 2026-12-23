/**
 * What goes into a link (`linkcode.ts`): bytes, a sum to catch a mangled copy, and an alphabet that survives being pasted.
 * Nothing in a link is ever sent to the server.
 */
export const encoder = new TextEncoder();

/** Single-line text that fits in `maxBytes` of UTF-8 without splitting a character. */
export function cleanText(raw: string, maxBytes: number): string {
  const flat = raw.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2066-\u2069\ufeff]/g, " ").replace(/\s+/g, " ").trim();
  let out = "";
  let n = 0;
  for (const ch of flat) {
    n += encoder.encode(ch).length;
    if (n > maxBytes) break;
    out += ch;
  }
  return out.trim();
}

const B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";

function toBase64Url(bytes: Uint8Array): string {
  let s = "";
  for (let i = 0; i < bytes.length; i += 3) {
    const n = bytes.length - i;
    const v = (bytes[i]! << 16) | ((bytes[i + 1] ?? 0) << 8) | (bytes[i + 2] ?? 0);
    s += B64[(v >> 18) & 63]! + B64[(v >> 12) & 63]!;
    if (n > 1) s += B64[(v >> 6) & 63]!;
    if (n > 2) s += B64[v & 63]!;
  }
  return s;
}

function fromBase64Url(s: string): Uint8Array | null {
  if (s.length % 4 === 1) return null;
  const out = new Uint8Array(Math.floor((s.length * 3) / 4));
  let acc = 0;
  let bits = 0;
  let o = 0;
  for (let i = 0; i < s.length; i++) {
    const v = B64.indexOf(s[i]!);
    if (v < 0) return null;
    acc = ((acc << 6) | v) & 0xffffff;
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      out[o++] = (acc >> bits) & 255;
    }
  }
  return out;
}

function fletcher16(bytes: Uint8Array, len: number): number {
  let a = 1;
  let b = 0;
  for (let i = 0; i < len; i++) {
    a = (a + bytes[i]!) % 255;
    b = (b + a) % 255;
  }
  return (b << 8) | a;
}

export function seal(body: number[]): string {
  const bytes = new Uint8Array(body.length + 2);
  bytes.set(body);
  const sum = fletcher16(bytes, body.length);
  bytes[body.length] = sum >> 8;
  bytes[body.length + 1] = sum & 255;
  return toBase64Url(bytes);
}

export function unseal(s: string, maxChars: number): Uint8Array | null {
  if (s.length === 0 || s.length > maxChars) return null;
  const bytes = fromBase64Url(s);
  if (!bytes || bytes.length < 3) return null;
  const n = bytes.length - 2;
  return fletcher16(bytes, n) === ((bytes[n]! << 8) | bytes[n + 1]!) ? bytes.subarray(0, n) : null;
}

