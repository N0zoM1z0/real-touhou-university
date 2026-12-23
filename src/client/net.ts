import { packDir, rideOf, trickOf } from "../shared/rides";
import type { ToyAsk, ToyEvent } from "../shared/toys";
import { MarzulloClock } from "../shared/clock";
import type { RoomActivityState } from "../shared/interiors";
import { appUrl } from "./base";
import type { LocalWorldBootData, LoopbackWebSocket } from "./localroom";
import { isStaticOnlyHost } from "./statichost";
import {
  BinOp,
  ClientJsonMsg,
  CLOSE_FULL,
  CLOSE_IDLE,
  CLOSE_MOVED,
  COORD_SCALE,
  decodeCorrect,
  decodePong,
  decodeSnapshotTrailer,
  decodeUnwatch,
  Dir,
  FLAG_IS_NPC,
  FLAG_MOVING,
  FLAG_RIDE_BIKE,
  FLAG_RIDE_MOTO,
  FLAG_SITTING,
  FLAG_STEP_PARITY,
  FLAG_TALKING,
  FLAG_THOUGHT,
  PING_BYTES,
  PlayerMeta,
  POS_BYTES,
  ServerJsonMsg,
  SNAPSHOT_ENTRY_BYTES,
  SNAPSHOT_HEADER_BYTES,
  VehicleKind,
  writePingInto,
  writePosInto,
} from "../shared/protocol";
import type { TurnstileJob } from "./turnstile";

const SAMPLE_CAP = 8;
const SAMPLE_MASK = SAMPLE_CAP - 1;
/** Recycled RemoteEntity objects kept across AOI churn, room changes and reconnects. */
const REMOTE_POOL_MAX = 256;

/** Seated residents keep a bus or cable car seat in the ride flags; everybody else rides what the direction byte says. */
function vehicleOf(flags: number, heading: number): VehicleKind {
  if ((flags & FLAG_SITTING) !== 0) return (((flags & FLAG_RIDE_BIKE) !== 0 ? 1 : 0) + ((flags & FLAG_RIDE_MOTO) !== 0 ? 2 : 0)) as VehicleKind;
  return rideOf(heading);
}

export interface RemoteEntity {
  id: number;
  name: string;
  skinIdx: number;
  /** Paint, charm and horn (`kit.ts`). */
  kit: number;
  isNpc: boolean;
  dialogue?: string;
  tx: number;
  ty: number;
  x: number;
  y: number;
  dir: Dir;
  moving: boolean;
  stepParity: number;
  talking: boolean;
  thought: boolean;
  vehicle: VehicleKind;
  /** `TRICK_*` flags of their ride. */
  trick: number;
  sitting: boolean;
  animTime: number;
  spawnedAt: number;
  chatText: string;
  chatUntil: number;
  // Fixed 8-slot circular interpolation ring buffer (zero per-snapshot allocations)
  sampleT: Float64Array;
  sampleX: Float32Array;
  sampleY: Float32Array;
  sampleHead: number;
  sampleLen: number;
}

export interface HelloSpawnHint {
  roomId: string;
  x: number;
  y: number;
  dir: Dir;
  returnX?: number;
  returnY?: number;
}

export interface NetCallbacks {
  onWelcome: (
    id: number,
    name: string,
    skinIdx: number,
    x: number,
    y: number,
    spectating: boolean,
    hashes: Record<string, string>
  ) => void;
  onStatus: (connected: boolean, humanCount: number, rttMs: number, note?: string) => void;
  onPatch: (version: number, changed: string[], hashes: Record<string, string>) => void;
  onCorrect: (x: number, y: number, dir: Dir) => void;
  onRoom?: (roomId: string, x: number, y: number, activity?: RoomActivityState) => void;
  onRoomState?: (roomId: string, activity: RoomActivityState) => void;
  onToy?: (ev: ToyEvent) => void;
  getSpawnHint?: () => HelloSpawnHint | null;
  /** Current viewport size in tiles; drives the server-side AOI window for this client. */
  getViewTiles?: () => { w: number; h: number } | null;
  /** Channel (town instance) the server assigned this socket to. */
  onChannel?: (channel: number) => void;
}

function pushSample(r: RemoteEntity, t: number, x: number, y: number): void {
  if (r.sampleLen === SAMPLE_CAP) {
    r.sampleHead = (r.sampleHead + 1) & SAMPLE_MASK;
    r.sampleLen--;
  }
  const slot = (r.sampleHead + r.sampleLen) & SAMPLE_MASK;
  r.sampleT[slot] = t;
  r.sampleX[slot] = x;
  r.sampleY[slot] = y;
  r.sampleLen++;
}

/** How long a door may stay neither open nor shut, and how often we knock before we play alone. */
const CONNECT_MS = 6000;
const TRIES = 3;

/** A whole room of our own is a good deal of code, and most people have a server. */
export const loadLocalRoom = () => import("./localroom");

export class NetClient {
  myId = 0;
  sessionId: string;
  connected = false;
  readonly entities = new Map<number, RemoteEntity>();
  readonly npcs = new Map<number, RemoteEntity>();
  readonly clock = new MarzulloClock();
  private failures = 0;
  /** Why we are alone, when we did not mean to be. */
  private soloNote: string | undefined;

  private metaCache = new Map<number, PlayerMeta>();
  /** Chat that arrived for an entity not created yet (held back by the server's per-tick entry budget). */
  private pendingChat = new Map<number, { text: string; until: number }>();
  private remotePool: RemoteEntity[] = [];
  private onlineHumans = 1;
  /** Channel to request on (re)connect; 0 lets the server auto-assign. */
  channel = 0;
  private lastViewW = 0;
  private lastViewH = 0;
  private ws: WebSocket | LoopbackWebSocket | null = null;
  private localBoot: LocalWorldBootData | null = null;
  isLocalSolo = false;
  private hasEverOpenedRemote = false;
  private reconnectDelay = 1000;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private netEventsBound = false;
  private reconnectTicket = "";
  private challengeJob: TurnstileJob | null = null;
  private challengeTried = false;
  private closedManually = false;
  private lastSendAt = 0;
  private lastSentX = NaN;
  private lastSentY = NaN;
  private lastSentDir = -1;
  private lastSentFlags = -1;
  private lastSnapMs = 0;
  private lastSnapLocalMs = 0;
  private avgSnapInterval = 66;
  // Room-transition gate: drops stale in-flight snapshots from the previous room until server confirms `room`
  private pendingRoomId: string | null = null;
  private pendingRoomUntil = 0;
  private snapJitterMs = 0;
  private smoothInterpDelay = 110;

  // Reusable fixed-size TX buffers (zero per-send ArrayBuffer allocation)
  private readonly posBuf = new ArrayBuffer(POS_BYTES);
  private readonly posView = new DataView(this.posBuf);
  private readonly pingBuf = new ArrayBuffer(PING_BYTES);
  private readonly pingView = new DataView(this.pingBuf);

  private preferredName: string;
  private preferredSkin: number;
  private fallbackHosts: string[];
  private hostIdx = 0;
  private cb: NetCallbacks;

  constructor(
    name: string,
    skinIdx: number,
    sessionId: string,
    cb: NetCallbacks,
    fallbackHosts: string[] = [],
    channel = 0
  ) {
    this.channel = channel > 0 ? Math.floor(channel) : 0;
    this.preferredName = name;
    this.preferredSkin = skinIdx;
    this.sessionId = sessionId;
    this.cb = cb;
    this.fallbackHosts = [location.host, ...fallbackHosts.filter((h) => h && h !== location.host)];
  }

  humanCount(): number {
    return this.onlineHumans;
  }

  get jitterMs(): number {
    return this.snapJitterMs;
  }

  setLocalBoot(boot: LocalWorldBootData): void {
    this.localBoot = boot;
  }

  connect(): void {
    if (this.closedManually) return;
    if (this.reconnectTimer !== null) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (this.localBoot && isStaticOnlyHost()) {
      void this.connectLocal();
      return;
    }
    if (!this.netEventsBound && typeof window !== "undefined") {
      this.netEventsBound = true;
      // Spawn-style instant offline abort + immediate online reconnect (avoids 15s mobile backoff stalls)
      window.addEventListener("offline", () => {
        if (this.ws && (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING)) {
          try { this.ws.close(4423, "offline"); } catch {}
        }
      });
      window.addEventListener("online", () => {
        if (this.closedManually || this.connected) return;
        this.reconnectDelay = 1000;
        if (!this.ws || this.ws.readyState === WebSocket.CLOSED || this.ws.readyState === WebSocket.CLOSING) {
          this.connect();
        }
      });
    }
    const proto = location.protocol === "https:" ? "wss:" : "ws:";
    const targetHost = this.fallbackHosts[this.hostIdx % this.fallbackHosts.length] || location.host;

    // Adopt speculative early WebSocket opened in <head> (saves 1 RTT on cold boot)
    const win = window as Window & { __earlyWs?: WebSocket | null; __earlyWsQueue?: Array<string | ArrayBuffer> | null };
    let ws: WebSocket;
    let queued: Array<string | ArrayBuffer> | null = null;
    if (
      this.hostIdx === 0 &&
      win.__earlyWs &&
      (win.__earlyWs.readyState === WebSocket.CONNECTING || win.__earlyWs.readyState === WebSocket.OPEN)
    ) {
      ws = win.__earlyWs;
      queued = win.__earlyWsQueue ?? null;
      win.__earlyWs = null;
      win.__earlyWsQueue = null;
    } else {
      if (win.__earlyWs) {
        try { win.__earlyWs.close(); } catch {}
        win.__earlyWs = null;
        win.__earlyWsQueue = null;
      }
      const chQuery = this.channel > 0 ? `?ch=${this.channel}` : "";
      ws = new WebSocket(`${proto}//${targetHost}${appUrl("ws")}${chQuery}`);
    }
    ws.binaryType = "arraybuffer";
    this.ws = ws;
    // Neither yes nor no
    const patience = window.setTimeout(() => {
      if (ws.readyState === WebSocket.CONNECTING) ws.close();
    }, CONNECT_MS);

    const handleOpen = () => {
      window.clearTimeout(patience);
      // The early socket may have opened before anybody listened
      this.hasEverOpenedRemote = true;
      this.connected = true;
      this.challengeTried = false;
      this.reconnectDelay = 1000;
      this.lastSnapMs = 0;
      this.lastSnapLocalMs = 0;
      this.snapJitterMs = 0;
      this.clock.reset();
      this.sendHello();
      this.cb.onStatus(true, this.onlineHumans, this.clock.rttMs, this.soloNote);
    };

    const dispatchData = (data: unknown) => {
      if (typeof data === "string") {
        try {
          const parsed = JSON.parse(data) as ServerJsonMsg | ServerJsonMsg[];
          // Batched per-tick event frames arrive as a JSON array
          if (Array.isArray(parsed)) {
            for (let i = 0; i < parsed.length; i++) this.handleJson(parsed[i]);
          } else {
            this.handleJson(parsed);
          }
        } catch {}
      } else if (data instanceof ArrayBuffer) {
        this.handleBinary(data);
      }
    };

    ws.onopen = handleOpen;
    ws.onmessage = (ev) => dispatchData(ev.data);

    ws.onclose = (ev) => {
      window.clearTimeout(patience);
      if (!this.hasEverOpenedRemote && this.localBoot && ev.code !== CLOSE_MOVED && ev.code !== CLOSE_IDLE && ev.code !== CLOSE_FULL && ++this.failures >= TRIES) {
        this.ws = null;
        void this.connectLocal("Alone: no connection");
        return;
      }
      this.connected = false;
      this.myId = 0;
      this.lastSentX = NaN;
      this.lastSentY = NaN;
      this.lastSentDir = -1;
      this.lastSentFlags = -1;
      this.pendingRoomId = null;
      this.challengeJob?.cancel();
      this.challengeJob = null;
      this.clearEntities();
      if (ev.code === CLOSE_MOVED) {
        this.closedManually = true;
        this.cb.onStatus(false, this.onlineHumans, 0, "moved to another tab");
        return;
      }
      if (ev.code === CLOSE_IDLE) {
        this.closedManually = true;
        this.cb.onStatus(false, this.onlineHumans, 0, "idle disconnect (refresh)");
        return;
      }
      if (ev.code === CLOSE_FULL) {
        this.reconnectDelay = Math.max(this.reconnectDelay, 5000);
        this.cb.onStatus(false, this.onlineHumans, 0, "town full — retrying…");
      } else {
        this.cb.onStatus(false, this.onlineHumans, 0);
      }
      if (!this.closedManually) {
        if (this.fallbackHosts.length > 1) {
          this.hostIdx = (this.hostIdx + 1) % this.fallbackHosts.length;
        }
        const jittered = Math.round(this.reconnectDelay * (0.5 + Math.random()));
        this.reconnectTimer = setTimeout(() => {
          this.reconnectTimer = null;
          this.connect();
        }, jittered);
        this.reconnectDelay = Math.min(15000, this.reconnectDelay * 1.6);
      }
    };

    if (ws.readyState === WebSocket.OPEN) {
      handleOpen();
    }
    if (queued && queued.length > 0) {
      for (const item of queued) dispatchData(item);
    }
  }

  /** Run the room ourselves, and say so if that was not the idea. */
  private async connectLocal(why?: string): Promise<void> {
    this.isLocalSolo = true;
    this.soloNote = why;
    const { LoopbackWebSocket } = await loadLocalRoom();
    if (!this.localBoot || this.closedManually) return;
    const loop = new LoopbackWebSocket(this.localBoot);
    this.ws = loop;
    loop.onopen = () => {
      this.connected = true;
      this.lastSnapMs = 0;
      this.lastSnapLocalMs = 0;
      this.snapJitterMs = 0;
      this.clock.reset();
      this.sendHello();
      this.cb.onStatus(true, 1, 0, this.soloNote);
    };
    loop.onmessage = (ev) => {
      const data = ev.data;
      if (typeof data === "string") {
        try {
          const parsed = JSON.parse(data) as ServerJsonMsg | ServerJsonMsg[];
          if (Array.isArray(parsed)) {
            for (let i = 0; i < parsed.length; i++) this.handleJson(parsed[i]);
          } else {
            this.handleJson(parsed);
          }
        } catch {}
      } else if (data instanceof ArrayBuffer) {
        this.handleBinary(data);
      }
    };
  }

  private sendHello(turnstile?: string): void {
    const hint = this.cb.getSpawnHint?.();
    const view = this.cb.getViewTiles?.() ?? null;
    if (view) {
      this.lastViewW = view.w;
      this.lastViewH = view.h;
    }
    if (hint && hint.roomId !== "outside") {
      this.beginRoomTransition(hint.roomId);
    } else {
      this.pendingRoomId = null;
    }
    this.sendJson({
      t: "hello",
      name: this.preferredName,
      skinIdx: this.preferredSkin,
      kit: this.kit,
      sessionId: this.sessionId,
      rt: this.reconnectTicket || undefined,
      challenge: true,
      turnstile,
      ...(view ? { vw: view.w, vh: view.h } : {}),
      ...(hint
        ? {
            roomId: hint.roomId,
            x: hint.x,
            y: hint.y,
            dir: hint.dir,
            returnX: hint.returnX,
            returnY: hint.returnY,
          }
        : {}),
    });
  }

  disconnect(): void {
    this.closedManually = true;
    this.ws?.close(1000, "handoff");
  }

  /** False if there was nobody to send it to. */
  sendJson(msg: ClientJsonMsg): boolean {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return false;
    this.ws.send(JSON.stringify(msg));
    return true;
  }

  /** Ours. Goes out with the next hello or meta. */
  kit = 0;

  updateMeta(name: string, skinIdx: number): void {
    this.preferredName = name;
    this.preferredSkin = skinIdx;
    this.sendJson({ t: "meta", name, skinIdx, kit: this.kit });
  }

  /** Set off a toy that others can see (`shared/toys.ts`). */
  sendToy(ask: ToyAsk): void {
    this.sendJson({ t: "play", ...ask });
  }

  sendChat(text: string): boolean {
    const clean = text.replace(/\r\n?/g, "\n").trim().slice(0, 200);
    return !clean || (this.connected && this.sendJson({ t: "chat", text: clean }));
  }

  /** Report a viewport resize (tiles) so the server can reshape this client's AOI window. */
  sendView(w: number, h: number): void {
    if (Math.abs(w - this.lastViewW) < 0.5 && Math.abs(h - this.lastViewH) < 0.5) return;
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN || this.myId === 0) return;
    this.lastViewW = w;
    this.lastViewH = h;
    this.sendJson({ t: "view", vw: w, vh: h });
  }

  private recycle(r: RemoteEntity): void {
    if (this.remotePool.length >= REMOTE_POOL_MAX) return;
    r.sampleHead = 0;
    r.sampleLen = 0;
    r.chatText = "";
    r.chatUntil = 0;
    this.remotePool.push(r);
  }

  private clearEntities(): void {
    for (const r of this.entities.values()) this.recycle(r);
    this.entities.clear();
    this.npcs.clear();
    this.pendingChat.clear();
  }

  private removeEntity(id: number): void {
    const old = this.entities.get(id);
    if (old) this.recycle(old);
    this.entities.delete(id);
    this.npcs.delete(id);
  }

  sendTalk(npcId: number, active: boolean): void {
    this.sendJson({ t: "talk", npcId, active });
  }

  sendTransit(station: string): void {
    this.sendJson({ t: "transit", station });
  }

  private beginRoomTransition(targetRoomId: string): void {
    this.clearEntities();
    this.pendingRoomId = targetRoomId;
    this.pendingRoomUntil = performance.now() + 3000;
  }

  sendEnter(buildingId: string, targetRoomId?: string, door?: string): void {
    if (targetRoomId) this.beginRoomTransition(targetRoomId);
    else this.clearEntities();
    this.sendJson(door ? { t: "enter", buildingId, door } : { t: "enter", buildingId });
  }

  /** Use an interior portal (stairs, hatch, side exit); `targetRoomId` gates in-flight snapshots. */
  sendPortal(portalId: string, targetRoomId: string): void {
    this.beginRoomTransition(targetRoomId);
    this.sendJson({ t: "portal", id: portalId });
  }

  sendExit(): void {
    this.beginRoomTransition("outside");
    this.sendJson({ t: "exit" });
  }

  sendRoomAction(action: "note" | "score" | "counter", payload?: { text?: string; value?: number }): void {
    this.sendJson({ t: "room_action", action, ...payload });
  }

  sendTransport(mode: "catapult" | "cablecar" | "gap" | "boat" | "bus", toX: number, toY: number): void {
    this.lastSentX = toX;
    this.lastSentY = toY;
    this.sendJson({ t: "transport", mode, toX: Math.round(toX), toY: Math.round(toY) });
  }

  maybeSendPing(now: number): void {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN || this.myId === 0) return;
    const slot = this.clock.pollPing(now);
    if (slot >= 0) {
      writePingInto(this.pingView, slot, now);
      this.ws.send(this.pingBuf);
    }
  }

  /** Reset stale interpolation buffers & re-lock clock when tab returns from background */
  onWakeup(): void {
    this.lastSnapMs = 0;
    this.lastSnapLocalMs = 0;
    this.snapJitterMs = 0;
    this.clock.reset();
    for (const r of this.entities.values()) {
      r.x = r.tx;
      r.y = r.ty;
      r.sampleHead = 0;
      r.sampleLen = 0;
    }
  }

  posIntervalMs(): number {
    const humans = this.onlineHumans;
    return humans < 50 ? 66 : humans < 200 ? 150 : humans < 500 ? 333 : 500;
  }

  maybeSendPos(
    now: number,
    x: number,
    y: number,
    dir: Dir,
    moving: boolean,
    stepParity: number,
    vehicle: VehicleKind = 0,
    typing = false,
    sitting = false,
    trick = 0
  ): void {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN || this.myId === 0) return;
    const heading = packDir(dir, sitting ? 0 : vehicle, trick);
    const typingFlag = typing ? FLAG_THOUGHT : 0;
    const sitFlag = sitting ? FLAG_SITTING : 0;
    const flags = (moving ? FLAG_MOVING : 0) | (stepParity ? FLAG_STEP_PARITY : 0) | typingFlag | sitFlag;
    const wasMoving = (this.lastSentFlags & FLAG_MOVING) !== 0;
    // Flush immediately on start-of-walk, stop, direction change, mount/dismount, typing, or sit/stand
    const prevTyping = this.lastSentFlags & FLAG_THOUGHT;
    const prevSit = this.lastSentFlags & FLAG_SITTING;
    const urgent =
      (!wasMoving && moving) ||
      (wasMoving && !moving) ||
      (this.lastSentDir !== -1 && heading !== this.lastSentDir) ||
      (this.lastSentFlags !== -1 && (typingFlag !== prevTyping || sitFlag !== prevSit));

    const interval = this.posIntervalMs();
    if (!urgent && now - this.lastSendAt < interval) return;
    // Spawn-style TX backpressure guard: drop non-urgent intermediate poses on congested links
    if (!urgent && this.ws.bufferedAmount > 4096) return;

    const dx = x - this.lastSentX;
    const dy = y - this.lastSentY;
    const moved = Number.isNaN(dx) || Math.abs(dx) + Math.abs(dy) > 0.003;
    if (!urgent && !moved && heading === this.lastSentDir && flags === this.lastSentFlags) return;

    this.lastSendAt = now;
    this.lastSentX = x;
    this.lastSentY = y;
    this.lastSentDir = heading;
    this.lastSentFlags = flags;
    writePosInto(this.posView, x, y, heading, flags);
    this.ws.send(this.posBuf);
  }

  /** Tick-stamped buffered interpolation using Marzullo synced server time + Lightyear-style smoothed jitter buffer */
  tickEntities(now: number, dt: number): void {
    const targetDelay = Math.max(90, Math.min(450, this.avgSnapInterval * 1.35 + this.snapJitterMs * 2.0));
    // Asymmetric dt-independent EMA (Lightyear RemoteTimeline pattern): ramp up quickly on jitter spikes, decay gently when calm
    const delayRate = targetDelay > this.smoothInterpDelay ? 12 : 1.2;
    this.smoothInterpDelay += (targetDelay - this.smoothInterpDelay) * (1 - Math.exp(-dt * delayRate));
    const interpDelay = this.smoothInterpDelay;
    const renderServerTime = this.clock.synced ? this.clock.serverNow(now) - interpDelay : 0;
    const alpha = 1 - Math.exp(-dt * 12);
    const maxStep = Math.max(0.05, dt * 18);
    const maxStepSq = maxStep * maxStep;

    for (const r of this.entities.values()) {
      let interpolated = false;
      if (this.clock.synced && r.sampleLen >= 2) {
        while (r.sampleLen > 2) {
          const second = (r.sampleHead + 1) & SAMPLE_MASK;
          if (r.sampleT[second] <= renderServerTime) {
            r.sampleHead = second;
            r.sampleLen--;
          } else {
            break;
          }
        }
        const i0 = r.sampleHead;
        const i1 = (i0 + 1) & SAMPLE_MASK;
        const t0 = r.sampleT[i0];
        const t1 = r.sampleT[i1];
        if (renderServerTime >= t0 && renderServerTime <= t1 && t1 > t0) {
          if (t1 - t0 <= 600) {
            const frac = (renderServerTime - t0) / (t1 - t0);
            r.x = r.sampleX[i0] + (r.sampleX[i1] - r.sampleX[i0]) * frac;
            r.y = r.sampleY[i0] + (r.sampleY[i1] - r.sampleY[i0]) * frac;
          } else {
            // Entity resumed moving after a long idle gap: hold at idle pose until the final 150ms ramp to t1
            // so we don't fall through to un-delayed (r.tx, r.ty) and snap backward when normal interp resumes.
            const rampStart = t1 - 150;
            const frac = renderServerTime <= rampStart ? 0 : (renderServerTime - rampStart) / 150;
            r.x = r.sampleX[i0] + (r.sampleX[i1] - r.sampleX[i0]) * frac;
            r.y = r.sampleY[i0] + (r.sampleY[i1] - r.sampleY[i0]) * frac;
          }
          interpolated = true;
        }
      }
      if (!interpolated) {
        const dx = r.tx - r.x;
        const dy = r.ty - r.y;
        const distSq = dx * dx + dy * dy;
        if (distSq > 36) {
          r.x = r.tx;
          r.y = r.ty;
        } else if (distSq > 0.00001) {
          const stepX = dx * alpha;
          const stepY = dy * alpha;
          const stepLenSq = stepX * stepX + stepY * stepY;
          if (stepLenSq > maxStepSq) {
            const s = maxStep / Math.sqrt(stepLenSq);
            r.x += stepX * s;
            r.y += stepY * s;
          } else {
            r.x += stepX;
            r.y += stepY;
          }
        }
      }

      const rx = r.tx - r.x;
      const ry = r.ty - r.y;
      if (r.moving || rx * rx + ry * ry > 0.0016) {
        r.animTime += dt * (r.isNpc ? 2.5 : 4.2);
      } else {
        r.animTime = 0;
      }
    }
  }

  /** Synchronized server-elapsed clock in seconds for the deterministic Campus Loop Bus timetable. */
  getBusClockSec(now = performance.now()): number {
    if (this.lastSnapLocalMs > 0) {
      return (this.lastSnapMs + Math.max(0, now - this.lastSnapLocalMs)) * 0.001;
    }
    return now * 0.001;
  }

  private handleJson(msg: ServerJsonMsg): void {
    if (msg.t === "challenge" && typeof msg.sitekey === "string") {
      if (this.challengeJob || this.challengeTried) return;
      this.challengeTried = true;
      const ws = this.ws;
      const sitekey = msg.sitekey;
      void import("./turnstile")
        .then(({ requestTurnstile }) => {
          if (this.ws !== ws || this.closedManually) return;
          const job = (this.challengeJob = requestTurnstile(sitekey));
          return job.promise
            .then((token) => {
              if (this.ws !== ws || this.closedManually) return;
              this.sendHello(token);
            })
            .finally(() => {
              if (this.challengeJob === job) this.challengeJob = null;
            });
        })
        .catch(() => {
          if (this.ws === ws) this.cb.onStatus(false, this.onlineHumans, 0, "human check failed");
        });
      return;
    }
    if (msg.t === "busy" || msg.t === "full") {
      const waitMs = Math.max(2000, Math.min(15000, (msg.retryAfter ?? 5) * 1000));
      this.reconnectDelay = Math.max(this.reconnectDelay, waitMs);
      this.cb.onStatus(false, this.onlineHumans, 0, msg.t === "full" ? "town full — retrying…" : "server busy — retrying…");
      return;
    }
    if (msg.t === "welcome") {
      if (typeof msg.rt === "string") this.reconnectTicket = msg.rt;
      this.myId = msg.id;
      this.clearEntities();
      this.metaCache.clear();
      // Welcome carries static NPC metadata only; player metadata is pushed as players enter our AOI
      for (let i = 0; i < msg.entities.length; i++) {
        const e = msg.entities[i];
        if (e.id !== this.myId) this.metaCache.set(e.id, e);
      }
      if (typeof msg.online === "number") this.onlineHumans = Math.max(1, msg.online);
      if (typeof msg.channel === "number" && msg.channel > 0) {
        this.channel = msg.channel;
        this.cb.onChannel?.(msg.channel);
      }
      this.cb.onWelcome(msg.id, msg.name, msg.skinIdx, msg.x, msg.y, msg.spectating, msg.hashes ?? {});
      this.cb.onStatus(true, this.onlineHumans, this.clock.rttMs, this.soloNote);
    } else if (msg.t === "patch") {
      this.cb.onPatch(msg.version, msg.changed, msg.hashes);
    } else if (msg.t === "online") {
      if (typeof msg.n === "number" && msg.n !== this.onlineHumans) {
        this.onlineHumans = Math.max(1, msg.n);
        this.cb.onStatus(this.connected, this.onlineHumans, this.clock.rttMs, this.soloNote);
      }
    } else if (msg.t === "unwatch") {
      for (let i = 0; i < msg.ids.length; i++) this.removeEntity(msg.ids[i]);
    } else if (msg.t === "meta") {
      const m = this.metaCache.get(msg.id);
      if (m) {
        m.name = msg.name;
        m.skinIdx = msg.skinIdx;
        m.kit = msg.kit;
        // Refresh insertion order so eviction below always drops the least recently delivered metas
        // (the server skips re-sending up to its last 1024 deliveries, which must stay cached here)
        this.metaCache.delete(msg.id);
        this.metaCache.set(msg.id, m);
      } else {
        if (this.metaCache.size >= 4096) {
          for (const [k, v] of this.metaCache) {
            if (!v.isNpc && !this.entities.has(k)) {
              this.metaCache.delete(k);
              if (this.metaCache.size < 3584) break;
            }
          }
        }
        this.metaCache.set(msg.id, { id: msg.id, name: msg.name, skinIdx: msg.skinIdx, kit: msg.kit });
      }
      const r = this.entities.get(msg.id);
      if (r) {
        r.name = msg.name;
        r.skinIdx = msg.skinIdx;
        r.kit = msg.kit ?? 0;
      }
    } else if (msg.t === "chat") {
      const r = this.entities.get(msg.id);
      if (r) {
        r.chatText = msg.text;
        r.chatUntil = performance.now() + Math.min(9500, 5000 + msg.text.length * 45);
      } else {
        if (this.pendingChat.size >= 128) this.pendingChat.clear();
        this.pendingChat.set(msg.id, { text: msg.text, until: performance.now() + 2000 });
      }
    } else if (msg.t === "play") {
      this.cb.onToy?.(msg);
    } else if (msg.t === "reset") {
      // Server cleared every watched set and will re-send the full AOI on its next tick
      this.clearEntities();
    } else if (msg.t === "room") {
      // Ignore stale in-flight room confirmations during an optimistic transition — but never a server
      // `resync` (rejected transition), which is authoritative and followed by a full snapshot
      if (!msg.resync && this.pendingRoomId && msg.roomId !== this.pendingRoomId && performance.now() < this.pendingRoomUntil) {
        return;
      }
      this.pendingRoomId = null;
      this.clearEntities();
      this.cb.onRoom?.(msg.roomId, msg.x, msg.y, msg.activity);
    } else if (msg.t === "room_state") {
      this.cb.onRoomState?.(msg.roomId, msg.activity);
    }
  }

  private handleBinary(buf: ArrayBuffer): void {
    const u8 = new Uint8Array(buf);
    if (u8.byteLength === 0) return;

    if (u8[0] === BinOp.Pong) {
      const pong = decodePong(u8);
      if (pong) {
        this.clock.onPong(pong.clientSendMs, pong.serverTimeMs, performance.now());
        this.cb.onStatus(this.connected, this.onlineHumans, this.clock.rttMs, this.soloNote);
      }
      return;
    }

    if (u8[0] === BinOp.Correct) {
      if (this.pendingRoomId !== null && performance.now() < this.pendingRoomUntil) return;
      const corr = decodeCorrect(u8);
      if (corr) this.cb.onCorrect(corr.x, corr.y, corr.dir);
      return;
    }

    if (u8[0] === BinOp.Unwatch) {
      const ids = decodeUnwatch(u8);
      if (ids) {
        for (let i = 0; i < ids.length; i++) this.removeEntity(ids[i]);
      }
      return;
    }

    // Zero-allocation inline binary snapshot decode directly into RemoteEntity ring buffers (no DataView)
    if (u8[0] === BinOp.Snapshot) {
      if (u8.byteLength < SNAPSHOT_HEADER_BYTES) return;
      // 32 bits are fifty days, and a room may be older
      const low = (u8[1] | (u8[2] << 8) | (u8[3] << 16) | (u8[4] << 24)) >>> 0;
      const serverMs = this.clock.synced ? low + Math.round((this.clock.serverNow(performance.now()) - low) / 2 ** 32) * 2 ** 32 : low;
      const n = u8[5] | (u8[6] << 8);
      const dataEnd = SNAPSHOT_HEADER_BYTES + n * SNAPSHOT_ENTRY_BYTES;
      if (u8.byteLength < dataEnd) return;

      // Decode JSON events piggybacked onto the tail of this binary Snapshot frame. Metadata, online count
      // & unwatch apply before the entries (new entities get their names) — and even while the room
      // transition gate drops the entries, because the server only sends each player's meta once.
      // Chat applies after the entries (bubbles on entities created by this frame).
      let trailer: ServerJsonMsg[] | null = null;
      if (dataEnd < u8.byteLength) {
        trailer = decodeSnapshotTrailer(u8, dataEnd);
        if (trailer) {
          for (let i = 0; i < trailer.length; i++) {
            if (trailer[i].t !== "chat") this.handleJson(trailer[i]);
          }
        }
      }
      if (this.pendingRoomId !== null) {
        if (performance.now() < this.pendingRoomUntil) return;
        this.pendingRoomId = null;
      }

      const now = performance.now();
      if (this.lastSnapMs > 0) {
        const delta = serverMs - this.lastSnapMs;
        if (delta >= 20 && delta <= 1000) {
          this.avgSnapInterval = this.avgSnapInterval * 0.85 + delta * 0.15;
          if (this.lastSnapLocalMs > 0) {
            const arrivalDiff = Math.abs(now - this.lastSnapLocalMs - delta);
            if (arrivalDiff <= 500) {
              this.snapJitterMs = this.snapJitterMs * 0.875 + arrivalDiff * 0.125;
            }
          }
        }
      }
      this.lastSnapMs = serverMs;
      this.lastSnapLocalMs = now;
      let off = SNAPSHOT_HEADER_BYTES;
      for (let i = 0; i < n; i++) {
        const id = u8[off] | (u8[off + 1] << 8);
        const x = (((u8[off + 2] | (u8[off + 3] << 8)) << 16) >> 16) / COORD_SCALE;
        const y = (((u8[off + 4] | (u8[off + 5] << 8)) << 16) >> 16) / COORD_SCALE;
        const dir = (u8[off + 6] & 3) as Dir;
        const flags = u8[off + 7];
        const skinIdx = u8[off + 8];
        off += SNAPSHOT_ENTRY_BYTES;

        if (id === this.myId) continue;
        const isNpc = (flags & FLAG_IS_NPC) !== 0;
        let r = this.entities.get(id);
        if (!r) {
          const meta = this.metaCache.get(id);
          const vehicle = vehicleOf(flags, u8[off - SNAPSHOT_ENTRY_BYTES + 6]!);
          const trick = trickOf(u8[off - SNAPSHOT_ENTRY_BYTES + 6]!);
          const sitting = (flags & FLAG_SITTING) !== 0;
          const pooled = this.remotePool.pop();
          if (pooled) {
            r = pooled;
            r.id = id;
            r.name = meta?.name ?? (isNpc ? `NPC #${id}` : `Guest #${id}`);
            r.skinIdx = meta?.skinIdx ?? skinIdx;
            r.kit = meta?.kit ?? 0;
            r.isNpc = isNpc;
            r.dialogue = meta?.dialogue;
            r.tx = x;
            r.ty = y;
            r.x = x;
            r.y = y;
            r.dir = dir;
            r.moving = (flags & FLAG_MOVING) !== 0;
            r.stepParity = (flags & FLAG_STEP_PARITY) !== 0 ? 1 : 0;
            r.talking = (flags & FLAG_TALKING) !== 0;
            r.thought = (flags & FLAG_THOUGHT) !== 0;
            r.vehicle = vehicle;
            r.trick = trick;
            r.sitting = sitting;
            r.animTime = 0;
            r.spawnedAt = now;
            r.chatText = "";
            r.chatUntil = 0;
            r.sampleHead = 0;
            r.sampleLen = 0;
          } else {
            r = {
              id,
              name: meta?.name ?? (isNpc ? `NPC #${id}` : `Guest #${id}`),
              skinIdx: meta?.skinIdx ?? skinIdx,
              kit: meta?.kit ?? 0,
              isNpc,
              dialogue: meta?.dialogue,
              tx: x,
              ty: y,
              x,
              y,
              dir,
              moving: (flags & FLAG_MOVING) !== 0,
              stepParity: (flags & FLAG_STEP_PARITY) !== 0 ? 1 : 0,
              talking: (flags & FLAG_TALKING) !== 0,
              thought: (flags & FLAG_THOUGHT) !== 0,
              vehicle,
              trick,
              sitting,
              animTime: 0,
              spawnedAt: now,
              chatText: "",
              chatUntil: 0,
              sampleT: new Float64Array(SAMPLE_CAP),
              sampleX: new Float32Array(SAMPLE_CAP),
              sampleY: new Float32Array(SAMPLE_CAP),
              sampleHead: 0,
              sampleLen: 0,
            };
          }
          pushSample(r, serverMs, x, y);
          this.entities.set(id, r);
          if (isNpc) this.npcs.set(id, r);
          if (this.pendingChat.size > 0) {
            const pc = this.pendingChat.get(id);
            if (pc) {
              this.pendingChat.delete(id);
              if (pc.until > now) {
                r.chatText = pc.text;
                r.chatUntil = now + Math.min(9500, 5000 + pc.text.length * 45);
              }
            }
          }
        } else {
          if (r.sampleLen === 0) {
            r.x = x;
            r.y = y;
          }
          r.tx = x;
          r.ty = y;
          r.dir = dir;
          r.moving = (flags & FLAG_MOVING) !== 0;
          r.stepParity = (flags & FLAG_STEP_PARITY) !== 0 ? 1 : 0;
          r.talking = (flags & FLAG_TALKING) !== 0;
          r.thought = (flags & FLAG_THOUGHT) !== 0;
          r.vehicle = vehicleOf(flags, u8[off - SNAPSHOT_ENTRY_BYTES + 6]!);
          r.trick = trickOf(u8[off - SNAPSHOT_ENTRY_BYTES + 6]!);
          r.sitting = (flags & FLAG_SITTING) !== 0;
          r.skinIdx = skinIdx;
          pushSample(r, serverMs, x, y);
        }
      }
      if (trailer) {
        for (let i = 0; i < trailer.length; i++) {
          if (trailer[i].t === "chat") this.handleJson(trailer[i]);
        }
      }
    }
  }
}
