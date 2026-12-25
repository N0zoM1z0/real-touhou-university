import path from "node:path";
import crypto from "node:crypto";
import { readdirSync, readFileSync, statSync, watch } from "node:fs";
import { brotliCompressSync, constants as zlibConstants, gzipSync } from "node:zlib";
import { channelPolicyFrom, parseChannel, pickChannel } from "../shared/channels";
import { InteriorDef, registerInteriors } from "../shared/interiors";
import { WorldData } from "../shared/grid";
import { RoomConfig, RoomSocket, TownRoomEngine } from "../shared/room";
import { seasonAbroad } from "../shared/season";
import { escapeHtmlAttr, normalizeBasePath, resolveRequestOrigin, stripBasePath } from "../shared/url";
import { TweetVerifier } from "../shared/verify";
import { bootChunks, preloadTags } from "./preload";

const PORT = Number(process.env.PORT ?? 3000);
const BASE_PATH = normalizeBasePath(process.env.BASE_PATH);
const PUBLIC_DIR = path.resolve(import.meta.dir, "../../public");
const CONTENT_DIR = path.join(PUBLIC_DIR, "content");
const INDEX_HTML = readFileSync(path.join(PUBLIC_DIR, "index.html"), "utf8");
const TILES_PATH = path.join(CONTENT_DIR, "world/tiles.json");

// TS 5.7+ strict Uint8Array<ArrayBufferLike> view helper for Node crypto/zlib calls
function asBytes(buf: Buffer | Uint8Array): Uint8Array<ArrayBuffer> {
  return new Uint8Array(buf.buffer as ArrayBuffer, buf.byteOffset, buf.byteLength);
}

let contentVersion = 1;
function scanContentHashes(): Record<string, string> {
  const hashes: Record<string, string> = {};
  function walk(dir: string, relBase: string): void {
    for (const entry of readdirSync(dir)) {
      if (entry.startsWith(".")) continue;
      const full = path.join(dir, entry);
      const rel = relBase ? `${relBase}/${entry}` : entry;
      if (statSync(full).isDirectory()) walk(full, rel);
      else hashes[rel] = crypto.createHash("sha256").update(asBytes(readFileSync(full))).digest("hex").slice(0, 10);
    }
  }
  walk(CONTENT_DIR, "");
  return hashes;
}

let contentHashes = scanContentHashes();
let initialWorld: WorldData = JSON.parse(readFileSync(path.join(CONTENT_DIR, "world/walkable.json"), "utf8"));
let initialConfig: RoomConfig = JSON.parse(readFileSync(path.join(CONTENT_DIR, "config.json"), "utf8"));
let initialEntities: unknown[] = JSON.parse(readFileSync(path.join(CONTENT_DIR, "world/entities.json"), "utf8"));
let initialTiles: unknown = null;
let initialSpawnAtlasFrames: Record<string, [number, number, number, number]> | null = null;
let initialAtlasFrames: Record<string, [number, number, number, number]> | null = null;
let tilesetDataUrl = "";
try {
  initialTiles = JSON.parse(readFileSync(TILES_PATH, "utf8"));
} catch {}
try {
  initialSpawnAtlasFrames = JSON.parse(readFileSync(path.join(CONTENT_DIR, "world/spawn_atlas.json"), "utf8"));
} catch {}
try {
  initialAtlasFrames = JSON.parse(readFileSync(path.join(CONTENT_DIR, "world/touhou_atlas.json"), "utf8"));
} catch {}
function refreshTilesetDataUrl(): void {
  try {
    const buf = readFileSync(path.join(CONTENT_DIR, "world/tileset.png"));
    tilesetDataUrl = `data:image/png;base64,${buf.toString("base64")}`;
  } catch {
    tilesetDataUrl = "";
  }
}
refreshTilesetDataUrl();
const verifier = new TweetVerifier();

// ---------------------------------------------------------------------------
// Channels: one TownRoomEngine (own 15 Hz tick, NPCs and AOI) per town instance
// ---------------------------------------------------------------------------
interface ChannelEntry {
  ch: number;
  engine: TownRoomEngine;
  timer: ReturnType<typeof setInterval>;
  /** Upgraded sockets that have not reached `open` yet (counted toward the channel's load). */
  reserved: number;
  lastBusyAt: number;
}
const channels = new Map<number, ChannelEntry>();
let channelPolicy = channelPolicyFrom(initialConfig.tuning);
const CHANNEL_IDLE_REAP_MS = 60_000;
type TransitEntities = Array<{ x?: number; y?: number; transitStation?: string }>;

function createChannel(ch: number): ChannelEntry {
  const engine = new TownRoomEngine(initialWorld, initialConfig, filteredArrivalHashes);
  engine.season = seasonAbroad;
  engine.channel = ch;
  engine.syncTransitFromEntities(initialEntities as TransitEntities);
  // 15 Hz unified room tick (AOI delta snapshots + gas-metered NPCs + idle kick)
  const entry: ChannelEntry = { ch, engine, reserved: 0, lastBusyAt: Date.now(), timer: setInterval(() => engine.tick(), 66) };
  channels.set(ch, entry);
  if (ch === 1) recallTrails(engine);
  return entry;
}

// ── Paths people have worn (`shared/trails.ts`), kept over a restart if there is a file to keep them in ──

const TRAILS_FILE = process.env.TRAILS_FILE ?? "";

function recallTrails(engine: TownRoomEngine): void {
  if (!TRAILS_FILE) return;
  try {
    const kept = JSON.parse(readFileSync(TRAILS_FILE, "utf8")) as { at?: number; list?: unknown };
    engine.trails.recall(kept.list, Date.now() - Number(kept.at));
  } catch (e) {
    // The first time there is no such file yet
    console.warn("[trails] none to start from:", (e as Error).message);
  }
}

if (TRAILS_FILE) setInterval(() => {
  const trails = channels.get(1)?.engine.trails;
  if (trails?.fresh) Bun.write(TRAILS_FILE, JSON.stringify({ at: Date.now(), list: trails.remember() })).catch((e: Error) => console.warn("[trails] could not be kept:", e.message));
}, 60_000);

function channelEntry(ch: number): ChannelEntry {
  return channels.get(ch) ?? createChannel(ch);
}

function forEachEngine(fn: (engine: TownRoomEngine) => void): void {
  for (const entry of channels.values()) fn(entry.engine);
}

function totalPlayers(): number {
  let n = 0;
  for (const entry of channels.values()) n += entry.engine.playerCount;
  return n;
}

/** Assign an upgrading socket to a channel (dense packing; sticky/explicit `?ch=` honored when open). */
function assignChannel(requested: number): ChannelEntry {
  const loads = new Map<number, number>();
  for (const entry of channels.values()) loads.set(entry.ch, entry.engine.activeHumans + entry.reserved);
  const entry = channelEntry(pickChannel(loads, requested, channelPolicy));
  entry.reserved++;
  return entry;
}

// Close overflow channels that stayed empty for a minute (channel 1 always stays up)
setInterval(() => {
  const now = Date.now();
  for (const entry of channels.values()) {
    if (entry.engine.playerCount > 0 || entry.reserved > 0) {
      entry.lastBusyAt = now;
    } else if (entry.ch !== 1 && now - entry.lastBusyAt > CHANNEL_IDLE_REAP_MS) {
      clearInterval(entry.timer);
      channels.delete(entry.ch);
    }
  }
}, 15_000);

// Pre-serialized inline #arrival JSON (rebuilt only on content hot-reload, never per HTTP request)
let cachedArrivalJson = "";
// Interiors are bundled into the client at build time; once hot-reloaded, new visitors must fetch the live file
let interiorsHotReloaded = false;
let filteredArrivalHashes: Record<string, string> = {};
const indexBrCache = new Map<string, Buffer>();
const indexGzipCache = new Map<string, Buffer>();
const staticTextCache = new Map<string, { type: string; br: Buffer; gz: Buffer; etag: string }>();
const hashedChunkCache = new Map<string, { br: Buffer; gz: Buffer }>();
function rebuildArrivalCache(): void {
  // Omit hashes for individual sprites already packed in spawn_atlas or touhou_atlas (saves ~4.3 KB per welcome)
  const arrivalHashes: Record<string, string> = {};
  for (const [k, v] of Object.entries(contentHashes)) {
    if (k.startsWith("sprites/")) {
      const sp = k.slice("sprites/".length);
      if ((initialSpawnAtlasFrames && sp in initialSpawnAtlasFrames) || (initialAtlasFrames && sp in initialAtlasFrames)) {
        continue;
      }
    }
    arrivalHashes[k] = v;
  }
  filteredArrivalHashes = arrivalHashes;
  forEachEngine((engine) => engine.setHashes(arrivalHashes));
  cachedArrivalJson = JSON.stringify({
    config: initialConfig,
    walkable: initialWorld,
    entities: initialEntities,
    tiles: initialTiles,
    tilesetDataUrl,
    spawnAtlasFrames: initialSpawnAtlasFrames,
    atlasFrames: initialAtlasFrames,
    hashes: arrivalHashes,
    liveInteriors: interiorsHotReloaded || undefined,
  }).replace(/</g, "\\u003c");
  indexBrCache.clear();
  indexGzipCache.clear();
  staticTextCache.clear();
}
rebuildArrivalCache();
channelEntry(1);

// Serialize /api/content/save requests so overlapping manual & auto saves never mix world versions
let saveQueue: Promise<void> = Promise.resolve();
function enqueueSave<T>(fn: () => Promise<T>): Promise<T> {
  const next = saveQueue.then(fn, fn);
  saveQueue = next.then(
    () => undefined,
    () => undefined
  );
  return next;
}

// Live content hot-reload via fs.watch
let watchTimer: ReturnType<typeof setTimeout> | null = null;
const pendingChangedFiles = new Set<string>();
try {
  watch(CONTENT_DIR, { recursive: true }, (_ev: string, filename: string | null) => {
    if (filename) pendingChangedFiles.add(filename.replaceAll("\\", "/"));
    if (watchTimer) clearTimeout(watchTimer);
    watchTimer = setTimeout(() => {
      try {
        const changed: string[] = [];
        if (pendingChangedFiles.size > 0 && pendingChangedFiles.size <= 8) {
          const nextHashes = { ...contentHashes };
          for (const rel of pendingChangedFiles) {
            const full = path.join(CONTENT_DIR, rel);
            try {
              if (statSync(full).isFile()) {
                const h = crypto.createHash("sha256").update(asBytes(readFileSync(full))).digest("hex").slice(0, 10);
                if (nextHashes[rel] !== h) {
                  nextHashes[rel] = h;
                  changed.push(rel);
                }
              }
            } catch {
              if (rel in nextHashes) {
                delete nextHashes[rel];
                changed.push(rel);
              }
            }
          }
          pendingChangedFiles.clear();
          if (changed.length === 0) return;
          contentHashes = nextHashes;
        } else {
          pendingChangedFiles.clear();
          const nextHashes = scanContentHashes();
          for (const [k, h] of Object.entries(nextHashes)) {
            if (contentHashes[k] !== h) changed.push(k);
          }
          for (const k of Object.keys(contentHashes)) {
            if (!(k in nextHashes)) changed.push(k);
          }
          if (changed.length === 0) return;
          contentHashes = nextHashes;
        }

        contentVersion++;
        if (changed.includes("world/walkable.json")) {
          initialWorld = JSON.parse(readFileSync(path.join(CONTENT_DIR, "world/walkable.json"), "utf8"));
          forEachEngine((engine) => engine.reloadWalkable(initialWorld));
        }
        if (changed.includes("config.json")) {
          initialConfig = JSON.parse(readFileSync(path.join(CONTENT_DIR, "config.json"), "utf8"));
          channelPolicy = channelPolicyFrom(initialConfig.tuning);
          forEachEngine((engine) => engine.reloadConfig(initialConfig));
        }
        if (changed.includes("world/entities.json")) {
          initialEntities = JSON.parse(readFileSync(path.join(CONTENT_DIR, "world/entities.json"), "utf8"));
          forEachEngine((engine) => engine.syncTransitFromEntities(initialEntities as TransitEntities));
        }
        if (changed.includes("world/interiors.json")) {
          try {
            const data = JSON.parse(readFileSync(path.join(CONTENT_DIR, "world/interiors.json"), "utf8")) as InteriorDef[];
            if (Array.isArray(data)) {
              registerInteriors(data);
              forEachEngine((engine) => engine.reloadInteriors());
              interiorsHotReloaded = true;
            }
          } catch (err) {
            console.warn("[HotReload] world/interiors.json rejected:", err);
          }
        }
        if (changed.includes("world/tiles.json")) {
          try {
            initialTiles = JSON.parse(readFileSync(TILES_PATH, "utf8"));
          } catch {}
        }
        if (changed.includes("world/tileset.png")) refreshTilesetDataUrl();
        if (changed.includes("world/spawn_atlas.json")) {
          try {
            initialSpawnAtlasFrames = JSON.parse(readFileSync(path.join(CONTENT_DIR, "world/spawn_atlas.json"), "utf8"));
          } catch {}
        }
        if (changed.includes("world/touhou_atlas.json")) {
          try {
            initialAtlasFrames = JSON.parse(readFileSync(path.join(CONTENT_DIR, "world/touhou_atlas.json"), "utf8"));
          } catch {}
        }
        rebuildArrivalCache();
        console.log(`[HotReload v${contentVersion}] Changed: ${changed.join(", ")}`);
        forEachEngine((engine) =>
          engine.broadcastJson({ t: "patch", version: contentVersion, changed, hashes: filteredArrivalHashes })
        );
      } catch (err) {
        console.warn("[HotReload] Error:", err);
      }
    }, 120);
  });
} catch {}


const X_FRAME_HEADERS: Record<string, string> = {
  "Content-Security-Policy": "frame-ancestors 'self' https://x.com https://*.x.com https://twitter.com https://*.twitter.com",
  "Cross-Origin-Resource-Policy": "cross-origin",
  "Document-Isolation-Policy": "isolate-and-require-corp",
};
const ADMIN_TOKEN = process.env.ADMIN_TOKEN ?? "";
const verifyRateLimit = new Map<string, number>();

function isAdminAuthorized(req: Request, url: URL): boolean {
  if (ADMIN_TOKEN) {
    const hdr = req.headers.get("x-admin-token") ?? req.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? "";
    return hdr === ADMIN_TOKEN;
  }
  const origin = req.headers.get("origin");
  if (!origin) return url.hostname === "localhost" || url.hostname === "127.0.0.1";
  return origin === resolveRequestOrigin(req, url);
}

function checkVerifyRate(key: string): boolean {
  const now = Date.now();
  const last = verifyRateLimit.get(key) ?? 0;
  if (now - last < 2000) return false;
  if (verifyRateLimit.size >= 512) verifyRateLimit.clear();
  verifyRateLimit.set(key, now);
  return true;
}

const SAFE_BASE_HREF = escapeHtmlAttr(BASE_PATH);
const INDEX_TEMPLATE = BASE_PATH ? INDEX_HTML.replace("<head>", `<head>\n  <base href="${SAFE_BASE_HREF}/" />`) : INDEX_HTML;

const MAIN_JS_PATH = path.join(PUBLIC_DIR, "dist/main.js");
let mainJsMtime = 0;
let mainJsCheckedAt = 0;
let mainJsHash = "";
let mainJsSplitPreloads = "";
let mainJsSplitChunks: string[] = [];
let mainJsBr: Buffer | null = null;
let mainJsGzip: Buffer | null = null;
function refreshMainJsCache(force = false): void {
  const now = Date.now();
  if (!force && mainJsHash && now - mainJsCheckedAt < 2000) return;
  mainJsCheckedAt = now;
  try {
    const st = statSync(MAIN_JS_PATH);
    if (st.mtimeMs !== mainJsMtime) {
      const buf = readFileSync(MAIN_JS_PATH);
      const raw = asBytes(buf);
      mainJsMtime = st.mtimeMs;
      mainJsHash = crypto.createHash("sha256").update(raw).digest("hex").slice(0, 10);
      const chunks = bootChunks(buf.subarray(0, 16384).toString("utf8"));
      // All of them in the page, but only so many in a header
      mainJsSplitChunks = chunks.slice(0, 16);
      mainJsSplitPreloads = preloadTags(chunks);
      mainJsBr = brotliCompressSync(raw, { params: { [zlibConstants.BROTLI_PARAM_QUALITY]: 6 } });
      mainJsGzip = gzipSync(raw);
      hashedChunkCache.clear();
      // Pre-warm Brotli + gzip cache for static split chunks so first-visit loads have 0ms compression latency
      for (const chunkName of chunks) {
        try {
          const chunkRaw = asBytes(readFileSync(path.join(PUBLIC_DIR, "dist", chunkName)));
          hashedChunkCache.set(`dist/${chunkName}`, {
            br: brotliCompressSync(chunkRaw, { params: { [zlibConstants.BROTLI_PARAM_QUALITY]: 6 } }),
            gz: gzipSync(chunkRaw),
          });
        } catch {}
      }
      indexBrCache.clear();
      indexGzipCache.clear();
    }
  } catch {}
}
refreshMainJsCache(true);

function acceptsBr(req: Request): boolean {
  return (req.headers.get("accept-encoding") ?? "").includes("br");
}

function acceptsGzip(req: Request): boolean {
  return (req.headers.get("accept-encoding") ?? "").includes("gzip");
}

function renderIndex(req: Request): Response {
  refreshMainJsCache();
  const url = new URL(req.url);
  const safeOrigin = escapeHtmlAttr(resolveRequestOrigin(req, url));
  const isBot = /Twitterbot|Xbot|facebookexternalhit|Discordbot|Slackbot|LinkedInBot|WhatsApp|TelegramBot|Bluesky|Applebot/i.test(
    req.headers.get("user-agent") ?? ""
  );
  const online = totalPlayers();
  const title = escapeHtmlAttr(
    isBot && online > 0 ? `Real Touhou University (${online} online now)` : "Real Touhou University — Playable Gensokyo Campus"
  );
  const desc = "Walk around the pixel-art town together right inside this post.";
  if (isBot) {
    const botHtml =
      `<!doctype html><html lang="en"><head><meta charset="utf-8" />` +
      `<title>${title}</title>` +
      `<meta name="twitter:card" content="player" />` +
      `<meta name="twitter:title" content="${title}" />` +
      `<meta name="twitter:description" content="${desc}" />` +
      `<meta name="twitter:image" content="${safeOrigin}${SAFE_BASE_HREF}/content/world/ground.png" />` +
      `<meta name="twitter:image:alt" content="Pixel-art campus of Real Touhou University" />` +
      `<meta name="twitter:player" content="${safeOrigin}${SAFE_BASE_HREF}/play" />` +
      `<meta name="twitter:player:width" content="480" />` +
      `<meta name="twitter:player:height" content="480" />` +
      `<meta property="og:type" content="website" />` +
      `<meta property="og:url" content="${safeOrigin}${SAFE_BASE_HREF}/" />` +
      `<meta property="og:title" content="${title}" />` +
      `<meta property="og:description" content="${desc}" />` +
      `<meta property="og:image" content="${safeOrigin}${SAFE_BASE_HREF}/content/world/ground.png" />` +
      `</head><body></body></html>`;
    return new Response(botHtml, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "public, max-age=60",
        Vary: "User-Agent",
        ...X_FRAME_HEADERS,
      },
    });
  }
  const spawnAtlasHash = contentHashes["world/spawn_atlas.webp"];
  const mainJsHref = mainJsHash ? `dist/main.js?h=${mainJsHash}` : "dist/main.js";
  const topPreloads =
    `  <link rel="modulepreload" href="${mainJsHref}" />\n` +
    mainJsSplitPreloads +
    (spawnAtlasHash
      ? `  <link rel="preload" as="image" type="image/webp" fetchpriority="high" href="content/world/spawn_atlas.webp?h=${spawnAtlasHash}" />\n`
      : "");
  const linkPrefix = SAFE_BASE_HREF ? `${SAFE_BASE_HREF}/` : "/";
  const earlyHintLinks = [
    `<${linkPrefix}${mainJsHref}>; rel=modulepreload`,
    ...mainJsSplitChunks.map((c) => `<${linkPrefix}dist/${c}>; rel=modulepreload`),
    ...(spawnAtlasHash
      ? [`<${linkPrefix}content/world/spawn_atlas.webp?h=${spawnAtlasHash}>; rel=preload; as=image; type="image/webp"`]
      : []),
  ].join(", ");

  const wantBr = acceptsBr(req);
  const wantGzip = !wantBr && acceptsGzip(req);
  if (wantBr) {
    const cached = indexBrCache.get(safeOrigin);
    if (cached) {
      return new Response(cached as unknown as BodyInit, {
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Content-Encoding": "br",
          Vary: "User-Agent, Accept-Encoding",
          "Cache-Control": "private, no-cache",
          Link: earlyHintLinks,
          ...X_FRAME_HEADERS,
        },
      });
    }
  } else if (wantGzip) {
    const cached = indexGzipCache.get(safeOrigin);
    if (cached) {
      return new Response(cached as unknown as BodyInit, {
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Content-Encoding": "gzip",
          Vary: "User-Agent, Accept-Encoding",
          "Cache-Control": "private, no-cache",
          Link: earlyHintLinks,
          ...X_FRAME_HEADERS,
        },
      });
    }
  }

  let injected = INDEX_TEMPLATE.replace(
    "<meta charset=\"utf-8\" />",
    `<meta charset="utf-8" />\n${topPreloads}`
  )
    .replace(
      "</head>",
      `  <meta name="twitter:player" content="${safeOrigin}${SAFE_BASE_HREF}/play" />\n` +
        `  <meta name="twitter:image" content="${safeOrigin}${SAFE_BASE_HREF}/content/world/ground.png" />\n` +
        `  <meta name="twitter:image:alt" content="Pixel-art campus of Real Touhou University" />\n` +
        `  <meta property="og:type" content="website" />\n` +
        `  <meta property="og:url" content="${safeOrigin}${SAFE_BASE_HREF}/" />\n` +
        `  <meta property="og:title" content="${title}" />\n` +
        `  <meta property="og:description" content="${desc}" />\n` +
        `  <meta property="og:image" content="${safeOrigin}${SAFE_BASE_HREF}/content/world/ground.png" />\n` +
        `</head>`
    )
    .replace(
      '<script type="module"',
      `<script type="application/json" id="arrival">${cachedArrivalJson}</script>\n  <script type="module"`
    )
    .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${title}" />`);

  if (mainJsHash) {
    injected = injected.replace('src="dist/main.js"', `src="${mainJsHref}"`);
    injected = injected.replace('src="/dist/main.js"', `src="/${mainJsHref}"`);
  }

  if (wantBr) {
    const br = brotliCompressSync(asBytes(Buffer.from(injected)), { params: { [zlibConstants.BROTLI_PARAM_QUALITY]: 6 } });
    if (!isBot && indexBrCache.size < 16) indexBrCache.set(safeOrigin, br);
    return new Response(br as unknown as BodyInit, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Content-Encoding": "br",
        Vary: "User-Agent, Accept-Encoding",
        "Cache-Control": "private, no-cache",
        Link: earlyHintLinks,
        ...X_FRAME_HEADERS,
      },
    });
  }
  if (wantGzip) {
    const gz = gzipSync(asBytes(Buffer.from(injected)));
    if (!isBot && indexGzipCache.size < 16) indexGzipCache.set(safeOrigin, gz);
    return new Response(gz as unknown as BodyInit, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Content-Encoding": "gzip",
        Vary: "User-Agent, Accept-Encoding",
        "Cache-Control": "private, no-cache",
        Link: earlyHintLinks,
        ...X_FRAME_HEADERS,
      },
    });
  }
  return new Response(injected, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      Vary: "User-Agent, Accept-Encoding",
      "Cache-Control": "private, no-cache",
      Link: earlyHintLinks,
      ...X_FRAME_HEADERS,
    },
  });
}

const socketAdapters = new WeakMap<object, { adapter: RoomSocket; engine: TownRoomEngine }>();
const HASHED_CHUNK_RE = /^dist\/[a-z0-9_-]+-[a-z0-9]{8}\.js$/i;

/** A handful of short strings, or nothing at all. */
async function smallForm(req: Request): Promise<Record<string, string | undefined>> {
  if (!(Number(req.headers.get("content-length")) <= 4096)) return {};
  const text = await req.text().catch(() => "");
  if (text.length > 4096) return {};
  try {
    const body: unknown = JSON.parse(text);
    return Object.fromEntries(Object.entries(body ?? {}).filter(([, v]) => typeof v === "string"));
  } catch {
    return {};
  }
}

const server = Bun.serve({
  port: PORT,
  // The largest honest request is a campus, saved from the editor. Bun knows this one, its types here do not
  ...({ maxRequestBodySize: 4 * 1024 * 1024 } as object),
  // Bind to 127.0.0.1 when a tunnel or reverse proxy is the only intended way in
  ...(process.env.BIND_HOST ? { hostname: process.env.BIND_HOST } : {}),
  async fetch(req, srv) {
    const url = new URL(req.url);
    const pathname = stripBasePath(url.pathname, BASE_PATH);
    if (pathname === "/ws") {
      const entry = assignChannel(parseChannel(url.searchParams.get("ch"), channelPolicy.maxChannels));
      if (srv.upgrade(req, { data: { ch: entry.ch } })) return undefined;
      entry.reserved = Math.max(0, entry.reserved - 1);
      return new Response("WebSocket upgrade failed", { status: 400 });
    }
    if (pathname === "/api/content/save" && req.method === "POST") {
      if (!isAdminAuthorized(req, url)) {
        return Response.json({ ok: false, error: "Forbidden" }, { status: 403 });
      }
      const len = Number(req.headers.get("content-length") ?? 0);
      if (len > 2 * 1024 * 1024) {
        return Response.json({ ok: false, error: "Payload too large" }, { status: 413 });
      }
      try {
        const body = (await req.json()) as { entities?: unknown[]; walkable?: WorldData; tiles?: { rows?: string[] } };
        const saved = await enqueueSave(async () => {
          const files: string[] = [];
          if (Array.isArray(body.entities)) {
            await Bun.write(path.join(CONTENT_DIR, "world/entities.json"), JSON.stringify(body.entities, null, 2));
            initialEntities = body.entities;
            forEachEngine((engine) => engine.syncTransitFromEntities(initialEntities as TransitEntities));
            files.push("world/entities.json");
          }
          if (
            body.walkable &&
            Array.isArray(body.walkable.walkableRows) &&
            Number.isInteger(body.walkable.width) &&
            Number.isInteger(body.walkable.height) &&
            body.walkable.width > 0 &&
            body.walkable.height > 0 &&
            body.walkable.walkableRows.length === body.walkable.height
          ) {
            await Bun.write(path.join(CONTENT_DIR, "world/walkable.json"), JSON.stringify(body.walkable, null, 2));
            initialWorld = body.walkable;
            forEachEngine((engine) => engine.reloadWalkable(initialWorld));
            files.push("world/walkable.json");
          }
          if (body.tiles && Array.isArray(body.tiles.rows)) {
            await Bun.write(TILES_PATH, JSON.stringify(body.tiles));
            initialTiles = body.tiles;
            files.push("world/tiles.json");
          }
          if (files.length > 0) rebuildArrivalCache();
          return files;
        });
        return Response.json({ ok: true, saved });
      } catch (err) {
        return Response.json({ ok: false, error: String(err) }, { status: 400 });
      }
    }
    if (pathname === "/health") {
      const list = Array.from(channels.values())
        .sort((a, b) => a.ch - b.ch)
        .map((e) => ({
          ch: e.ch,
          players: e.engine.playerCount,
          active: e.engine.activeHumans,
          tickMs: Math.round(e.engine.stats.lastTickMs * 100) / 100,
          maxTickMs: Math.round(e.engine.stats.maxTickMs * 100) / 100,
        }));
      return Response.json(
        { ok: true, players: totalPlayers(), npcs: channelEntry(1).engine.npcCount, channels: list },
        { headers: { "Access-Control-Allow-Origin": "*" } }
      );
    }
    if (pathname === "/api/telemetry/boot-left" && req.method === "POST") {
      return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
    }
    if (pathname === "/api/verify/code" && req.method === "POST") {
      const code = verifier.issueCode((await smallForm(req)).sessionId || "anon");
      return Response.json({ ok: true, code });
    }
    if (pathname === "/api/verify" && req.method === "POST") {
      const body = await smallForm(req);
      const rateKey = body.sessionId || req.headers.get("x-forwarded-for") || "anon";
      if (!checkVerifyRate(rateKey)) {
        return Response.json({ ok: false, error: "Please wait a moment before retrying." }, { status: 429 });
      }
      const res = await verifier.verify(body.sessionId || "", body.tweetUrl || "");
      return Response.json(res, { status: res.ok ? 200 : 400 });
    }
    if (pathname === "/api/room/reset" && req.method === "POST") {
      if (!isAdminAuthorized(req, url)) {
        return Response.json({ ok: false, error: "Forbidden" }, { status: 403 });
      }
      forEachEngine((engine) => engine.reset());
      return Response.json({ ok: true, npcs: channelEntry(1).engine.npcCount, players: totalPlayers(), channels: channels.size });
    }
    if (pathname === "/" || pathname === "/play") {
      return renderIndex(req);
    }
    const safeRel = path.normalize(pathname).replace(/^(\.\.(\/|\\|$))+/, "").replace(/^\/+/, "");
    const fullPath = path.resolve(PUBLIC_DIR, safeRel);
    if (!fullPath.startsWith(PUBLIC_DIR + path.sep)) {
      return new Response("Forbidden", { status: 403 });
    }
    const isHashedChunk = HASHED_CHUNK_RE.test(safeRel);
    const cacheHeader = url.searchParams.has("h") || isHashedChunk ? "public, max-age=31536000, immutable" : "no-cache";
    if (isHashedChunk) {
      let cached = hashedChunkCache.get(safeRel);
      if (!cached) {
        const f = Bun.file(fullPath);
        if (await f.exists()) {
          const buf = asBytes(new Uint8Array(await f.arrayBuffer()));
          cached = {
            br: brotliCompressSync(buf, { params: { [zlibConstants.BROTLI_PARAM_QUALITY]: 6 } }),
            gz: gzipSync(buf),
          };
          if (hashedChunkCache.size >= 512) hashedChunkCache.clear();
          hashedChunkCache.set(safeRel, cached);
        }
      }
      if (cached) {
        if (acceptsBr(req)) {
          return new Response(cached.br as unknown as BodyInit, {
            headers: {
              ...X_FRAME_HEADERS,
              "Content-Type": "application/javascript; charset=utf-8",
              "Content-Encoding": "br",
              Vary: "Accept-Encoding",
              "Cache-Control": cacheHeader,
            },
          });
        }
        if (acceptsGzip(req)) {
          return new Response(cached.gz as unknown as BodyInit, {
            headers: {
              ...X_FRAME_HEADERS,
              "Content-Type": "application/javascript; charset=utf-8",
              "Content-Encoding": "gzip",
              Vary: "Accept-Encoding",
              "Cache-Control": cacheHeader,
            },
          });
        }
      }
    }
    if (safeRel === "dist/main.js") {
      refreshMainJsCache();
      if (acceptsBr(req) && mainJsBr) {
        return new Response(mainJsBr as unknown as BodyInit, {
          headers: {
            ...X_FRAME_HEADERS,
            "Content-Type": "application/javascript; charset=utf-8",
            "Content-Encoding": "br",
            Vary: "Accept-Encoding",
            "Cache-Control": cacheHeader,
          },
        });
      }
      if (acceptsGzip(req) && mainJsGzip) {
        return new Response(mainJsGzip as unknown as BodyInit, {
          headers: {
            ...X_FRAME_HEADERS,
            "Content-Type": "application/javascript; charset=utf-8",
            "Content-Encoding": "gzip",
            Vary: "Accept-Encoding",
            "Cache-Control": cacheHeader,
          },
        });
      }
    }
    const file = Bun.file(fullPath);
    if (await file.exists()) {
      const ext = path.extname(safeRel).toLowerCase();
      const contentRel = safeRel.startsWith("content/") ? safeRel.slice("content/".length) : "";
      const contentHash = contentRel ? contentHashes[contentRel] : undefined;
      let etag = "";
      if (contentHash) {
        etag = `"${contentHash}"`;
      } else {
        try {
          const st = statSync(fullPath);
          etag = `"${Math.floor(st.mtimeMs).toString(36)}-${st.size.toString(36)}"`;
        } catch {}
      }
      if (etag && req.headers.get("if-none-match") === etag) {
        return new Response(null, {
          status: 304,
          headers: {
            ...X_FRAME_HEADERS,
            ETag: etag,
            "Cache-Control": cacheHeader,
          },
        });
      }
      if (ext === ".js" || ext === ".json" || ext === ".css" || ext === ".svg") {
        const wantBr = acceptsBr(req);
        const wantGzip = !wantBr && acceptsGzip(req);
        if (wantBr || wantGzip) {
          let entry = staticTextCache.get(safeRel);
          if (!entry || entry.etag !== etag) {
            const raw = asBytes(new Uint8Array(await file.arrayBuffer()));
            entry = {
              type: file.type || "application/octet-stream",
              br: brotliCompressSync(raw, { params: { [zlibConstants.BROTLI_PARAM_QUALITY]: 6 } }),
              gz: gzipSync(raw),
              etag,
            };
            if (staticTextCache.size >= 64) staticTextCache.clear();
            staticTextCache.set(safeRel, entry);
          }
          return new Response((wantBr ? entry.br : entry.gz) as unknown as BodyInit, {
            headers: {
              ...X_FRAME_HEADERS,
              "Content-Type": entry.type,
              "Content-Encoding": wantBr ? "br" : "gzip",
              ...(entry.etag ? { ETag: entry.etag } : {}),
              Vary: "Accept-Encoding",
              "Cache-Control": cacheHeader,
            },
          });
        }
      }
      return new Response(file, {
        headers: {
          ...X_FRAME_HEADERS,
          ...(ext === ".webp" ? { "Content-Type": "image/webp" } : {}),
          ...(etag ? { ETag: etag } : {}),
          "Cache-Control": cacheHeader,
        },
      });
    }
    return new Response("Not found", { status: 404 });
  },
  websocket: {
    perMessageDeflate: false,
    // Reject oversize frames & cap stalled-client queues natively in uWebSockets before JS allocation
    maxPayloadLength: 8192,
    backpressureLimit: 131072,
    idleTimeout: 120,
    sendPings: true,
    open(ws) {
      const ch = (ws.data as { ch?: number } | undefined)?.ch ?? 1;
      const entry = channelEntry(ch);
      entry.reserved = Math.max(0, entry.reserved - 1);
      const adapter: RoomSocket = {
        sendText: (d) => {
          if ((ws.getBufferedAmount?.() ?? 0) > 131072) return;
          ws.send(d);
        },
        sendBinary: (d) => {
          // Drop stale snapshots for stalled clients; report the drop so the engine resyncs that client
          if ((ws.getBufferedAmount?.() ?? 0) > 65536) return false;
          // uWS returns 0 when the message was dropped (e.g. backpressure limit / closing socket)
          return ws.sendBinary(d) !== 0;
        },
        close: (code, reason) => ws.close(code, reason),
        cork: (fn) => {
          if (ws.cork) ws.cork(fn);
          else fn();
        },
      };
      socketAdapters.set(ws, { adapter, engine: entry.engine });
      entry.engine.onOpen(adapter);
    },
    message(ws, message) {
      const bound = socketAdapters.get(ws);
      if (bound) bound.engine.onMessage(bound.adapter, message);
    },
    close(ws) {
      const bound = socketAdapters.get(ws);
      if (bound) bound.engine.onClose(bound.adapter);
    },
  },
});

console.log(
  `Real Touhou University live server at http://localhost:${server.port}${BASE_PATH}/ ` +
    `(${channelEntry(1).engine.npcCount} NPCs/channel, soft cap ${channelPolicy.softCap}, hard cap ${channelPolicy.hardCap}, ` +
    `${Object.keys(contentHashes).length} hashed assets)`
);
