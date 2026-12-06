/**
 * Cloudflare Worker + Durable Objects with full TownRoomEngine parity:
 *  - `TownRoom`: one Durable Object per channel (town instance), each running its own engine
 *    (26 NPCs, SpatialHash AOI, delta snapshots, Marzullo PING/PONG, validation + CORRECT snap-back)
 *  - `TownLobby`: single lightweight Durable Object that assigns sockets to channels (dense packing,
 *    sticky `?ch=` honored) from player counts the TownRoom objects report
 * Deploy with: `npx wrangler deploy`
 */
import walkableData from "../../public/content/world/walkable.json";
import configData from "../../public/content/config.json";
import entitiesData from "../../public/content/world/entities.json";
import tilesData from "../../public/content/world/tiles.json";
import spawnAtlasFramesData from "../../public/content/world/spawn_atlas.json";
import atlasFramesData from "../../public/content/world/touhou_atlas.json";
import interiorsData from "../../public/content/world/interiors.json";
import interiorPropsAtlasData from "../../public/content/world/interior_props_atlas.json";
import { channelObjectName, channelPolicyFrom, parseChannel, pickChannel } from "../shared/channels";
import { WorldData } from "../shared/grid";
import { RoomConfig, RoomSocket, TownRoomEngine } from "../shared/room";
import { escapeHtmlAttr, resolveRequestOrigin } from "../shared/url";
import { TweetVerifier } from "../shared/verify";

interface DurableObjectNamespaceLike {
  idFromName(name: string): unknown;
  get(id: unknown): { fetch(req: Request): Promise<Response> };
}

interface Env {
  ADMIN_TOKEN?: string;
  ASSETS: { fetch(req: Request): Promise<Response> };
  TOWN: DurableObjectNamespaceLike;
  LOBBY?: DurableObjectNamespaceLike;
}

const CHANNEL_POLICY = channelPolicyFrom((configData as unknown as RoomConfig).tuning);
const CHANNEL_HEADER = "x-town-channel";
const LOBBY_NAME = "lobby";

interface LobbyStats {
  players: number;
  channels: Array<{ ch: number; active: number; reserved: number }>;
}

async function lobbyFetch(env: Env, path: string, init?: RequestInit): Promise<Response | null> {
  if (!env.LOBBY) return null;
  try {
    return await env.LOBBY.get(env.LOBBY.idFromName(LOBBY_NAME)).fetch(new Request(`https://lobby${path}`, init));
  } catch {
    return null;
  }
}

async function lobbyStats(env: Env): Promise<LobbyStats | null> {
  const res = await lobbyFetch(env, "/stats");
  if (!res || !res.ok) return null;
  return (await res.json()) as LobbyStats;
}

function townFor(env: Env, ch: number): { fetch(req: Request): Promise<Response> } {
  return env.TOWN.get(env.TOWN.idFromName(channelObjectName(ch)));
}

const X_FRAME_HEADERS: Record<string, string> = {
  "Content-Security-Policy": "frame-ancestors 'self' https://x.com https://*.x.com https://twitter.com https://*.twitter.com",
  "Cross-Origin-Resource-Policy": "cross-origin",
  "Document-Isolation-Policy": "isolate-and-require-corp",
};

function fnv1aHex(str: string): string {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, "0");
}

let cachedStaticHashes: Record<string, string> | null = null;
function getStaticHashes(): Record<string, string> {
  if (!cachedStaticHashes) {
    cachedStaticHashes = {
      "config.json": fnv1aHex(JSON.stringify(configData)),
      "world/walkable.json": fnv1aHex(JSON.stringify(walkableData)),
      "world/entities.json": fnv1aHex(JSON.stringify(entitiesData)),
      "world/tiles.json": fnv1aHex(JSON.stringify(tilesData)),
      "world/spawn_atlas.json": fnv1aHex(JSON.stringify(spawnAtlasFramesData)),
      "world/touhou_atlas.json": fnv1aHex(JSON.stringify(atlasFramesData)),
      "world/interiors.json": fnv1aHex(JSON.stringify(interiorsData)),
      "world/interior_props_atlas.json": fnv1aHex(JSON.stringify(interiorPropsAtlasData)),
    };
  }
  return cachedStaticHashes;
}

// Inlined 1.2 KB tileset.png so Cloudflare Worker boots with zero extra HTTP round-trip
const TILESET_DATA_URL =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAgAAAAAgCAYAAABkS8DlAAAEj0lEQVR42u2dv2skZRjHv4ZzGCxkCHFZhmNZwhKWcBxyVQoRsbhKrogWh0WwEAsrEQuLw8LKQvwDrOQKCeJdIXJFikNExOqKcBwhSBiWMAxjWAaLZVlELeTOH6y3u/POu+87M59Pk82GZ56dnZc8z/u8z49n9g+TP+SQAx3JNdPptLRsGIZG8l+FN+a+/9LZ55Kk3d2h0b09enQiSfph+525fx9u3VKbeXfzNaf6j+/96FR/tPeykXwQBJrNZqXlH46mgtXYv3IoSbr78Obc32F5NibnTvXvDUOn+i+xBKRer1daNs9zI3nlfP9tZzgclHNcJxMlo9RIvpB02WT9Z1lp+fPRiIcPzun3+070JkkiSep0O07051mOA/DPnfw6IweLSNPsXz+N2eYZA8DTubl/3er1D+8e8SV7BA6A5xwcvGkkf/v2l87vYWsz0sW4aK1+AAAcAKgFVRrM8UWh8UWhza3Ie/1ZmqobxywAALmNPDyOFNh+v+1s8BXAfw3m6WnSSv3dONbz0aaVa2dpyuICAL8jAFe3X1godHz2S2Uf4Os73zj9At54/YbXD8iHEL4Jq+z8fdD/azG26lzYuj6AOKMHjgCaQRx3JVVXBnjWUIPtklWPDP7P+E8nE6PPYSrvG0VRKIoi9LdUPzh0AB7v7sf5xfx/0J2tSj9A8OwlDYc7peVPTk6N5EHeJtd9OPg7HP/Jz2Pvkvuq2tUno9SZfBQPvFtXro1Pm/VTBUAEwIqhBzUuV2DV5L5SC/TBqX67tuNMv+0jg34vXmjcbfYJyFjKACIJEMBD5hl/AAAgBwDU3LP6eWH/OuYKgDg7F2f367h/cOQALFM9IAtVBAAAErkDVeiv8xk9iYtEAAAAtOpgHVcwwAca4QAsqh4QyYViFsB6eP+7q09ef/bKMYsJQFQBwBoiAHU18DYH+6jlswBc8Ny1+5o8eLUR92K1T0DLo6bswAEHoOWMDMaShmFoJK/wRdEfoHqqNP42ZwQsU8Nvs09Ap7+rPMsMx4qWkw+CQNKUf0AAOADu6JnMQ89zI3nloj9AxfpvXfm+Uv222/jarPNfJF/MZrpssv6zTJ1ut5TsuYnjLHIAAHAAPOGv3cxqzGYzMc63HhEFeviDmAUAOACgBs8CMN3RV73zd61fHh4bADtwAKsOwLJ1/dT0A4jpfyCqAIgwEAEA0fFPrZwOKI4NAKAJDsAydf3U9AMAADQ0AoCRB1B96/xFr3/0A3h6BJBmudIsN75GWXZ2BqwC1Sej/6O9T5+8/vinD2pZUaA11vkvIooH9HpHvzijxwFwQr/f4ym0hKp6BPx+9JY2rn9Rux4Fc9d/L15o3G32CchYlgA4AFrTVECqBlT7WQCud9FljL8o4wMQVQBAFUCN8G0WgMkuuoqd93vfvl36WqvIUMYncgfQ35jnD2tyAJ5WPUBCIaihZXxEDETuAPorjwxU8X4URUQe1h0BwNiLvgBqT18AIgYAgAMAldLWcb40/gFgFgDgANSCZQb7qIazAEDN7hMQmU3lC4LAi6l+AGVJksSp/jxzNxL2T2NsSHwJZzqSAAAAAElFTkSuQmCC";

// Lazily serialized inline #arrival JSON (avoids cold-start work on static asset or /ws hits)
let cachedArrivalJson: string | null = null;
function getCachedArrivalJson(): string {
  if (!cachedArrivalJson) {
    cachedArrivalJson = JSON.stringify({
      config: configData,
      walkable: walkableData,
      entities: entitiesData,
      tiles: tilesData,
      tilesetDataUrl: TILESET_DATA_URL,
      spawnAtlasFrames: spawnAtlasFramesData,
      atlasFrames: atlasFramesData,
      hashes: getStaticHashes(),
    }).replace(/</g, "\\u003c");
  }
  return cachedArrivalJson;
}

const BOT_UA_RE = /Twitterbot|Xbot|facebookexternalhit|Discordbot|Slackbot|LinkedInBot|WhatsApp|TelegramBot|Bluesky|Applebot/i;
const BOT_HTML_CACHE = new Map<string, string>();
function getBotCardHtml(safeOrigin: string): string {
  let html = BOT_HTML_CACHE.get(safeOrigin);
  if (html !== undefined) return html;
  const title = escapeHtmlAttr((configData as { townName?: string }).townName || "Simile Town");
  const desc = `Everyone who opens this card walks around ${title} together.`;
  html =
    `<!doctype html><html lang="en"><head><meta charset="utf-8" />` +
    `<title>${title}</title>` +
    `<meta name="twitter:card" content="player" />` +
    `<meta name="twitter:title" content="Join ${title}" />` +
    `<meta name="twitter:description" content="${desc}" />` +
    `<meta name="twitter:image" content="${safeOrigin}/content/world/ground.png" />` +
    `<meta name="twitter:image:alt" content="Pixel-art map of ${title}" />` +
    `<meta name="twitter:player" content="${safeOrigin}/play" />` +
    `<meta name="twitter:player:width" content="480" />` +
    `<meta name="twitter:player:height" content="480" />` +
    `<meta property="og:type" content="website" />` +
    `<meta property="og:url" content="${safeOrigin}/" />` +
    `<meta property="og:title" content="Join ${title}" />` +
    `<meta property="og:description" content="${desc}" />` +
    `<meta property="og:image" content="${safeOrigin}/content/world/ground.png" />` +
    `</head><body></body></html>`;
  if (BOT_HTML_CACHE.size >= HTML_CACHE_MAX) BOT_HTML_CACHE.clear();
  BOT_HTML_CACHE.set(safeOrigin, html);
  return html;
}

// Per-origin memoized HTML shell + 103 Early Hints Link header (avoids ASSETS subrequests on warm hits)
const HTML_CACHE = new Map<string, { html: string; linkHeader: string }>();
const HTML_CACHE_MAX = 16;

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    if (url.pathname === "/health") {
      const stats = await lobbyStats(env);
      return Response.json(
        { ok: true, players: stats?.players, channels: stats?.channels },
        { headers: { "Access-Control-Allow-Origin": "*" } }
      );
    }
    if (url.pathname === "/api/telemetry/boot-left" && req.method === "POST") {
      return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });
    }
    if (url.pathname === "/ws") {
      // Channel assignment: the lobby packs players densely and honors sticky / friend `?ch=` links.
      // Without a LOBBY binding (or if it fails) fall back to the requested channel or channel 1.
      const requested = parseChannel(url.searchParams.get("ch"), CHANNEL_POLICY.maxChannels);
      let ch = requested || 1;
      const res = await lobbyFetch(env, `/assign?ch=${requested}`, { method: "POST" });
      if (res && res.ok) {
        const body = (await res.json().catch(() => ({}))) as { ch?: number };
        if (typeof body.ch === "number" && body.ch >= 1 && body.ch <= CHANNEL_POLICY.maxChannels) ch = body.ch;
      }
      const headers = new Headers(req.headers);
      headers.set(CHANNEL_HEADER, String(ch));
      return townFor(env, ch).fetch(new Request(req, { headers }));
    }
    if (url.pathname === "/api/room/reset") {
      // Admin reset fans out to every open channel (auth is enforced by each TownRoom)
      const stats = await lobbyStats(env);
      const chans = new Set<number>([1, ...(stats?.channels.map((c) => c.ch) ?? [])]);
      let last: Response | null = null;
      for (const ch of chans) {
        last = await townFor(env, ch).fetch(new Request(req.url, { method: "POST", headers: req.headers }));
        if (last.status === 403) return last;
      }
      return last ?? Response.json({ ok: false }, { status: 500 });
    }
    if (url.pathname.startsWith("/api/verify")) {
      return townFor(env, 1).fetch(req);
    }

    if (url.pathname === "/" || url.pathname === "/play") {
      const safeOrigin = escapeHtmlAttr(resolveRequestOrigin(req, url));
      // Sub-millisecond <head>-only Player Card response for X/social crawlers (skips #arrival & ASSETS fetch)
      if (BOT_UA_RE.test(req.headers.get("user-agent") ?? "")) {
        return new Response(getBotCardHtml(safeOrigin), {
          status: 200,
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "public, max-age=300",
            Vary: "User-Agent",
            ...X_FRAME_HEADERS,
          },
        });
      }
      // Fast path: serve memoized HTML shell with ZERO env.ASSETS.fetch subrequests on warm isolates
      const cachedEntry = HTML_CACHE.get(safeOrigin);
      if (cachedEntry !== undefined) {
        return new Response(cachedEntry.html, {
          status: 200,
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "private, no-cache",
            Vary: "User-Agent, Accept-Encoding",
            Link: cachedEntry.linkHeader,
            ...X_FRAME_HEADERS,
          },
        });
      }
      const res = await env.ASSETS.fetch(url.pathname === "/play" ? new Request(new URL("/", url), req) : req);
      const headers = new Headers(res.headers);
      for (const [k, v] of Object.entries(X_FRAME_HEADERS)) headers.set(k, v);
      headers.delete("X-Frame-Options");
      headers.set("Cache-Control", "private, no-cache");
      headers.set("Vary", "User-Agent, Accept-Encoding");
      const hashes = getStaticHashes();
      const spawnH = hashes["world/spawn_atlas.json"];
      const spawnHref = spawnH ? `/content/world/spawn_atlas.webp?h=${spawnH}` : "/content/world/spawn_atlas.webp";
      // Discover static split chunks imported by /dist/main.js once per isolate so the browser fetches them in 1 RTT
      let extraPreloads = "";
      const linkParts: string[] = [`</dist/main.js>; rel=modulepreload`];
      try {
        const mainRes = await env.ASSETS.fetch(new Request(new URL("/dist/main.js", url)));
        if (mainRes.ok) {
          const headText = (await mainRes.text()).slice(0, 512);
          const seen = new Set<string>();
          for (const m of headText.matchAll(/from\s*["']\.\/(main-[a-z0-9]+\.js)["']/gi)) {
            if (!seen.has(m[1])) {
              seen.add(m[1]);
              extraPreloads += `  <link rel="modulepreload" href="/dist/${m[1]}" />\n`;
              linkParts.push(`</dist/${m[1]}>; rel=modulepreload`);
            }
          }
        }
      } catch {}
      linkParts.push(`<${spawnHref}>; rel=preload; as=image; type="image/webp"`);
      const linkHeader = linkParts.join(", ");
      const title = escapeHtmlAttr((configData as { townName?: string }).townName || "Simile Town");
      const desc = `Everyone who opens this card walks around ${title} together.`;
      const raw = await res.text();
      const html = raw
        .replace(
          '<meta charset="utf-8" />',
          `<meta charset="utf-8" />\n` +
            `  <link rel="modulepreload" href="/dist/main.js" />\n` +
            extraPreloads +
            `  <link rel="preload" as="image" type="image/webp" fetchpriority="high" href="${spawnHref}" />\n`
        )
        .replace(
          "</head>",
          `  <meta name="twitter:player" content="${safeOrigin}/play" />\n` +
            `  <meta name="twitter:image" content="${safeOrigin}/content/world/ground.png" />\n` +
            `  <meta name="twitter:image:alt" content="Pixel-art map of ${title}" />\n` +
            `  <meta property="og:type" content="website" />\n` +
            `  <meta property="og:url" content="${safeOrigin}/" />\n` +
            `  <meta property="og:title" content="Join ${title}" />\n` +
            `  <meta property="og:description" content="${desc}" />\n` +
            `  <meta property="og:image" content="${safeOrigin}/content/world/ground.png" />\n` +
            `</head>`
        )
        .replace(
          '<script type="module"',
          `<script type="application/json" id="arrival">${getCachedArrivalJson()}</script>\n  <script type="module"`
        );
      if (HTML_CACHE.size >= HTML_CACHE_MAX) HTML_CACHE.clear();
      HTML_CACHE.set(safeOrigin, { html, linkHeader });
      headers.set("Link", linkHeader);
      headers.delete("content-length");
      headers.delete("etag");
      return new Response(html, { status: res.status, headers });
    }

    const res = await env.ASSETS.fetch(req);
    const headers = new Headers(res.headers);
    for (const [k, v] of Object.entries(X_FRAME_HEADERS)) headers.set(k, v);
    headers.delete("X-Frame-Options");
    if (url.searchParams.has("h") || /^\/dist\/[a-z0-9]+-[a-z0-9]{8}\.js$/i.test(url.pathname)) {
      headers.set("Cache-Control", "public, max-age=31536000, immutable");
    }
    return new Response(res.body, { status: res.status, headers });
  },
};

interface DurableObjectStateLike {
  /** `name` is set for objects addressed via idFromName (e.g. "main-town:ch3"). */
  id?: { name?: string };
  acceptWebSocket(ws: WebSocket, tags?: string[]): void;
  getWebSockets(tag?: string): WebSocket[];
  setWebSocketAutoResponse?(pair: unknown): void;
  storage?: {
    getAlarm?(): Promise<number | null>;
    setAlarm?(scheduledTimeMs: number): Promise<void>;
    deleteAlarm?(): Promise<void>;
  };
}

export class TownRoom {
  private ctx: DurableObjectStateLike | null;
  private env: Env | null;
  private _room: TownRoomEngine | null = null;
  private verifier = new TweetVerifier();
  private verifyRateLimit = new Map<string, number>();
  private adapters = new WeakMap<WebSocket, RoomSocket>();
  private timer: ReturnType<typeof setInterval> | null = null;
  private channel = 1;
  private tickCount = 0;
  private reportTimer: ReturnType<typeof setTimeout> | null = null;
  private lastReportedActive = -1;

  constructor(state?: DurableObjectStateLike, env?: Env) {
    this.ctx = state ?? null;
    this.env = env ?? null;
    // Derive the channel from the object's own name so it is correct even before the first
    // request carrying the channel header (e.g. right after a hibernation wake-up)
    const m = /:ch(\d+)$/.exec(state?.id?.name ?? "");
    if (m) this.channel = parseChannel(m[1], CHANNEL_POLICY.maxChannels) || 1;
    // Zero-wakeup WebSocket Hibernation auto-response for text "ping" -> "pong"
    // (Cloudflare Durable Objects best practice: keeps sockets alive without waking DO or billing duration)
    if (
      this.ctx &&
      typeof this.ctx.setWebSocketAutoResponse === "function" &&
      typeof (globalThis as unknown as { WebSocketRequestResponsePair?: new (req: string, res: string) => unknown })
        .WebSocketRequestResponsePair === "function"
    ) {
      const PairCtor = (
        globalThis as unknown as { WebSocketRequestResponsePair: new (req: string, res: string) => unknown }
      ).WebSocketRequestResponsePair;
      try {
        this.ctx.setWebSocketAutoResponse(new PairCtor("ping", "pong"));
      } catch {}
    }
    // On DO hibernation wakeup, politely close surviving stale sockets with 1012 (Service Restart)
    // so clients auto-reconnect and re-send `hello` with their preserved identity instead of teleporting.
    if (this.ctx && typeof this.ctx.getWebSockets === "function") {
      for (const ws of this.ctx.getWebSockets()) {
        try { ws.close(1012, "room waking"); } catch {}
      }
    }
  }

  private get room(): TownRoomEngine {
    if (!this._room) {
      this._room = new TownRoomEngine(
        walkableData as unknown as WorldData,
        configData as unknown as RoomConfig,
        getStaticHashes()
      );
      this._room.syncTransitFromEntities(entitiesData as unknown as Array<{ x?: number; y?: number; transitStation?: string }>);
      this._room.channel = this.channel;
    }
    return this._room;
  }

  /** Report this channel's active player count to the lobby (coalesced to at most once per second). */
  private scheduleReport(force = false): void {
    if (!this.env?.LOBBY) return;
    const active = this._room ? this._room.activeHumans : 0;
    if (!force && active === this.lastReportedActive) return;
    if (this.reportTimer) return;
    this.reportTimer = setTimeout(() => {
      this.reportTimer = null;
      const env = this.env;
      if (!env) return;
      const now = this._room ? this._room.activeHumans : 0;
      this.lastReportedActive = now;
      void lobbyFetch(env, "/report", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ch: this.channel, active: now }),
      });
    }, active === 0 ? 0 : 1000);
  }

  private registerSocket(ws: WebSocket): RoomSocket {
    let adapter = this.adapters.get(ws);
    if (!adapter) {
      adapter = {
        sendText: (d) => {
          try { ws.send(d); } catch {}
        },
        sendBinary: (d) => {
          // Drop stale snapshots if a stalled client's socket write queue exceeds 64 KB (engine resyncs it)
          if (typeof ws.bufferedAmount === "number" && ws.bufferedAmount > 65536) return false;
          try {
            ws.send(d as ArrayBuffer);
            return true;
          } catch {
            return false;
          }
        },
        close: (code, reason) => {
          try { ws.close(code, reason); } catch {}
        },
      };
      this.adapters.set(ws, adapter);
      this.room.onOpen(adapter);
      this.scheduleReport();
    }
    return adapter;
  }

  private ensureTimer(): void {
    const count = this._room ? this._room.playerCount : 0;
    if (count > 0 && !this.timer) {
      this.timer = setInterval(() => {
        this._room?.tick();
        // Heartbeat so the lobby never expires a busy channel whose population is stable (~30 s)
        if (++this.tickCount % 450 === 0) this.scheduleReport(true);
      }, 66);
    } else if (count === 0 && this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  private detachSocket(ws: WebSocket): void {
    const adapter = this.adapters.get(ws);
    if (!adapter) return;
    this.adapters.delete(ws);
    this.room.onClose(adapter);
    this.ensureTimer();
    this.scheduleReport();
  }

  async fetch(req: Request): Promise<Response> {
    const url = new URL(req.url);
    if (url.pathname === "/api/verify/code" && req.method === "POST") {
      const body = (await req.json().catch(() => ({}))) as { sessionId?: string };
      return Response.json({ ok: true, code: this.verifier.issueCode(body.sessionId || "anon") });
    }
    if (url.pathname === "/api/verify" && req.method === "POST") {
      const body = (await req.json().catch(() => ({}))) as { sessionId?: string; tweetUrl?: string };
      const key = body.sessionId || req.headers.get("cf-connecting-ip") || "anon";
      const now = Date.now();
      if (now - (this.verifyRateLimit.get(key) ?? 0) < 2000) {
        return Response.json({ ok: false, error: "Please wait a moment before retrying." }, { status: 429 });
      }
      if (this.verifyRateLimit.size >= 512) this.verifyRateLimit.clear();
      this.verifyRateLimit.set(key, now);
      const res = await this.verifier.verify(body.sessionId || "", body.tweetUrl || "");
      return Response.json(res, { status: res.ok ? 200 : 400 });
    }
    if (url.pathname === "/api/room/reset" && req.method === "POST") {
      const token = this.env?.ADMIN_TOKEN;
      const hdr = req.headers.get("x-admin-token") ?? req.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? "";
      if (!token || hdr !== token) {
        return Response.json({ ok: false, error: "Forbidden" }, { status: 403 });
      }
      this.room.reset();
      return Response.json({ ok: true, npcs: this.room.npcCount, players: this.room.playerCount });
    }
    if (req.headers.get("Upgrade") !== "websocket") {
      return new Response("Expected WebSocket", { status: 426 });
    }
    const ch = parseChannel(req.headers.get(CHANNEL_HEADER), CHANNEL_POLICY.maxChannels);
    if (ch > 0 && ch !== this.channel) {
      this.channel = ch;
      if (this._room) this._room.channel = ch;
    }
    // @ts-ignore Cloudflare Workers global
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair) as [WebSocket, WebSocket];

    if (this.ctx && typeof this.ctx.acceptWebSocket === "function") {
      // Cloudflare Durable Objects Hibernatable WebSockets API
      this.ctx.acceptWebSocket(server);
      this.registerSocket(server);
      this.ensureTimer();
    } else {
      // Fallback for non-hibernating runtimes
      // @ts-ignore Cloudflare Workers server.accept()
      server.accept();
      const adapter = this.registerSocket(server);
      this.ensureTimer();
      server.addEventListener("message", (ev) => {
        if (typeof ev.data === "string" || ev.data instanceof ArrayBuffer) {
          this.room.onMessage(adapter, ev.data);
        }
      });
      server.addEventListener("close", () => this.detachSocket(server));
      server.addEventListener("error", () => this.detachSocket(server));
    }

    // @ts-ignore Cloudflare Workers response init
    return new Response(null, { status: 101, webSocket: client });
  }

  webSocketMessage(ws: WebSocket, message: string | ArrayBuffer): void {
    const adapter = this.registerSocket(ws);
    this.ensureTimer();
    this.room.onMessage(adapter, message);
  }

  webSocketClose(ws: WebSocket, code: number, reason: string): void {
    this.detachSocket(ws);
    // Per Cloudflare Workers docs: 1006 (abnormal closure) has no Close frame to acknowledge
    if (code === 1006) return;
    try {
      if (code >= 1000 && code < 5000 && code !== 1004 && code !== 1005 && code !== 1015) {
        ws.close(code, reason);
      } else {
        ws.close();
      }
    } catch {}
  }

  webSocketError(ws: WebSocket): void {
    this.detachSocket(ws);
    try {
      ws.close(1011, "WebSocket error");
    } catch {}
  }

  async alarm(): Promise<void> {
    // Safety sweep if an alarm wakes a hibernated DO; keeps timer consistent with active sockets
    try {
      this.ensureTimer();
    } catch {}
  }
}

/**
 * Channel lobby Durable Object: assigns new sockets to channels using player counts reported by each
 * `TownRoom` (plus optimistic reservations so a join burst spreads correctly before reports arrive).
 * State is in memory only; entries expire if a channel stops reporting.
 */
export class TownLobby {
  private loads = new Map<number, { active: number; reserved: number; at: number }>();

  constructor(_state?: DurableObjectStateLike, _env?: Env) {}

  private expire(now: number): void {
    for (const [ch, l] of this.loads) {
      if (now - l.at > 90_000) this.loads.delete(ch);
    }
  }

  async fetch(req: Request): Promise<Response> {
    const url = new URL(req.url);
    const now = Date.now();
    this.expire(now);
    if (url.pathname === "/assign") {
      const requested = parseChannel(url.searchParams.get("ch"), CHANNEL_POLICY.maxChannels);
      const loads = new Map<number, number>();
      for (const [ch, l] of this.loads) loads.set(ch, l.active + l.reserved);
      const ch = pickChannel(loads, requested, CHANNEL_POLICY);
      const entry = this.loads.get(ch) ?? { active: 0, reserved: 0, at: now };
      entry.reserved++;
      entry.at = now;
      this.loads.set(ch, entry);
      return Response.json({ ch });
    }
    if (url.pathname === "/report" && req.method === "POST") {
      const body = (await req.json().catch(() => ({}))) as { ch?: number; active?: number };
      const ch = typeof body.ch === "number" ? Math.floor(body.ch) : 0;
      const active = typeof body.active === "number" ? Math.max(0, Math.floor(body.active)) : -1;
      if (ch < 1 || ch > CHANNEL_POLICY.maxChannels || active < 0) {
        return Response.json({ ok: false }, { status: 400 });
      }
      if (active === 0) this.loads.delete(ch);
      else this.loads.set(ch, { active, reserved: 0, at: now });
      return new Response(null, { status: 204 });
    }
    if (url.pathname === "/stats") {
      let players = 0;
      const channels: LobbyStats["channels"] = [];
      for (const [ch, l] of Array.from(this.loads).sort((a, b) => a[0] - b[0])) {
        players += l.active;
        channels.push({ ch, active: l.active, reserved: l.reserved });
      }
      return Response.json({ players, channels } satisfies LobbyStats);
    }
    return new Response("Not found", { status: 404 });
  }
}
