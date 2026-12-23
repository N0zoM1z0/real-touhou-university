/**
 * In-browser loopback TownRoomEngine for static hosting (GitHub Pages / Solo Mode).
 * Runs the exact same authoritative `TownRoomEngine` (outdoor & indoor Touhou NPCs,
 * multi-zone interiors, portals, Gap transit, benches, chat, and room activities)
 * directly inside the browser tab with zero WebSocket server required!
 */
import { setCampusEpoch } from "../shared/campus_clock";
import { seasonNow, setSeasonDate } from "../shared/season";
import type { WorldData } from "../shared/grid";
import { RoomConfig, RoomSocket, TownRoomEngine } from "../shared/room";
import type { WorldEntityDef } from "./sprites";

export interface LocalWorldBootData {
  config: RoomConfig;
  walkable: WorldData;
  entities: WorldEntityDef[];
  hashes?: Record<string, string>;
}

/**
 * Mimics the minimal WebSocket surface consumed by `NetClient`, backed directly
 * by an in-process `TownRoomEngine` ticking at 15 Hz.
 */
export class LoopbackWebSocket {
  static readonly OPEN = 1;
  static readonly CLOSED = 3;

  readyState = LoopbackWebSocket.OPEN;
  bufferedAmount = 0;
  binaryType: BinaryType = "arraybuffer";
  onopen: ((ev: Event) => void) | null = null;
  onmessage: ((ev: MessageEvent) => void) | null = null;
  onclose: ((ev: CloseEvent) => void) | null = null;
  onerror: ((ev: Event) => void) | null = null;

  private engine: TownRoomEngine;
  private sock: RoomSocket;
  private timer: ReturnType<typeof setInterval> | null = null;

  constructor(boot: LocalWorldBootData) {
    if (typeof location !== "undefined") {
      const q = new URLSearchParams(location.search);
      setCampusEpoch(q.get("time"), q.get("day"));
      setSeasonDate(q.get("date"));
    }
    this.engine = new TownRoomEngine(
      boot.walkable,
      boot.config,
      boot.hashes ?? {}
    );
    this.engine.season = seasonNow;
    this.engine.syncTransitFromEntities(boot.entities);

    const deliver = (data: string | ArrayBuffer) => {
      if (this.readyState !== LoopbackWebSocket.OPEN) return;
      this.onmessage?.({ data } as MessageEvent);
    };

    this.sock = {
      sendText: (text: string) => deliver(text),
      sendBinary: (buf: ArrayBuffer | Uint8Array) => {
        if (buf instanceof Uint8Array) {
          const copy = new Uint8Array(buf.byteLength);
          copy.set(buf);
          deliver(copy.buffer);
        } else {
          deliver(buf.slice(0));
        }
        return true;
      },
      close: () => this.close(),
    };

    // Open asynchronously on next microtask so NetClient finishes wiring callbacks first
    queueMicrotask(() => {
      if (this.readyState !== LoopbackWebSocket.OPEN) return;
      this.engine.onOpen(this.sock);
      this.onopen?.(new Event("open"));
      this.timer = setInterval(() => {
        if (this.readyState === LoopbackWebSocket.OPEN) {
          this.engine.tick();
        }
      }, 66);
    });
  }

  send(data: string | ArrayBuffer | ArrayBufferView): void {
    if (this.readyState !== LoopbackWebSocket.OPEN) return;
    if (typeof data === "string") {
      this.engine.onMessage(this.sock, data);
    } else if (data instanceof ArrayBuffer) {
      this.engine.onMessage(this.sock, data);
    } else {
      this.engine.onMessage(this.sock, new Uint8Array(data.buffer, data.byteOffset, data.byteLength));
    }
  }

  close(): void {
    if (this.readyState === LoopbackWebSocket.CLOSED) return;
    this.readyState = LoopbackWebSocket.CLOSED;
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    this.engine.onClose(this.sock);
  }
}

/** Detect static hosts (like GitHub Pages or file://) that have no live WebSocket backend. */
export function isStaticOnlyHost(): boolean {
  if (typeof location === "undefined") return false;
  const params = new URLSearchParams(location.search);
  if (params.has("ws") || params.has("multiplayer")) return false;
  if (params.has("solo") || params.has("local")) return true;
  if (location.protocol === "file:") return true;
  const h = location.hostname.toLowerCase();
  return h.endsWith(".github.io") || h.endsWith(".pages.dev") || h.endsWith(".netlify.app");
}
