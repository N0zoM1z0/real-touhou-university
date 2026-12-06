interface ImportMeta {
  dir: string;
}

declare const process: {
  env: Record<string, string | undefined>;
};

interface Buffer extends Uint8Array {
  subarray(begin?: number, end?: number): Buffer;
  toString(encoding?: string): string;
}

declare const Buffer: {
  from(data: string | ArrayBuffer | ArrayBufferView): Buffer;
};

declare module "node:path" {
  const path: {
    sep: string;
    join(...paths: string[]): string;
    resolve(...paths: string[]): string;
    normalize(p: string): string;
    extname(p: string): string;
  };
  export default path;
}

declare module "node:crypto" {
  interface Hash {
    update(data: string | Uint8Array): Hash;
    digest(encoding: "hex" | "base64"): string;
  }
  const crypto: {
    createHash(algorithm: string): Hash;
  };
  export default crypto;
}

declare module "node:fs" {
  export interface Stats {
    mtimeMs: number;
    isDirectory(): boolean;
    isFile(): boolean;
    size: number;
  }
  export function readdirSync(p: string): string[];
  export function readFileSync(p: string, encoding: "utf8"): string;
  export function readFileSync(p: string): Buffer;
  export function statSync(p: string): Stats;
  export function watch(
    p: string,
    opts: { recursive?: boolean },
    cb: (eventType: string, filename: string | null) => void
  ): unknown;
}

declare module "node:zlib" {
  export const constants: {
    BROTLI_PARAM_QUALITY: number;
  };
  export function brotliCompressSync(
    buf: Uint8Array,
    opts?: { params?: Record<number, number> }
  ): Buffer;
  export function gzipSync(buf: Uint8Array): Buffer;
}

declare namespace Bun {
  interface BunFile extends Blob {
    exists(): Promise<boolean>;
  }
  interface Server {
    port: number;
    upgrade(req: Request, options?: unknown): boolean;
  }
  interface ServerWebSocket {
    /** Per-socket context passed through `server.upgrade(req, { data })`. */
    data: unknown;
    send(data: string): void;
    /** Bytes sent, -1 if queued under backpressure, 0 if dropped. */
    sendBinary(data: ArrayBuffer | Uint8Array): number;
    getBufferedAmount?(): number;
    cork(fn: () => void): void;
    close(code?: number, reason?: string): void;
  }
  function file(path: string): BunFile;
  function write(path: string, data: string | ArrayBuffer | Uint8Array): Promise<number>;
  function serve(opts: {
    port: number;
    fetch(req: Request, server: Server): Response | undefined | Promise<Response | undefined>;
    websocket: {
      perMessageDeflate?: boolean;
      maxPayloadLength?: number;
      backpressureLimit?: number;
      idleTimeout?: number;
      sendPings?: boolean;
      open(ws: ServerWebSocket): void;
      message(ws: ServerWebSocket, message: string | ArrayBuffer | Uint8Array): void;
      close(ws: ServerWebSocket): void;
    };
  }): Server;
}
