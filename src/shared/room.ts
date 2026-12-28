/**
 * Unified runtime-agnostic TownRoomEngine (runs identically in Bun & Cloudflare Durable Objects).
 * One engine = one channel (town instance). Optimized for high concurrency:
 *  - Separate ID spaces (1..4095 NPCs, 4096..65535 players) with wrap-around collision safety
 *  - Encode-once per-tick binary entity staging table + double-buffered AOI `watched` sets
 *  - Viewport-shaped per-client AOI windows with a reduced update rate for the off-screen margin band
 *  - Per-cell (16x16 tile) dirty ticks so idle clients in quiet areas are skipped in O(cells)
 *  - Per-client event queues (chat, meta, online count, unwatch) flushed once per tick, piggybacked
 *    onto that tick's binary snapshot frame (one WS frame per client per tick)
 *  - Player metadata pushed when an entity first enters a client's AOI (no O(N) join broadcasts)
 */
import { BONFIRE, HotPotato, SPUD_REACH, type SpudBody } from "./potato";
import { BASIN_RANGE, FINGER_SELF, POKE_REST_MS, REACH, ROPE, ROPE_REST_MS, TABLE, unlucky } from "./pranks";
import { BENCH_REST_MS, BENCHES, benchAt, benchOf, type BenchPose, type Gallop, gallopOf, JIZO, JIZO_MS, JIZO_REACH } from "./strays";
import { Frost, PRAISE_REACH, THAW_GRACE_SEC } from "./frost";
import { inGrove } from "./grove";
import { hushNights, LongNight } from "./imperishable";
import { anchorBus, busPlace, FRESH_MS, Mochi, nearMortar, SNAPS, STICK_REACH } from "./mochi";
import { Lunch } from "./somen";
import { crocOn, crocsOut, mayTell, SULK_SEC } from "./wani";
import { CORRIDOR, mayLoop, MOON, PERIOD } from "./moon";
import { HOUSE_KINDS, Household, inHouse } from "./household";
import { inMayohiga, MAT_KINDS, Mats } from "./mats";
import { FUTONS } from "./pillows";
import { inMansion, Mansion, MANSION_KINDS } from "./mansion";
import { Bookshop, inShop, SHOP } from "./bookshop";
import type { OldHall, RoomField } from "./oldhall";
import { Halves, MEZZANINE } from "./halves";
import { Composing, PRESSROOM } from "./lead";
import { LIBRARY, Sneeze } from "./choo";
import { Crane, WORKSHOP } from "./claw";
import { LAB, Tidiness } from "./heap";
import { Lecture, LECTURE } from "./late";
import { OneRite } from "./onerite";
import { DarkPot, DINER } from "./pot";
import { Auction, KOURINDOU } from "./price";
import { ROOFTOP } from "./shout";
import { CLASSROOM, inClassroom, LONG_ONE, LONG_REACH, Terakoya } from "./terakoya";
import { HALL, inShrine, Shrine } from "./shrine";
import { thatch } from "./roof";
import { HOUSE, inNether, Nether, STAIR_PERIOD, stairLoops } from "./nether";
import { GARDEN, stray } from "./lost";
import { packRam, RAM_REACH, RAM_REST_MS, ramOf } from "./ram";
import { SumoReferee } from "./sumo";
import { WorldStore } from "./ecs";
import { TownGrid, WorldData } from "./grid";
import { FIRST_INDOOR_NPC_ID, IndoorNpc, IndoorNpcHooks, IndoorNpcSystem } from "./indoorNpc";
import {
  buildInteriorWorldData,
  cloneActivityState,
  getInteriorById,
  getInteriorDoor,
  getInteriorForBuilding,
  getInteriorPortal,
  InteriorDef,
  interiorPortalAt,
  interiorSeatTiles,
  INTERIORS,
  isInteriorExitTile,
  RoomActivityState,
} from "./interiors";
import { DEFAULT_CHANNEL_POLICY } from "./channels";
import { MAX_NPC_ID, NpcConfigData, NpcSystem, type ServerNpc } from "./npc";
import { campusDay, campusMinute } from "./campus_clock";
import { Commuters } from "./commute";
import { cleanKit, hornOf } from "./kit";
import { onDutyIndoors } from "./presence";
import { BUS_STOPS } from "./bus_schedule";
import { INTERIOR_DOORS } from "./interior_doors";
import { PHYSICAL_CABLE_TOWERS } from "./cable_schedule";
import { HideSeek, Seek, SEEK_RANGE, type Hider } from "./hideseek";
import { LOAD_MAX, packDir, Ride, rideOf, rideSpec, TOW_REACH, trickOf } from "./rides";
import type { Trails } from "./trails";
import { onTrain, TRAIN_ID } from "./train";
import { When } from "./slips";
import { StolenSpring } from "./spring";
import { CampusGames, FAR_KINDS, GAME_KINDS } from "./campus_games";
import { Crowd, isCarrier } from "./carrier";
import type { CampusField, Resident } from "./field";
import { Wet } from "./ink";
import { WET_SEC } from "./print";
import { Did, WAY } from "./scroll";
import { loud, Noise } from "./dream";
import { BELL, BELL_REACH, Peal, ROPE_END, Vigil, vigilAt } from "./bell";
import { Season } from "./season";
import { GIANT_AT, GIANT_ID, GiantPump, onGiant, PUMP_REACH } from "./giant";
import { DISGUISE_BASE, isToyKind, type ToyAsk, type ToyEvent } from "./toys";
import {
  BinOp,
  ClientJsonMsg,
  CLOSE_FULL,
  CLOSE_IDLE,
  CLOSE_MOVED,
  CLOSE_OVERSIZE,
  COORD_SCALE,
  CORRECT_BYTES,
  Dir,
  encodeStringInto,
  FLAG_IS_NPC,
  FLAG_RIDE_BIKE,
  FLAG_RIDE_MOTO,
  FLAG_SITTING,
  PONG_BYTES,
  POS_BYTES,
  ServerJsonMsg,
  SNAPSHOT_ENTRY_BYTES,
  SNAPSHOT_HEADER_BYTES,
  writeCorrectInto,
  writeSnapshotEntry,
  writeSnapshotHeader,
} from "./protocol";
import { SpatialHash } from "./spatial";

export type RoomConfig = NpcConfigData & {
  transitStops?: Array<{ id: string; name: string; x: number; y: number }>;
  tuning?: NpcConfigData["tuning"] & {
    maxSnapshotEntities?: number;
    /** Off-screen AOI margin entities are refreshed every N ticks (1 = every tick). */
    farUpdateDivisor?: number;
    /** Auto-assignment fills a channel up to this many active players before opening the next one. */
    channelSoftCap?: number;
    /** Upper bound on concurrently open channels per server / Worker deployment. */
    maxChannels?: number;
  };
};

export const FIRST_PLAYER_ID = MAX_NPC_ID + 1; // 4096
/** Residents at the bell, over the New Year. */
const RINGERS = 7;
/** What a strand of mochi is stuck to when that is not anybody. */
const NO_ID = -99;
const MAX_PLAYER_ID = 65535;
const MAX_ENTITIES_ID = 65536;
const INITIAL_STAGING_CAP = 8192; // Starts at ~80 KB instead of 655 KB per DO; grows lazily up to 65536

/** Tiles of AOI kept beyond the visible viewport half-extent (covers interpolation delay & tall sprites). */
export const AOI_VIEW_MARGIN = 3;
/** Smallest AOI half-extent accepted from a client viewport report. */
export const AOI_MIN_RADIUS = 8;
/** Extra tiles an already-watched entity may drift past the AOI edge before it is unwatched. */
const AOI_HYSTERESIS = 2;
/** Toys: how often one player may set one off, how close a fright has to be, and how long a victim is left alone. */
const TOY_INTERVAL_MS = 250;
const SIGNATURE_INTERVAL_MS = 2500;
const BOO_REACH = 3;
const BOO_REST_MS = 5000;
/** Whoever "carries" a resident who is in the ring, or on the group project. */
const WRESTLING = -9;
const TRAP_MS = 600_000;
/** How long somebody who was had out of the house may stay out. */
const TRUANT_MS = 70_000;
/** Min gap between full room resyncs for one client (rejected enter/portal spam must not force crowd-sized work). */
const ROOM_RESYNC_MIN_MS = 500;
const ONLINE_BROADCAST_MS = 2000;
/**
 * Per-client open-addressing table of player metas already delivered (id -> meta revision).
 * Cleared when 75% full; the client keeps >= 3584 most recently delivered metas (see net.ts),
 * so anything the server still remembers sending is guaranteed to be cached client-side.
 */
const SENT_META_SLOTS = 2048;
const SENT_META_MASK = SENT_META_SLOTS - 1;
const SENT_META_MAX = (SENT_META_SLOTS * 3) >> 2;
const ROOM_STATE_MIN_INTERVAL_MS = 250;

// Per-cell dirty ticks share the SpatialHash bucket geometry (16x16 tiles, 64x64 direct grid)
const CELL_SHIFT = 4;
const CELL_GRID_SHIFT = 6;
const CELL_GRID_HALF = 32;
const CELL_GRID_MASK = (1 << CELL_GRID_SHIFT) - 1;
const CELL_GRID_SIZE = 1 << (CELL_GRID_SHIFT * 2);

const OUTSIDE = "outside";
const OUTSIDE_IDX = 0;

/**
 * Every room (outdoors + each interior) shares ONE spatial hash and ONE dirty-cell grid: interior rooms
 * are placed at fixed slots of the 1024x1024-tile direct-indexed range, far enough apart (> the max
 * watcher reach) that AOI queries never cross rooms. Rooms too large for a slot fall back to offsets
 * beyond the direct range (still correct; Map-backed buckets and no idle skip).
 */
const ROOM_SLOT_XS = [-500, -320, -140, 40, 220];
const ROOM_SLOT_YS = [100, 220, 340, -160, -280, -400];
const ROOM_SLOT_MAX_W = 96;
const ROOM_SLOT_MAX_H = 36;

interface RoomSpace {
  id: string;
  idx: number;
  def: InteriorDef | null;
  grid: TownGrid;
  /** Offset of this room's local tile coordinates inside the shared spatial hash / dirty-cell grid. */
  offX: number;
  offY: number;
  /** Local tile bounds (tile centers +/- 0.5), mirroring the client camera clamp. */
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  /** Seat tiles (packed local coords) where FLAG_SITTING may rest on an unwalkable tile. */
  seats: Set<number>;
}

const seatKey = (x: number, y: number): number => ((x + 2048) << 12) | ((y + 2048) & 0xfff);

export interface RoomSocket {
  sendText(data: string): void;
  /** Return `false` when the transport dropped the frame (e.g. backpressure); anything else = sent. */
  sendBinary(data: ArrayBuffer | Uint8Array): boolean | void;
  close(code?: number, reason?: string): void;
  /** Optional transport-level write batching (e.g. uWebSockets ws.cork in Bun) */
  cork?(fn: () => void): void;
}

const PER_SEC = 30;
const BURST = 90;

export interface PlayerState {
  sock: RoomSocket;
  listIdx: number;
  id: number;
  sessionId: string;
  spectating: boolean;
  roomId: string;
  roomIdx: number;
  returnX: number;
  returnY: number;
  name: string;
  skinIdx: number;
  /** The last look that was not a disguise. */
  under: number;
  x: number;
  y: number;
  cellX: number;
  cellY: number;
  dir: Dir;
  flags: number;
  talkingToNpcId: number;
  lastPosAt: number;
  /** What they are riding, from the last position we believed. */
  ride: number;
  /** Whose ride they are behind, or 0. */
  hitch: number;
  kit: number;
  lastHitchAt: number;
  /** Token-bucket movement allowance in tiles (absorbs brief network jitter bursts without allowing sustained speedhacks). */
  moveBudget: number;
  lastActiveAt: number;
  lastChatAt: number;
  lastMetaAt: number;
  metaBroadcastPending: boolean;
  /** Cached `{"t":"meta",...}` JSON for this player (null = rebuild on next use). */
  metaJson: string | null;
  /** Bumped (engine-wide sequence) whenever name/skin changes. */
  metaRev: number;
  lastTalkAt: number;
  lastToyAt: number;
  /** Messages they may still send at once, and since when that has been filling up. */
  allowance: number;
  allowedAt: number;
  lastFlightAt: number;
  lastSignatureAt: number;
  lastRoomActionAt: number;
  lastRoomSwitchAt: number;
  /** Last full room resync (`resyncRoom`); further rejections inside ROOM_RESYNC_MIN_MS are coalesced. */
  lastRoomResyncAt: number;
  roomResyncDue: boolean;
  lastTransitAt: number;
  helloSeen: boolean;
  /** Reported viewport size in tiles (0 = unknown -> default AOI radius). */
  viewW: number;
  viewH: number;
  /** AOI half-extents (tiles) and the on-screen "near" band refreshed every tick. */
  aoiRx: number;
  aoiRy: number;
  nearRx: number;
  nearRy: number;
  watched: Uint16Array;
  watchedLen: number;
  nextWatched: Uint16Array;
  deferred: number[];
  deferredNext: number[];
  /** Dirty margin-band entities waiting for this client's next far-update tick. */
  farPending: number[];
  /** Pre-serialized JSON events delivered with this client's next tick frame. */
  events: string[];
  /** Lazily allocated sent-meta table (keys = player IDs, 0 = empty slot; values = meta revisions). */
  sentMetaKeys: Int32Array | null;
  sentMetaRevs: Int32Array | null;
  sentMetaCount: number;
  scanCursor: number;
  lastAoiX: number;
  lastAoiY: number;
  /** Set when a snapshot frame was dropped: next tick re-sends every watched entity (+ metas). */
  resync: boolean;
}

export class TownRoomEngine {
  world: WorldData;
  config: RoomConfig;
  grid: TownGrid;
  /** Channel (town instance) number reported to clients in `welcome`. */
  channel = 1;
  readonly store = new WorldStore();
  readonly aoi = new SpatialHash();
  readonly npcSystem = new NpcSystem(this.store, this.aoi);
  readonly indoorNpcs = new IndoorNpcSystem();
  readonly interiorActivities = new Map<string, RoomActivityState>();
  private roomSockets = new Map<string, Set<RoomSocket>>();
  private rooms: RoomSpace[] = [];
  private roomById = new Map<string, RoomSpace>();

  maxPlayers: number;
  aoiRadiusTiles: number;
  maxSnapshotEntities: number;
  farUpdateDivisor: number;
  idleTimeoutMs = 10 * 60 * 1000;
  /** Cheap cumulative counters for health endpoints & tests (per-client AOI work done vs skipped). */
  readonly stats = { ticks: 0, processedClients: 0, skippedClients: 0, lastTickMs: 0, maxTickMs: 0 };

  private readonly nowFn: () => number;
  private readonly startTime: number;
  private clients = new Map<RoomSocket, PlayerState>();
  private clientList: PlayerState[] = [];
  private spectators = new Map<RoomSocket, PlayerState>();
  /** Non-spectating players by entity ID (dense, packed array indexed by ID: faster than Map in hot loops). */
  private stateById: Array<PlayerState | undefined> = new Array<PlayerState | undefined>(INITIAL_STAGING_CAP).fill(undefined);
  private sessionIndex = new Map<string, RoomSocket>();
  private activeIds = new Set<number>();
  private activeHumanCount = 0;
  private pendingMetaCount = 0;
  private nextPlayerId = FIRST_PLAYER_ID;
  private hashesJson = "{}";
  private npcMetaJson: string | null = null;
  private metaRevSeq = 0;
  private transitPositions = new Map<string, { x: number; y: number }>();
  private outdoorSeats = new Set<number>();
  private lastTick: number;
  private lastIdleCheck: number;
  private lastOnlineAt = 0;
  private lastOnlineSent = -1;
  private roomStateLastAt = new Map<string, number>();
  private roomStatePending = new Set<string>();

  // Lazy-growing encode-once staging buffer (9 bytes per entity ID) & O(1) stamp-based AOI diff arrays
  private stagingCap = INITIAL_STAGING_CAP;
  private entityBytes = new Uint8Array(INITIAL_STAGING_CAP * SNAPSHOT_ENTRY_BYTES);
  private entityView = new DataView(this.entityBytes.buffer);
  private entityEncoded = new Uint8Array(INITIAL_STAGING_CAP);
  /** Room index each entity was in when its staging bytes were last encoded. */
  private encodedRoomIdx = new Uint8Array(INITIAL_STAGING_CAP);
  /** Current room index per entity ID (players and NPCs; outdoor NPCs stay 0). */
  private roomIdxById = new Uint8Array(INITIAL_STAGING_CAP);
  private txBuf = new Uint8Array(SNAPSHOT_HEADER_BYTES + 256 * SNAPSHOT_ENTRY_BYTES);
  private txView = new DataView(this.txBuf.buffer);
  private txOff = SNAPSHOT_HEADER_BYTES;
  private txCount = 0;
  private readonly pongBuf = new Uint8Array(PONG_BYTES);
  private readonly pongView = new DataView(this.pongBuf.buffer);
  private readonly correctBuf = new Uint8Array(CORRECT_BYTES);
  private readonly correctView = new DataView(this.correctBuf.buffer);
  private readonly onNpcPeerChat = (id: number, name: string, text: string, x: number, y: number): void => {
    this.queueAoiEvent(OUTSIDE, x, y, JSON.stringify({ t: "chat", id, name, text } satisfies ServerJsonMsg));
    this.games.slips.notice(When.Greeted, x, y, id, this.lastTickAt);
    this.games.tv.heard(id, x, y, `${name}: ${text}`);
  };
  private nearbyIds = new Int32Array(2048);
  private queryScratch = new Int32Array(2048);
  private candScratch = new Int32Array(2048);
  private unwatchScratch: number[] = [];
  // O(1) lazy-growing stamp arrays replacing per-client Set.has/Set.add in AOI diffing & crowd deferral
  private watchPrevStamp = new Uint32Array(INITIAL_STAGING_CAP);
  private watchNextStamp = new Uint32Array(INITIAL_STAGING_CAP);
  private sentStamp = new Uint32Array(INITIAL_STAGING_CAP);
  private watchEpoch = 1;
  /** Tick counter: area marks made since the previous tick ended carry the current value. */
  private tickNo = 1;
  private lastTickAt = 0;
  private cellDirtyTick = new Uint32Array(CELL_GRID_SIZE);

  constructor(
    world: WorldData,
    config: RoomConfig,
    hashes: Record<string, string> = {},
    nowFn: () => number = () => performance.now()
  ) {
    this.nowFn = nowFn;
    this.startTime = nowFn();
    this.lastTick = this.startTime;
    this.lastIdleCheck = this.startTime;
    this.world = world;
    this.config = config;
    this.grid = new TownGrid(world);
    this.setHashes(hashes);
    this.maxPlayers = config.tuning?.maxPlayers ?? DEFAULT_CHANNEL_POLICY.hardCap;
    this.aoiRadiusTiles = Math.max(AOI_MIN_RADIUS, config.tuning?.aoiRadius ?? 20);
    this.maxSnapshotEntities = Math.max(16, config.tuning?.maxSnapshotEntities ?? 96);
    this.farUpdateDivisor = Math.max(1, Math.min(8, Math.floor(config.tuning?.farUpdateDivisor ?? 2)));

    this.store.defineComponent("pose", { x: "f32", y: "f32", dir: "u8", flags: "u8", skinIdx: "u8" });
    this.store.defineComponent("identity", { name: "str", skinIdx: "u8", isNpc: "bool" });
    this.buildRooms();
    this.npcSystem.init(world, config, this.grid, this.startTime);
    this.games.tv.shy = () => this.seek.busy;
    this.initIndoorNpcs(this.startTime);
    this.updatePresence(this.startTime, true);
    this.flushDirtyStaging();
  }

  /** (Re)build the outdoor room + one RoomSpace per registered interior (grids, slots, seats, activities). */
  private buildRooms(): void {
    const outside: RoomSpace = {
      id: OUTSIDE,
      idx: OUTSIDE_IDX,
      def: null,
      grid: this.grid,
      offX: 0,
      offY: 0,
      minX: this.world.origin.x - 0.5,
      maxX: this.world.origin.x + this.world.width - 0.5,
      minY: this.world.origin.y - 0.5,
      maxY: this.world.origin.y + this.world.height - 0.5,
      seats: this.outdoorSeats,
    };
    this.rooms = [outside];
    this.roomById = new Map([[OUTSIDE, outside]]);
    if (!this.roomSockets.has(OUTSIDE)) this.roomSockets.set(OUTSIDE, new Set());
    let slot = 0;
    for (const def of INTERIORS) {
      if (this.rooms.length > 255) break; // roomIdx is stored as u8
      const fits = def.width <= ROOM_SLOT_MAX_W && def.height <= ROOM_SLOT_MAX_H && slot < ROOM_SLOT_XS.length * ROOM_SLOT_YS.length;
      const offX = fits ? ROOM_SLOT_XS[slot % ROOM_SLOT_XS.length] : 6000 + this.rooms.length * 600;
      const offY = fits ? ROOM_SLOT_YS[Math.floor(slot / ROOM_SLOT_XS.length)] : 6000;
      if (fits) slot++;
      const seats = new Set<number>();
      for (const t of interiorSeatTiles(def)) seats.add(seatKey(t.x, t.y));
      const room: RoomSpace = {
        id: def.id,
        idx: this.rooms.length,
        def,
        grid: new TownGrid(buildInteriorWorldData(def)),
        offX,
        offY,
        minX: -0.5,
        maxX: def.width - 0.5,
        minY: -0.5,
        maxY: def.height - 0.5,
        seats,
      };
      this.rooms.push(room);
      this.roomById.set(def.id, room);
      if (!this.interiorActivities.has(def.id)) this.interiorActivities.set(def.id, cloneActivityState(def.initialActivity));
      if (!this.roomSockets.has(def.id)) this.roomSockets.set(def.id, new Set());
    }
  }

  // ---------------------------------------------------------------------------
  // Indoor NPCs
  // ---------------------------------------------------------------------------

  private readonly indoorHooks: IndoorNpcHooks = {
    gridFor: (roomId) => this.gridFor(roomId),
    nearestPlayer: (roomId, x, y, radius) => {
      const room = this.roomById.get(roomId);
      if (!room) return null;
      const scratch = this.ensureQueryScratch();
      const n = this.aoi.queryInt32(x + room.offX, y + room.offY, radius, scratch);
      let best: PlayerState | null = null;
      let bestD = radius * radius;
      for (let i = 0; i < n; i++) {
        const st = this.stateAt(scratch[i]);
        if (!st || st.roomIdx !== room.idx) continue;
        const d = (st.x - x) * (st.x - x) + (st.y - y) * (st.y - y);
        if (d <= bestD) {
          bestD = d;
          best = st;
        }
      }
      return best ? { x: best.x, y: best.y } : null;
    },
    playerPos: (roomId, playerId) => {
      const st = this.stateAt(playerId);
      return st && st.roomId === roomId ? { x: st.x, y: st.y } : null;
    },
    sync: (npc, flags) => {
      const room = this.roomById.get(npc.roomId);
      if (!room) return;
      this.aoi.update(npc.id, npc.x + room.offX, npc.y + room.offY);
      this.store.setPose(npc.id, npc.x, npc.y, npc.dir, flags, npc.skinIdx);
    },
    say: (npc, text) => {
      this.queueAoiEvent(npc.roomId, npc.x, npc.y, JSON.stringify({ t: "chat", id: npc.id, name: npc.name, text } satisfies ServerJsonMsg));
    },
  };

  /** Spawn every interior's NPCs (after removing any previous indoor NPC entities). */
  private initIndoorNpcs(now: number): void {
    for (const npc of this.indoorNpcs.list) {
      this.gridFor(npc.roomId).release(npc.cellX, npc.cellY, npc.id);
      this.aoi.remove(npc.id);
      this.markEncodedArea(npc.id);
      if (npc.id < this.stagingCap) this.entityEncoded[npc.id] = 0;
      this.store.removeEntity(npc.id);
    }
    const skins = this.config.playableSkins;
    const rooms: Array<{ roomId: string; npcs: NonNullable<InteriorDef["npcs"]> }> = [];
    for (const room of this.rooms) {
      if (room.def?.npcs && room.def.npcs.length > 0) rooms.push({ roomId: room.id, npcs: room.def.npcs });
    }
    // Register room membership before the first sync so staging marks land in the right room
    let nextId = FIRST_INDOOR_NPC_ID;
    for (const r of rooms) {
      const idx = this.roomIdxFor(r.roomId);
      for (let i = 0; i < r.npcs.length; i++) {
        this.ensureStagingCap(nextId);
        this.roomIdxById[nextId++] = idx;
      }
    }
    this.indoorNpcs.init(
      rooms,
      this.indoorHooks,
      (sprite) => Math.max(0, skins.findIndex((sk) => sk.sprite === sprite)),
      now
    );
    for (const npc of this.indoorNpcs.list) {
      this.store.set(npc.id, "identity", { name: npc.name, skinIdx: npc.skinIdx, isNpc: true });
    }
    this.npcMetaJson = null;
  }

  private presenceAt = -Infinity;

  /**
   * Put everybody with an indoor post on one side of the door or the other (`presence.ts`). Both sides change in the
   * same call, and only while no player can see either, so nobody pops out of the air and nobody is ever doubled.
   */
  private updatePresence(now: number, force = false): void {
    if (!force && now - this.presenceAt < 1000) return;
    this.presenceAt = now;
    const minute = campusMinute((now - this.startTime) / 1000);
    for (const [charId, posts] of this.indoorPosts()) {
      const duty = posts.map((n) => onDutyIndoors(n.roomId, charId, minute));
      const busy = duty.includes(true);
      const outs = this.npcSystem.byChar(charId);
      // Late is late: nobody is at their post while they are still on their way to it
      if (outs.some((n) => this.commuters.has(n.id))) continue;
      if (now < (this.truants.get(charId) ?? -Infinity)) continue;
      if (posts.every((n, i) => n.absent === !duty[i]) && outs.every((n) => n.absent === busy)) continue;
      const door = posts.find((n) => !n.absent && this.roomById.get(n.roomId)?.def)?.roomId ?? posts[0]!.roomId;
      const at = this.roomById.get(door)?.def?.returnDoor;
      if (!force) {
        const seen =
          posts.some((n, i) => n.absent !== !duty[i] && (this.roomSockets.get(n.roomId)?.size ?? 0) > 0) ||
          outs.some((n) => {
            if (n.absent === busy) return false;
            const x = n.absent && !n.stationary && at ? at.x : n.absent ? n.homeX : n.x;
            const y = n.absent && !n.stationary && at ? at.y : n.absent ? n.homeY : n.y;
            return this.clientList.some((c) => c.roomId === OUTSIDE && this.inAoi(c, x, y, AOI_HYSTERESIS));
          });
        if (seen) continue;
      }
      for (const n of outs) {
        if (busy && !n.absent) this.forgetNpc(n.id);
        this.npcSystem.setAbsent(n, busy, this.grid, now, at);
      }
      posts.forEach((n, i) => {
        if (!duty[i] && !n.absent) this.forgetNpc(n.id);
        this.indoorNpcs.setAbsent(n, !duty[i], this.indoorHooks, now);
        if (duty[i]) this.store.set(n.id, "identity", { name: n.name, skinIdx: n.skinIdx, isNpc: true });
      });
    }
  }

  /** Residents who have been had out of the house, and until when nobody asks them to go back in. */
  private readonly truants = new Map<string, number>();

  /** Out of doors now, whatever the timetable says, unless a player is in there with them. */
  private haveOut(charId: string): ServerNpc | null {
    const outs = this.npcSystem.byChar(charId), out = outs[0];
    if (!out) return null;
    if (out.absent) {
      const posts = this.indoorPosts().get(charId) ?? [], now = this.lastTickAt;
      if (posts.some((n) => !n.absent && (this.roomSockets.get(n.roomId)?.size ?? 0) > 0)) return null;
      const door = posts.find((n) => !n.absent && this.roomById.get(n.roomId)?.def)?.roomId ?? posts[0]?.roomId;
      for (const n of posts) {
        if (!n.absent) this.forgetNpc(n.id);
        this.indoorNpcs.setAbsent(n, true, this.indoorHooks, now);
      }
      this.npcSystem.setAbsent(out, false, this.grid, now, door ? this.roomById.get(door)?.def?.returnDoor : undefined);
      this.truants.set(charId, now + TRUANT_MS);
    }
    return this.victimAt(out.id, OUTSIDE) ? out : null;
  }

  private indoorPosts(): Map<string, IndoorNpc[]> {
    const out = new Map<string, IndoorNpc[]>();
    for (const n of this.indoorNpcs.list) {
      const id = (n.def.dialogue ?? "").replace(/\.json$/, "");
      if (!id) continue;
      const list = out.get(id);
      if (list) list.push(n);
      else out.set(id, [n]);
    }
    return out;
  }

  /** Take an NPC out of view and out of the snapshot tables. */
  private forgetNpc(id: number): void {
    this.aoi.remove(id);
    this.markEncodedArea(id);
    if (id < this.stagingCap) this.entityEncoded[id] = 0;
    this.store.removeEntity(id);
  }

  private isIndoorNpcId(id: number): boolean {
    return id >= FIRST_INDOOR_NPC_ID && id < FIRST_PLAYER_ID;
  }

  private releaseTalk(state: PlayerState, now: number): void {
    if (!state.talkingToNpcId) return;
    if (this.isIndoorNpcId(state.talkingToNpcId)) {
      this.indoorNpcs.releasePlayerTalk(state.talkingToNpcId, state.id, now, this.indoorHooks);
    } else {
      this.npcSystem.releasePlayerTalk(state.talkingToNpcId, state.id, now, this.grid);
    }
    state.talkingToNpcId = 0;
  }

  private stateAt(id: number): PlayerState | undefined {
    return id < this.stateById.length ? this.stateById[id] : undefined;
  }

  private roomOf(roomId: string): RoomSpace {
    return this.roomById.get(roomId) ?? this.rooms[OUTSIDE_IDX];
  }

  private gridFor(roomId: string): TownGrid {
    return this.roomOf(roomId).grid;
  }

  /** Grid of an interior room, if it exists (tests & tools). */
  interiorGrid(roomId: string): TownGrid | undefined {
    return roomId === OUTSIDE ? undefined : this.roomById.get(roomId)?.grid;
  }

  /** Place/move a non-spectator entity in the shared spatial hash (room-local coords + room offset). */
  private hashUpdate(id: number, roomIdx: number, x: number, y: number): void {
    const room = this.rooms[roomIdx] ?? this.rooms[OUTSIDE_IDX];
    this.aoi.update(id, x + room.offX, y + room.offY);
  }

  private roomSetFor(roomId: string): Set<RoomSocket> {
    let s = this.roomSockets.get(roomId);
    if (!s) {
      s = new Set();
      this.roomSockets.set(roomId, s);
    }
    return s;
  }

  private roomIdxFor(roomId: string): number {
    return this.roomById.get(roomId)?.idx ?? OUTSIDE_IDX;
  }

  // ---------------------------------------------------------------------------
  // Dirty-area tracking
  // ---------------------------------------------------------------------------

  private markCell(x: number, y: number): void {
    const gx = (Math.floor(x) >> CELL_SHIFT) + CELL_GRID_HALF;
    const gy = (Math.floor(y) >> CELL_SHIFT) + CELL_GRID_HALF;
    if (((gx | gy) & ~CELL_GRID_MASK) === 0) this.cellDirtyTick[(gx << CELL_GRID_SHIFT) | gy] = this.tickNo;
  }

  private markArea(roomIdx: number, x: number, y: number): void {
    const room = this.rooms[roomIdx] ?? this.rooms[OUTSIDE_IDX];
    this.markCell(x + room.offX, y + room.offY);
  }

  /** Mark the area an entity occupied when its staging bytes were last encoded (no-op if never encoded). */
  private markEncodedArea(id: number): void {
    if (id >= this.stagingCap || !this.entityEncoded[id]) return;
    const roomIdx = this.encodedRoomIdx[id];
    const s = id * SNAPSHOT_ENTRY_BYTES;
    const b = this.entityBytes;
    const ex = (((b[s + 2] | (b[s + 3] << 8)) << 16) >> 16) / COORD_SCALE;
    const ey = (((b[s + 4] | (b[s + 5] << 8)) << 16) >> 16) / COORD_SCALE;
    this.markArea(roomIdx, ex, ey);
  }

  /** True when any cell overlapping the AOI rectangle changed during the current tick. */
  private areaDirty(cx: number, cy: number, rx: number, ry: number): boolean {
    const minGx = (Math.floor(cx - rx) >> CELL_SHIFT) + CELL_GRID_HALF;
    const maxGx = (Math.floor(cx + rx) >> CELL_SHIFT) + CELL_GRID_HALF;
    const minGy = (Math.floor(cy - ry) >> CELL_SHIFT) + CELL_GRID_HALF;
    const maxGy = (Math.floor(cy + ry) >> CELL_SHIFT) + CELL_GRID_HALF;
    if (((minGx | maxGx | minGy | maxGy) & ~CELL_GRID_MASK) !== 0) return true;
    const t = this.tickNo;
    const cells = this.cellDirtyTick;
    for (let gx = minGx; gx <= maxGx; gx++) {
      const base = gx << CELL_GRID_SHIFT;
      for (let gy = minGy; gy <= maxGy; gy++) {
        if (cells[base | gy] === t) return true;
      }
    }
    return false;
  }

  // ---------------------------------------------------------------------------
  // AOI windows & per-client events
  // ---------------------------------------------------------------------------

  /** Derive AOI half-extents from the client's reported viewport (tiles), clamped to the configured radius. */
  private applyView(c: PlayerState): void {
    const max = this.aoiRadiusTiles;
    if (c.viewW > 0 && c.viewH > 0) {
      const halfW = c.viewW / 2;
      const halfH = c.viewH / 2;
      c.aoiRx = Math.max(AOI_MIN_RADIUS, Math.min(max, Math.ceil(halfW + AOI_VIEW_MARGIN)));
      c.aoiRy = Math.max(AOI_MIN_RADIUS, Math.min(max, Math.ceil(halfH + AOI_VIEW_MARGIN)));
      c.nearRx = Math.min(c.aoiRx, Math.ceil(halfW + 1));
      c.nearRy = Math.min(c.aoiRy, Math.ceil(halfH + 1));
    } else {
      c.aoiRx = c.aoiRy = max;
      c.nearRx = c.nearRy = Math.max(1, max - AOI_VIEW_MARGIN);
    }
    c.lastAoiX = NaN;
  }

  private setView(c: PlayerState, vw: unknown, vh: unknown): void {
    if (typeof vw !== "number" || typeof vh !== "number" || !Number.isFinite(vw) || !Number.isFinite(vh)) return;
    c.viewW = Math.max(1, Math.min(256, vw));
    c.viewH = Math.max(1, Math.min(256, vh));
    this.applyView(c);
  }

  /** Queue `other`'s meta for `c` unless this exact revision was already delivered (O(1) probe). */
  private pushMetaOnce(c: PlayerState, other: PlayerState): void {
    let keys = c.sentMetaKeys;
    let revs = c.sentMetaRevs;
    if (!keys || !revs) {
      keys = c.sentMetaKeys = new Int32Array(SENT_META_SLOTS);
      revs = c.sentMetaRevs = new Int32Array(SENT_META_SLOTS);
    }
    const id = other.id;
    const rev = other.metaRev;
    let h = (Math.imul(id, 0x9e3779b1) >>> 21) & SENT_META_MASK;
    for (;;) {
      const k = keys[h];
      if (k === id) {
        if (revs[h] === rev) return;
        revs[h] = rev;
        break;
      }
      if (k === 0) {
        if (c.sentMetaCount >= SENT_META_MAX) {
          keys.fill(0);
          c.sentMetaCount = 0;
          h = (Math.imul(id, 0x9e3779b1) >>> 21) & SENT_META_MASK;
        }
        keys[h] = id;
        revs[h] = rev;
        c.sentMetaCount++;
        break;
      }
      h = (h + 1) & SENT_META_MASK;
    }
    c.events.push(this.metaJsonOf(other));
  }

  private metaJsonOf(c: PlayerState): string {
    if (c.metaJson === null) {
      c.metaJson = JSON.stringify({ t: "meta", id: c.id, name: c.name, skinIdx: c.skinIdx, ...(c.kit ? { kit: c.kit } : {}) } satisfies ServerJsonMsg);
    }
    return c.metaJson;
  }

  /**
   * Center of a client's AOI window along one axis. The client camera stops at the world edges, so near an
   * edge the visible area is shifted away from the player; the window follows the clamped camera. When the
   * window is narrower than the view (radius capped at `aoiRadius`), it stays as close to the player as it
   * can while remaining inside view + margin. The center is therefore always within `r - AOI_VIEW_MARGIN`
   * of the player, so the player is inside its own window and every watcher of a point lies within
   * `maxWatcherReach()` of it.
   */
  private aoiAxisCenter(pos: number, half: number, r: number, min: number, max: number): number {
    const lo = min + half;
    const hi = max - half;
    const cam = lo > hi ? (min + max) / 2 : pos < lo ? lo : pos > hi ? hi : pos;
    const slack = half + AOI_VIEW_MARGIN - r;
    if (slack <= 0) return cam;
    return pos < cam - slack ? cam - slack : pos > cam + slack ? cam + slack : pos;
  }

  private aoiCenterX(c: PlayerState): number {
    if (c.viewW <= 0) return c.x;
    const room = this.rooms[c.roomIdx] ?? this.rooms[OUTSIDE_IDX];
    return this.aoiAxisCenter(c.x, c.viewW / 2, c.aoiRx, room.minX, room.maxX);
  }

  private aoiCenterY(c: PlayerState): number {
    if (c.viewH <= 0) return c.y;
    const room = this.rooms[c.roomIdx] ?? this.rooms[OUTSIDE_IDX];
    return this.aoiAxisCenter(c.y, c.viewH / 2, c.aoiRy, room.minY, room.maxY);
  }

  /** True when (x, y) lies inside `c`'s AOI window widened by `extra` tiles. */
  private inAoi(c: PlayerState, x: number, y: number, extra: number): boolean {
    return (
      Math.abs(x - this.aoiCenterX(c)) <= c.aoiRx + extra && Math.abs(y - this.aoiCenterY(c)) <= c.aoiRy + extra
    );
  }

  /** AOI query into `out` for the client's room (shared spatial hash, room offset applied). */
  private queryRoomNearby(c: PlayerState, out: Int32Array): number {
    const room = this.rooms[c.roomIdx] ?? this.rooms[OUTSIDE_IDX];
    const n = this.aoi.queryRectInt32(this.aoiCenterX(c) + room.offX, this.aoiCenterY(c) + room.offY, c.aoiRx, c.aoiRy, out);
    // Room slots are far apart, but a large configured AOI could still reach a neighbouring slot: keep own room only
    const roomOf = this.roomIdxById;
    const idx = room.idx;
    let m = 0;
    for (let i = 0; i < n; i++) {
      const id = out[i];
      if (id < roomOf.length && roomOf[id] === idx) out[m++] = id;
    }
    return m;
  }

  /**
   * Queue a pre-serialized event for every client that can see `(cx, cy)` in `roomId`
   * (its own AOI window plus hysteresis). Delivered with that client's next tick frame.
   */
  private queueAoiEvent(roomId: string, cx: number, cy: number, json: string, except?: RoomSocket): void {
    const room = this.roomById.get(roomId);
    if (!room) return;
    const scratch = this.ensureQueryScratch();
    const n = this.aoi.queryInt32(cx + room.offX, cy + room.offY, this.maxWatcherReach(), scratch);
    for (let i = 0; i < n; i++) {
      const st = this.stateAt(scratch[i]);
      if (!st || st.sock === except || st.roomIdx !== room.idx) continue;
      if (this.inAoi(st, cx, cy, AOI_HYSTERESIS) && st.events[st.events.length - 1] !== json) st.events.push(json);
    }
    if (roomId === OUTSIDE && this.spectators.size > 0) {
      for (const [sock, spec] of this.spectators) {
        if (sock === except || spec.roomId !== roomId) continue;
        if (this.inAoi(spec, cx, cy, AOI_HYSTERESIS) && spec.events[spec.events.length - 1] !== json) spec.events.push(json);
      }
    }
  }

  /**
   * Max distance between a client's position and a point its AOI window (+hysteresis) can cover:
   * window half-extent + hysteresis + camera-clamp shift (< one more half-extent, see aoiAxisCenter).
   */
  private maxWatcherReach(): number {
    return this.aoiRadiusTiles * 2 + AOI_HYSTERESIS;
  }

  private broadcastToRoom(roomId: string, msg: ServerJsonMsg, except?: RoomSocket): void {
    const members = this.roomSockets.get(roomId);
    if (!members || members.size === 0) return;
    const str = JSON.stringify(msg);
    for (const sock of members) {
      if (sock !== except) sock.sendText(str);
    }
  }

  private sendRoomState(roomId: string, now: number): void {
    const activity = this.interiorActivities.get(roomId);
    if (!activity) return;
    this.roomStateLastAt.set(roomId, now);
    this.roomStatePending.delete(roomId);
    this.broadcastToRoom(roomId, { t: "room_state", roomId, activity });
  }

  /** Coalesce bursts of room activity updates to at most one `room_state` per room per 250 ms. */
  private scheduleRoomState(roomId: string, now: number): void {
    const last = this.roomStateLastAt.get(roomId) ?? -Infinity;
    if (now - last >= ROOM_STATE_MIN_INTERVAL_MS) this.sendRoomState(roomId, now);
    else this.roomStatePending.add(roomId);
  }

  private movePlayerToRoom(
    sock: RoomSocket,
    state: PlayerState,
    nextRoomId: string,
    destX: number,
    destY: number,
    dir: Dir,
    now: number,
    isInitialHello = false
  ): void {
    const oldRoomId = state.roomId;
    const oldRoom = this.roomOf(oldRoomId);
    this.releaseTalk(state, now);
    if (!state.spectating) {
      oldRoom.grid.release(state.cellX, state.cellY, state.id);
      this.aoi.remove(state.id);
    }

    // Reliable targeted unwatch: only peers that could be watching (AOI-scoped outdoors, members indoors)
    const oldMembers = this.roomSockets.get(oldRoomId);
    if (oldMembers) {
      oldMembers.delete(sock);
      if (!state.spectating && (oldRoomId !== nextRoomId || !isInitialHello) && oldMembers.size > 0) {
        const unwatchJson = JSON.stringify({ t: "unwatch", ids: [state.id] } satisfies ServerJsonMsg);
        const scratch = this.ensureQueryScratch();
        const n = this.aoi.queryInt32(state.x + oldRoom.offX, state.y + oldRoom.offY, this.maxWatcherReach(), scratch);
        for (let i = 0; i < n; i++) {
          const other = this.stateAt(scratch[i]);
          if (other && other !== state && other.roomIdx === oldRoom.idx) this.dropWatched(other, state.id, unwatchJson);
        }
        if (oldRoomId === OUTSIDE) {
          for (const spec of this.spectators.values()) {
            if (this.inAoi(spec, state.x, state.y, AOI_HYSTERESIS)) this.dropWatched(spec, state.id, unwatchJson);
          }
        }
      }
    }

    const nextGrid = this.gridFor(nextRoomId);
    const safe = this.arrivalTile(nextRoomId, nextGrid, Math.round(destX), Math.round(destY), state.id);
    state.roomResyncDue = false; // the room message + initial snapshot below supersede a pending resync

    state.roomId = nextRoomId;
    state.roomIdx = this.roomIdxFor(nextRoomId);
    this.roomSetFor(nextRoomId).add(sock);
    state.x = state.cellX = safe.x;
    state.y = state.cellY = safe.y;
    state.dir = dir;
    state.flags = 0;
    state.lastPosAt = now;
    state.moveBudget = 3.0;
    state.watchedLen = 0;
    state.deferred.length = 0;
    state.deferredNext.length = 0;
    state.farPending.length = 0;
    // Drop events queued for the previous room (chat, meta) so they never leak into the new one
    state.events.length = 0;
    state.events.push(`{"t":"online","n":${this.activeHumanCount}}`);
    state.scanCursor = 0;
    state.lastAoiX = NaN;
    state.lastAoiY = NaN;

    if (!state.spectating) {
      this.ensureStagingCap(state.id);
      this.roomIdxById[state.id] = state.roomIdx;
      nextGrid.claim(safe.x, safe.y, state.id);
      this.hashUpdate(state.id, state.roomIdx, state.x, state.y);
      this.store.setPose(state.id, state.x, state.y, state.dir, 0, state.skinIdx);
      this.encodeEntitySlot(state.id);
    }

    if (inNether(oldRoomId) && !inNether(nextRoomId)) this.nether.left(state.id);
    if (inHouse(oldRoomId)) this.household.left(state.id, oldRoomId, nextRoomId);
    if (inMayohiga(oldRoomId)) this.mats.left(state.id);
    this.hallOf(oldRoomId)?.left(state.id, now);
    const clockSec = (now - this.startTime) / 1000;
    if (inMansion(oldRoomId)) this.mansion.left(state.id, oldRoomId, nextRoomId);
    if (inMansion(nextRoomId) && !state.spectating) this.mansion.came(state, clockSec);
    const news = inMansion(nextRoomId) ? this.mansion.greet(nextRoomId) : inNether(nextRoomId) ? this.nether.greet(nextRoomId) : inHouse(nextRoomId) ? this.household.greet(nextRoomId, now) : inMayohiga(nextRoomId) ? this.mats.greet() : this.hallOf(nextRoomId)?.greet(now) ?? [];
    for (const ev of news) state.events.push(JSON.stringify({ t: "play", ...ev } satisfies ServerJsonMsg));

    const activity = nextRoomId !== OUTSIDE ? this.interiorActivities.get(nextRoomId) : undefined;
    const roomStr = JSON.stringify({
      t: "room",
      roomId: nextRoomId,
      x: state.x,
      y: state.y,
      activity,
    } satisfies ServerJsonMsg);
    const sendRoomBurst = () => {
      sock.sendText(roomStr);
      this.sendInitialSnapshot(state);
    };
    if (sock.cork) sock.cork(sendRoomBurst);
    else sendRoomBurst();
  }

  /**
   * Rejected transition: re-send the authoritative room (`resync: true`) and rebuild the client's view from
   * scratch — the (optimistic) client cleared its entities, so nothing it watched may be assumed delivered.
   */
  private resyncRoom(state: PlayerState, now: number): void {
    if (now - state.lastRoomResyncAt < ROOM_RESYNC_MIN_MS) {
      // Coalesce: one resync when the window ends (tick), however many rejections arrive meanwhile
      state.roomResyncDue = true;
      return;
    }
    state.roomResyncDue = false;
    state.lastRoomResyncAt = now;
    const activity = state.roomId !== OUTSIDE ? this.interiorActivities.get(state.roomId) : undefined;
    state.sock.sendText(
      JSON.stringify({ t: "room", roomId: state.roomId, x: state.x, y: state.y, activity, resync: true } satisfies ServerJsonMsg)
    );
    state.watchedLen = 0;
    state.deferred.length = 0;
    state.deferredNext.length = 0;
    state.farPending.length = 0;
    state.scanCursor = 0;
    if (state.sentMetaKeys) state.sentMetaKeys.fill(0);
    state.sentMetaCount = 0;
    this.sendInitialSnapshot(state);
  }

  /**
   * Where a player lands in a room: the requested tile if free, else the nearest free tile reachable from it
   * that is not a portal or exit trigger (landing on one would bounce the player straight back out).
   */
  private arrivalTile(roomId: string, grid: TownGrid, rx: number, ry: number, selfId: number): { x: number; y: number } {
    if (grid.isWalkable(rx, ry) && !grid.isBlocked(rx, ry, selfId)) return { x: rx, y: ry };
    const def = roomId === OUTSIDE ? undefined : getInteriorById(roomId);
    if (def && grid.isWalkable(rx, ry)) {
      // BFS over walkable tiles (occupied ones included) so the fallback is on the same side of any wall
      const seen = new Set<number>([seatKey(rx, ry)]);
      const queue: Array<[number, number]> = [[rx, ry]];
      for (let qi = 0; qi < queue.length && qi < 160; qi++) {
        const [x, y] = queue[qi];
        if (qi > 0 && !grid.isBlocked(x, y, selfId) && !interiorPortalAt(def, x, y) && !isInteriorExitTile(def, x, y)) {
          return { x, y };
        }
        for (const [nx, ny] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]] as const) {
          const k = seatKey(nx, ny);
          if (seen.has(k) || !grid.isWalkable(nx, ny)) continue;
          seen.add(k);
          queue.push([nx, ny]);
        }
      }
    }
    return grid.randomWalkableNear(rx, ry, 4, selfId);
  }

  /** Remove `id` from `other`'s watched set and send a reliable text unwatch if it was watched. */
  private dropWatched(other: PlayerState, id: number, unwatchJson: string): void {
    const w = other.watched;
    const wLen = other.watchedLen;
    for (let i = 0; i < wLen; i++) {
      if (w[i] === id) {
        w[i] = w[wLen - 1];
        other.watchedLen = wLen - 1;
        other.sock.sendText(unwatchJson);
        return;
      }
    }
  }

  serverTimeMs(): number {
    return this.nowFn() - this.startTime;
  }

  /** All connected sockets (players + spectators). */
  get playerCount(): number {
    return this.clients.size;
  }

  /** Active (non-spectating) players. */
  get activeHumans(): number {
    return this.activeHumanCount;
  }

  get npcCount(): number {
    return this.npcSystem.count;
  }

  setHashes(hashes: Record<string, string>): void {
    this.hashesJson = JSON.stringify(hashes);
  }

  /** Keep Yakumo Gap Express station & bench/café seat tiles synced with live entities.json. */
  syncTransitFromEntities(
    entities: Array<{ x?: number; y?: number; transitStation?: string; interactPreset?: string; sprite?: string }>
  ): void {
    this.transitPositions.clear();
    this.outdoorSeats.clear();
    for (const e of entities) {
      if (typeof e.x !== "number" || typeof e.y !== "number") continue;
      const rx = Math.round(e.x);
      const ry = Math.round(e.y);
      if (typeof e.transitStation === "string") {
        this.transitPositions.set(e.transitStation, { x: rx, y: ry });
      }
      if (
        e.interactPreset === "bench" ||
        e.interactPreset === "wooden_bench" ||
        e.sprite?.includes("wooden_bench") ||
        e.sprite?.includes("common_bench") ||
        e.sprite?.includes("killian_stone_bench") ||
        e.sprite?.includes("cafe_table") ||
        e.sprite?.includes("hakurei_onsen") ||
        e.sprite?.includes("sunflower_arbor")
      ) {
        this.outdoorSeats.add(seatKey(rx, ry));
      }
    }
  }

  private isSeatTile(roomIdx: number, cx: number, cy: number): boolean {
    return (this.rooms[roomIdx] ?? this.rooms[OUTSIDE_IDX]).seats.has(seatKey(cx, cy));
  }

  /** Count players already sitting on seat tile (cx, cy) of a room, excluding `selfId` (spatial-hash scoped). */
  private seatOccupancy(roomIdx: number, cx: number, cy: number, selfId: number): number {
    const room = this.rooms[roomIdx] ?? this.rooms[OUTSIDE_IDX];
    const scratch = this.ensureQueryScratch();
    const n = this.aoi.queryInt32(cx + room.offX, cy + room.offY, 1, scratch);
    let sitters = 0;
    for (let i = 0; i < n; i++) {
      const id = scratch[i];
      if (id === selfId || id < FIRST_PLAYER_ID) continue;
      const other = this.stateAt(id);
      if (
        other &&
        other.roomIdx === room.idx &&
        (other.flags & FLAG_SITTING) !== 0 &&
        other.cellX === cx &&
        other.cellY === cy
      ) {
        sitters++;
      }
    }
    return sitters;
  }

  reloadWalkable(world: WorldData): void {
    this.world = world;
    this.grid = new TownGrid(world);
    const outside = this.rooms[OUTSIDE_IDX];
    outside.grid = this.grid;
    outside.minX = world.origin.x - 0.5;
    outside.maxX = world.origin.x + world.width - 0.5;
    outside.minY = world.origin.y - 0.5;
    outside.maxY = world.origin.y + world.height - 0.5;
    for (let i = 0; i < this.clientList.length; i++) this.clientList[i].lastAoiX = NaN;
    const now = this.nowFn();
    this.npcSystem.reclaimAll(this.grid, world, now);
    for (const [sock, c] of this.clients) {
      if (c.spectating || c.roomId !== OUTSIDE) continue;
      if ((c.flags & FLAG_SITTING) !== 0 && this.isSeatTile(OUTSIDE_IDX, c.cellX, c.cellY)) continue;
      if (!this.grid.claim(c.cellX, c.cellY, c.id)) {
        const dest = this.grid.randomWalkableNear(world.spawn.x, world.spawn.y, 4, c.id);
        this.grid.claim(dest.x, dest.y, c.id);
        c.x = c.cellX = dest.x;
        c.y = c.cellY = dest.y;
        c.flags &= ~FLAG_SITTING;
        c.lastPosAt = now;
        c.moveBudget = 3.0;
        this.hashUpdate(c.id, OUTSIDE_IDX, c.x, c.y);
        this.store.setPose(c.id, c.x, c.y, c.dir, c.flags, c.skinIdx);
        writeCorrectInto(this.correctView, c.x, c.y, c.dir);
        sock.sendBinary(this.correctBuf);
      }
    }
  }

  /**
   * Apply a new interior registry (content hot-reload): rebuild room spaces and indoor NPCs, keep players
   * in rooms that still exist (re-validated position), and send players of removed rooms back outside.
   */
  reloadInteriors(): void {
    const now = this.nowFn();
    const inside = this.clientList.filter((c) => !c.spectating && c.roomId !== OUTSIDE);
    for (const c of inside) {
      this.gridFor(c.roomId).release(c.cellX, c.cellY, c.id);
      this.aoi.remove(c.id);
    }
    for (const npc of this.indoorNpcs.list) this.gridFor(npc.roomId).release(npc.cellX, npc.cellY, npc.id);
    this.buildRooms();
    this.initIndoorNpcs(now);
    this.updatePresence(now, true);
    for (const c of inside) {
      if (this.roomById.has(c.roomId)) {
        this.movePlayerToRoom(c.sock, c, c.roomId, c.x, c.y, c.dir, now);
      } else {
        this.movePlayerToRoom(c.sock, c, OUTSIDE, c.returnX, c.returnY, Dir.Down, now);
      }
    }
    for (let i = 0; i < this.clientList.length; i++) this.clientList[i].lastAoiX = NaN;
  }

  reloadConfig(config: RoomConfig): void {
    this.config = config;
    this.maxPlayers = config.tuning?.maxPlayers ?? DEFAULT_CHANNEL_POLICY.hardCap;
    this.aoiRadiusTiles = Math.max(AOI_MIN_RADIUS, config.tuning?.aoiRadius ?? 20);
    this.maxSnapshotEntities = Math.max(16, config.tuning?.maxSnapshotEntities ?? 96);
    this.farUpdateDivisor = Math.max(1, Math.min(8, Math.floor(config.tuning?.farUpdateDivisor ?? 2)));
    this.npcSystem.npcSpeed = config.tuning?.npcSpeed ?? 2.2;
    this.npcSystem.pois = config.pois ? [...config.pois] : [];
    for (let i = 0; i < this.clientList.length; i++) this.applyView(this.clientList[i]);
  }

  reset(): void {
    this.npcSystem.clear();
    for (const room of this.rooms) room.grid.clearOccupants();
    for (const def of INTERIORS) {
      this.interiorActivities.set(def.id, cloneActivityState(def.initialActivity));
    }
    this.roomStatePending.clear();
    this.roomStateLastAt.clear();
    this.initIndoorNpcs(this.nowFn());
    this.entityEncoded.fill(0);
    this.npcMetaJson = null;
    this.commuters.reset();
    this.npcSystem.init(this.world, this.config, this.grid, this.nowFn(), campusMinute((this.nowFn() - this.startTime) / 1000));
    for (const npc of this.indoorNpcs.list) this.gridFor(npc.roomId).claim(npc.cellX, npc.cellY, npc.id);
    this.updatePresence(this.nowFn(), true);
    for (let i = 0; i < this.clientList.length; i++) {
      const c = this.clientList[i];
      c.talkingToNpcId = 0;
      // Seated players sit on a seat tile and never hold a grid cell
      if (!c.spectating && ((c.flags & FLAG_SITTING) === 0 || !this.isSeatTile(c.roomIdx, c.cellX, c.cellY))) {
        this.gridFor(c.roomId).claim(c.cellX, c.cellY, c.id);
      }
      c.watchedLen = 0;
      c.deferred.length = 0;
      c.deferredNext.length = 0;
      c.farPending.length = 0;
      c.scanCursor = 0;
      c.lastAoiX = NaN;
      c.lastAoiY = NaN;
      if (!c.spectating) this.encodeEntitySlot(c.id);
    }
    this.flushDirtyStaging();
    this.broadcastJson({ t: "reset" });
  }

  private allocPlayerId(): number {
    const span = MAX_PLAYER_ID - FIRST_PLAYER_ID + 1;
    for (let i = 0; i < span; i++) {
      const id = this.nextPlayerId++;
      if (this.nextPlayerId > MAX_PLAYER_ID) this.nextPlayerId = FIRST_PLAYER_ID;
      if (!this.activeIds.has(id)) {
        this.activeIds.add(id);
        return id;
      }
    }
    return FIRST_PLAYER_ID;
  }

  private ensureTxBytes(needed: number): void {
    if (needed <= this.txBuf.byteLength) return;
    let cap = this.txBuf.byteLength;
    while (cap < needed) cap *= 2;
    const next = new Uint8Array(cap);
    next.set(this.txBuf);
    this.txBuf = next;
    this.txView = new DataView(this.txBuf.buffer);
  }

  private ensureTxCapacity(count: number): void {
    this.ensureTxBytes(SNAPSHOT_HEADER_BYTES + count * SNAPSHOT_ENTRY_BYTES);
  }

  private ensureStagingCap(id: number): void {
    if (id < this.stagingCap) return;
    let nextCap = this.stagingCap;
    while (nextCap <= id && nextCap < MAX_ENTITIES_ID) nextCap = Math.min(MAX_ENTITIES_ID, nextCap * 2);
    const nextBytes = new Uint8Array(nextCap * SNAPSHOT_ENTRY_BYTES);
    nextBytes.set(this.entityBytes);
    this.entityBytes = nextBytes;
    this.entityView = new DataView(this.entityBytes.buffer);
    const growU8 = (src: Uint8Array) => { const d = new Uint8Array(nextCap); d.set(src); return d; };
    const growU32 = (src: Uint32Array) => { const d = new Uint32Array(nextCap); d.set(src); return d; };
    this.entityEncoded = growU8(this.entityEncoded);
    this.encodedRoomIdx = growU8(this.encodedRoomIdx);
    this.roomIdxById = growU8(this.roomIdxById);
    const prevLen = this.stateById.length;
    this.stateById.length = nextCap;
    this.stateById.fill(undefined, prevLen);
    this.watchPrevStamp = growU32(this.watchPrevStamp);
    this.watchNextStamp = growU32(this.watchNextStamp);
    this.sentStamp = growU32(this.sentStamp);
    this.stagingCap = nextCap;
  }

  /** Re-encode an entity's staging bytes, marking both its previous and current areas dirty. */
  private encodeEntitySlot(id: number): boolean {
    if (id < 0 || id >= MAX_ENTITIES_ID) return false;
    this.ensureStagingCap(id);
    this.markEncodedArea(id);
    if (id >= this.store.poseActive.length || this.store.poseActive[id] === 0) {
      this.entityEncoded[id] = 0;
      return false;
    }
    const roomIdx = this.roomIdxById[id];
    const x = this.store.poseX[id];
    const y = this.store.poseY[id];
    writeSnapshotEntry(this.entityView, id * SNAPSHOT_ENTRY_BYTES, id, x, y, this.store.poseDir[id], this.store.poseFlags[id], this.store.poseSkin[id]);
    this.entityEncoded[id] = 1;
    this.encodedRoomIdx[id] = roomIdx;
    this.markArea(roomIdx, x, y);
    return true;
  }

  private flushDirtyStaging(): number {
    const { ids, count, epoch } = this.store.consumeDirtyPoseIds();
    for (let i = 0; i < count; i++) {
      this.encodeEntitySlot(ids[i]);
    }
    return epoch;
  }

  private ensureNearbyCap(): Int32Array {
    const want = this.clients.size + this.npcSystem.count + this.indoorNpcs.list.length + 64;
    if (want > this.nearbyIds.length) {
      let cap = this.nearbyIds.length;
      while (cap < want) cap <<= 1;
      this.nearbyIds = new Int32Array(cap);
    }
    return this.nearbyIds;
  }

  private ensureQueryScratch(): Int32Array {
    const want = this.clients.size + this.npcSystem.count + this.indoorNpcs.list.length + 64;
    if (want > this.queryScratch.length) {
      let cap = this.queryScratch.length;
      while (cap < want) cap <<= 1;
      this.queryScratch = new Int32Array(cap);
    }
    return this.queryScratch;
  }

  private ensureCandCap(want: number): Int32Array {
    if (want > this.candScratch.length) {
      let cap = this.candScratch.length;
      while (cap < want) cap <<= 1;
      this.candScratch = new Int32Array(cap);
    }
    return this.candScratch;
  }

  /** Copy an entity's encoded 9-byte entry into the current TX frame. */
  private pushEntry(id: number): boolean {
    if (!this.entityEncoded[id] && !this.encodeEntitySlot(id)) return false;
    const s = id * SNAPSHOT_ENTRY_BYTES;
    const src = this.entityBytes;
    const dst = this.txBuf;
    const o = this.txOff;
    dst[o] = src[s];
    dst[o + 1] = src[s + 1];
    dst[o + 2] = src[s + 2];
    dst[o + 3] = src[s + 3];
    dst[o + 4] = src[s + 4];
    dst[o + 5] = src[s + 5];
    dst[o + 6] = src[s + 6];
    dst[o + 7] = src[s + 7];
    dst[o + 8] = src[s + 8];
    this.txOff = o + SNAPSHOT_ENTRY_BYTES;
    this.txCount++;
    return true;
  }

  /**
   * Send this client's frame for the tick: the staged snapshot entries (if any) with queued events
   * piggybacked as a JSON trailer, or a lone text frame when there are only events.
   */
  private flushFrame(c: PlayerState, serverMs: number): void {
    const events = c.events;
    const count = this.txCount;
    if (count > 0) {
      let end = this.txOff;
      if (events.length > 0) {
        const trailer = events.length === 1 ? `[${events[0]}]` : `[${events.join(",")}]`;
        this.ensureTxBytes(end + trailer.length * 3);
        const written = encodeStringInto(trailer, this.txBuf, end);
        if (written > 0) end += written;
      }
      writeSnapshotHeader(this.txView, serverMs, count);
      if (c.sock.sendBinary(this.txBuf.subarray(0, end)) === false) {
        // Transport dropped the snapshot (backpressure): keep events reliable by re-sending them as text
        // (text is only dropped far later), and re-send every watched entity + meta on the next tick
        c.resync = true;
        if (events.length > 0) c.sock.sendText(events.length === 1 ? events[0] : `[${events.join(",")}]`);
      }
    } else if (events.length > 0) {
      c.sock.sendText(events.length === 1 ? events[0] : `[${events.join(",")}]`);
    }
    events.length = 0;
  }

  private beginFrame(): void {
    this.txOff = SNAPSHOT_HEADER_BYTES;
    this.txCount = 0;
  }

  private npcWelcomeJson(): string {
    if (this.npcMetaJson === null) {
      const metas = this.npcSystem.toMetaList();
      for (const npc of this.indoorNpcs.list) {
        metas.push({ id: npc.id, name: npc.name, skinIdx: npc.skinIdx, isNpc: true, dialogue: npc.def.dialogue });
      }
      this.npcMetaJson = JSON.stringify(metas);
    }
    return this.npcMetaJson;
  }

  onOpen(sock: RoomSocket): PlayerState {
    // An empty room does not tick: catch up on the hour before the first person looks around
    if (this.clients.size === 0) this.updatePresence(this.nowFn(), true);
    const id = this.allocPlayerId();
    const spectating = this.activeHumanCount >= this.maxPlayers;
    if (!spectating) this.activeHumanCount++;

    const spawn = this.grid.randomWalkableNear(this.world.spawn.x, this.world.spawn.y, 4, id);
    if (!spectating) {
      this.grid.claim(spawn.x, spawn.y, id);
      this.hashUpdate(id, OUTSIDE_IDX, spawn.x, spawn.y);
    }

    const now = this.nowFn();
    const displayNum = id - FIRST_PLAYER_ID + 1;
    const state: PlayerState = {
      sock,
      listIdx: -1,
      id,
      sessionId: "",
      spectating,
      roomId: OUTSIDE,
      roomIdx: OUTSIDE_IDX,
      returnX: spawn.x,
      returnY: spawn.y,
      name: spectating ? `Spectator #${displayNum}` : `Guest #${displayNum}`,
      skinIdx: id % Math.max(1, this.config.playableSkins.length),
      under: id % Math.max(1, this.config.playableSkins.length),
      x: spawn.x,
      y: spawn.y,
      cellX: spawn.x,
      cellY: spawn.y,
      dir: Dir.Down,
      flags: 0,
      talkingToNpcId: 0,
      lastPosAt: now,
      ride: 0,
      hitch: 0,
      kit: 0,
      lastHitchAt: -Infinity,
      moveBudget: 3.0,
      lastActiveAt: now,
      lastChatAt: 0,
      lastMetaAt: 0,
      metaBroadcastPending: false,
      metaJson: null,
      metaRev: ++this.metaRevSeq,
      lastTalkAt: 0,
      lastToyAt: -Infinity,
      allowance: BURST,
      allowedAt: this.nowFn(),
      lastFlightAt: -Infinity,
      lastSignatureAt: -Infinity,
      lastRoomActionAt: 0,
      lastRoomSwitchAt: 0,
      lastRoomResyncAt: -Infinity,
      roomResyncDue: false,
      lastTransitAt: 0,
      helloSeen: false,
      viewW: 0,
      viewH: 0,
      aoiRx: this.aoiRadiusTiles,
      aoiRy: this.aoiRadiusTiles,
      nearRx: this.aoiRadiusTiles,
      nearRy: this.aoiRadiusTiles,
      watched: new Uint16Array(128),
      watchedLen: 0,
      nextWatched: new Uint16Array(128),
      deferred: [],
      deferredNext: [],
      farPending: [],
      events: [],
      sentMetaKeys: null,
      sentMetaRevs: null,
      sentMetaCount: 0,
      scanCursor: 0,
      lastAoiX: NaN,
      lastAoiY: NaN,
      resync: false,
    };
    this.applyView(state);
    this.clients.set(sock, state);
    if (spectating) {
      if (this.spectators.size >= 256) {
        this.clients.delete(sock);
        this.activeIds.delete(id);
        sock.sendText(JSON.stringify({ t: "full", retryAfter: 10 } satisfies ServerJsonMsg));
        sock.close(CLOSE_FULL, "room full");
        return state;
      }
      this.spectators.set(sock, state);
      this.roomSetFor(OUTSIDE).add(sock);
    } else {
      this.roomSetFor(OUTSIDE).add(sock);
      this.ensureStagingCap(id);
      this.stateById[id] = state;
      this.roomIdxById[id] = OUTSIDE_IDX;
      this.store.set(id, "identity", { name: state.name, skinIdx: state.skinIdx, isNpc: false });
      this.store.setPose(id, state.x, state.y, state.dir, 0, state.skinIdx);
      this.encodeEntitySlot(id);
    }
    state.listIdx = this.clientList.length;
    this.clientList.push(state);

    // O(1) welcome: cached NPC meta & hash JSON; player metas arrive as they enter this client's AOI
    const rt = `${state.id.toString(36)}.${Math.floor(now).toString(36)}`;
    const welcomeStr =
      `{"t":"welcome","id":${state.id},"name":${JSON.stringify(state.name)},"skinIdx":${state.skinIdx},` +
      `"x":${state.x},"y":${state.y},"spectating":${spectating},"online":${this.activeHumanCount},` +
      `"channel":${this.channel},"entities":${this.npcWelcomeJson()},"hashes":${this.hashesJson},"rt":"${rt}"}`;
    const sendJoinBurst = () => {
      sock.sendText(welcomeStr);
      if (this.giant.trips > 0) sock.sendText(this.giantJson({ id: 0, skinIdx: 0 }));
      if (this.frost.frozen((this.nowFn() - this.startTime) / 1000)) {
        const c = this.npcSystem.byChar("cirno")[0];
        sock.sendText(this.frostJson(c?.x ?? 0, c?.y ?? 0));
      }
      if (this.longNight.running((this.nowFn() - this.startTime) / 1000)) sock.sendText(this.hourJson({ id: 0, skinIdx: 0, x: 0, y: 0 }, this.longNight.got));
      // An empty room does not tick, so it may not have looked at the calendar yet
      if (this.newYear()) sock.sendText(this.bellJson(0, 0, Peal.Quiet));
      for (const ev of [...this.spring.greet(), ...this.games.greet(this.nowFn(), (this.nowFn() - this.startTime) / 1000), ...(this.shrine.roof.patches ? [thatch(this.shrine.roof.patches)] : []), ...(this.hung ? [this.hangs(this.hung)] : [])]) sock.sendText(JSON.stringify({ t: "play", ...ev } satisfies ServerJsonMsg));
      for (const [i, at] of this.benchLeft) if (this.benchPose(i)) sock.sendText(this.benchJson(i, at));
      for (const [id, j] of this.jizo) sock.sendText(this.jizoJson(id, j.i, true));
      this.sendInitialSnapshot(state);
    };
    if (sock.cork) sock.cork(sendJoinBurst);
    else sendJoinBurst();
    return state;
  }

  /** Full AOI snapshot (plus metas of every visible player) after joining or switching rooms. */
  private sendInitialSnapshot(state: PlayerState): void {
    const nearby = this.ensureNearbyCap();
    const n = this.queryRoomNearby(state, nearby);
    if (n > state.watched.length) {
      let cap = state.watched.length;
      while (cap < n) cap <<= 1;
      state.watched = new Uint16Array(cap);
      state.nextWatched = new Uint16Array(cap);
    }
    const maxEntries = this.maxSnapshotEntities;
    this.ensureTxCapacity(Math.min(n, maxEntries));
    this.beginFrame();
    const watched = state.watched;
    let wLen = state.watchedLen;
    for (let i = 0; i < n; i++) {
      const id = nearby[i];
      if (id === state.id) continue;
      if (this.txCount < maxEntries) {
        if (!this.pushEntry(id)) continue;
      } else {
        state.deferred.push(id);
      }
      watched[wLen++] = id;
      if (id >= FIRST_PLAYER_ID) {
        const other = this.stateAt(id);
        if (other) this.pushMetaOnce(state, other);
      }
    }
    state.watchedLen = wLen;
    state.lastAoiX = state.x;
    state.lastAoiY = state.y;
    this.flushFrame(state, this.serverTimeMs());
  }

  onMessage(sock: RoomSocket, data: string | ArrayBuffer | Uint8Array): void {
    const state = this.clients.get(sock);
    if (!state) return;
    const byteLen = typeof data === "string" ? data.length : data.byteLength;
    if (byteLen > 4096) {
      sock.close(CLOSE_OVERSIZE, "oversize");
      return;
    }
    const now = this.nowFn();
    state.lastActiveAt = now;

    if (typeof data === "string") {
      // One message may be told to two hundred people. Nobody has thirty things to say in a second
      state.allowance = Math.min(BURST, state.allowance + ((now - state.allowedAt) / 1000) * PER_SEC);
      state.allowedAt = now;
      if (state.allowance < 1) return;
      state.allowance--;
      let msg: ClientJsonMsg;
      try {
        msg = JSON.parse(data);
      } catch {
        return;
      }
      if (!msg || typeof msg !== "object") return;
      if (msg.t === "view") {
        this.setView(state, msg.vw, msg.vh);
        return;
      }
      if (msg.t === "hello" || msg.t === "meta") {
        if (msg.t === "hello") this.setView(state, msg.vw, msg.vh);
        if (msg.t === "hello" && typeof msg.sessionId === "string" && msg.sessionId.trim()) {
          const sid = msg.sessionId.trim().slice(0, 48);
          if (state.sessionId && this.sessionIndex.get(state.sessionId) === sock) {
            this.sessionIndex.delete(state.sessionId);
          }
          const existing = this.sessionIndex.get(sid);
          if (existing && existing !== sock) {
            existing.close(CLOSE_MOVED, "moved");
          }
          state.sessionId = sid;
          this.sessionIndex.set(sid, sock);
        }
        const prevName = state.name;
        const prevSkin = state.skinIdx;
        if (typeof msg.name === "string" && msg.name.trim()) state.name = msg.name.trim().slice(0, 24);
        if (typeof msg.skinIdx === "number" && Number.isFinite(msg.skinIdx)) {
          state.skinIdx = Math.max(0, Math.floor(msg.skinIdx)) & 255;
          if (state.skinIdx < DISGUISE_BASE) state.under = state.skinIdx;
        }
        const prevKit = state.kit;
        if (msg.kit !== undefined) state.kit = cleanKit(msg.kit);
        const metaChanged = state.name !== prevName || state.skinIdx !== prevSkin || state.kit !== prevKit;
        const isInitialHello = msg.t === "hello" && !state.helloSeen;
        if (metaChanged) {
          state.metaJson = null;
          state.metaRev = ++this.metaRevSeq;
          if (!state.spectating) {
            this.store.set(state.id, "identity", { name: state.name, skinIdx: state.skinIdx });
            this.store.setPoseSkin(state.id, state.skinIdx);
          }
        }
        if (msg.t === "hello" && isInitialHello) {
          state.helloSeen = true;
          const dir = (typeof msg.dir === "number" && Number.isFinite(msg.dir) ? (Math.floor(msg.dir) & 3) : Dir.Down) as Dir;
          const reqRoom = typeof msg.roomId === "string" ? msg.roomId : OUTSIDE;
          const hasCoords = typeof msg.x === "number" && Number.isFinite(msg.x) && typeof msg.y === "number" && Number.isFinite(msg.y);
          if (reqRoom !== OUTSIDE) {
            const def = getInteriorById(reqRoom);
            if (def) {
              const inGrid = this.gridFor(def.id);
              const tx = hasCoords ? Math.round(msg.x!) : def.spawn.x;
              const ty = hasCoords ? Math.round(msg.y!) : def.spawn.y;
              const destX = inGrid.isWalkable(tx, ty) ? tx : def.spawn.x;
              const destY = inGrid.isWalkable(tx, ty) ? ty : def.spawn.y;
              const hasRet =
                typeof msg.returnX === "number" && Number.isFinite(msg.returnX) &&
                typeof msg.returnY === "number" && Number.isFinite(msg.returnY);
              const rx = hasRet ? Math.round(msg.returnX!) : def.returnDoor.x;
              const ry = hasRet ? Math.round(msg.returnY!) : def.returnDoor.y;
              const retDx = rx - def.returnDoor.x;
              const retDy = ry - def.returnDoor.y;
              const retNear = retDx * retDx + retDy * retDy <= 64;
              state.returnX = retNear && this.grid.isWalkable(rx, ry) ? rx : def.returnDoor.x;
              state.returnY = retNear && this.grid.isWalkable(rx, ry) ? ry : def.returnDoor.y;
              this.movePlayerToRoom(sock, state, def.id, destX, destY, dir, now, true);
            }
          } else if (hasCoords) {
            const tx = Math.round(msg.x!);
            const ty = Math.round(msg.y!);
            if (this.grid.isWalkable(tx, ty)) {
              this.movePlayerToRoom(sock, state, OUTSIDE, tx, ty, dir, now, true);
            }
          }
        }
        // Announce appearance changes from the player's final (restored) position; coalesce within 300ms
        if (metaChanged && !state.spectating) {
          if (isInitialHello || now - state.lastMetaAt >= 300) {
            state.lastMetaAt = now;
            if (state.metaBroadcastPending) {
              state.metaBroadcastPending = false;
              this.pendingMetaCount = Math.max(0, this.pendingMetaCount - 1);
            }
            this.broadcastMeta(state);
          } else if (!state.metaBroadcastPending) {
            state.metaBroadcastPending = true;
            this.pendingMetaCount++;
          }
        }
      } else if (msg.t === "chat" && typeof msg.text === "string" && !state.spectating) {
        if (now - state.lastChatAt < 600) return;
        const text = msg.text
          .replace(/\r\n?/g, "\n")
          .replace(/[\x00-\x09\x0b-\x1f\x7f]/g, "")
          .split("\n")
          .slice(0, 5)
          .join("\n")
          .trim()
          .slice(0, 200);
        if (text) {
          state.lastChatAt = now;
          this.queueAoiEvent(
            state.roomId,
            state.x,
            state.y,
            JSON.stringify({ t: "chat", id: state.id, name: state.name, text } satisfies ServerJsonMsg),
            sock
          );
          if (state.roomId === OUTSIDE) {
            if (loud(text)) this.games.dreamer.noise(Noise.Shout, state.x, state.y, state.id, now);
            this.games.slips.notice(loud(text) ? When.Noise : When.Greeted, state.x, state.y, state.id, now);
          }
          this.hallOf(state.roomId)?.said(state, text, now);
          if (inMansion(state.roomId)) this.mansion.said(state, text, (now - this.startTime) / 1000);
        }
      } else if (msg.t === "play" && !state.spectating) {
        this.relayToy(state, msg, now);
      } else if (msg.t === "talk" && !state.spectating && typeof msg.npcId === "number") {
        // Always accept dialogue releases (`active: false`) so quick closes never freeze NPCs
        const indoor = this.isIndoorNpcId(msg.npcId);
        if (msg.active) {
          if (now - state.lastTalkAt < 150) return;
          const target: { x: number; y: number } | undefined = indoor
            ? this.indoorNpcs.npcs.get(msg.npcId)
            : this.npcSystem.npcs.get(msg.npcId);
          if (!target) return;
          if (indoor ? (target as IndoorNpc).roomId !== state.roomId : state.roomId !== OUTSIDE) return;
          const dx = target.x - state.x;
          const dy = target.y - state.y;
          if (dx * dx + dy * dy > 20.25) return; // max 4.5 tiles to initiate talk
          state.lastTalkAt = now;
          if (state.talkingToNpcId && state.talkingToNpcId !== msg.npcId) this.releaseTalk(state, now);
        }
        const ok = indoor
          ? this.indoorNpcs.setPlayerTalk(msg.npcId, state.id, state.x, state.y, msg.active, now, this.indoorHooks)
          : this.npcSystem.setPlayerTalk(msg.npcId, state.id, state.x, state.y, msg.active, now, this.grid);
        if (ok) state.talkingToNpcId = msg.active ? msg.npcId : 0;
        if (ok && msg.active) this.games.slips.nudge(msg.npcId, When.Greeted, now);
      } else if (msg.t === "transit" && typeof msg.station === "string" && !state.spectating) {
        if (now - state.lastTransitAt < 1500) return;
        const stop = this.config.transitStops?.find((s) => s.id === msg.station);
        const livePos = this.transitPositions.get(msg.station);
        if (stop || livePos) {
          state.lastTransitAt = now;
          const baseX = livePos ? livePos.x : stop!.x;
          const baseY = livePos ? livePos.y - 1 : stop!.y;
          if (state.roomId !== OUTSIDE) {
            this.movePlayerToRoom(sock, state, OUTSIDE, baseX, baseY, Dir.Down, now);
          } else {
            this.releaseTalk(state, now);
            const dest =
              this.grid.isWalkable(baseX, baseY) && !this.grid.isBlocked(baseX, baseY, state.id)
                ? { x: baseX, y: baseY }
                : this.grid.randomWalkableNear(baseX, baseY, 4, state.id);
            this.grid.release(state.cellX, state.cellY, state.id);
            state.x = dest.x;
            state.y = dest.y;
            state.cellX = Math.round(dest.x);
            state.cellY = Math.round(dest.y);
            this.grid.claim(state.cellX, state.cellY, state.id);
            state.dir = Dir.Down;
            state.flags = 0;
            state.lastPosAt = now;
            state.moveBudget = 3.0;
            this.hashUpdate(state.id, OUTSIDE_IDX, state.x, state.y);
            this.store.setPose(state.id, state.x, state.y, Dir.Down, 0, state.skinIdx);
            writeCorrectInto(this.correctView, state.x, state.y, Dir.Down);
            sock.sendBinary(this.correctBuf);
          }
        }
      } else if (
        msg.t === "transport" &&
        !state.spectating &&
        state.roomId === OUTSIDE &&
        typeof msg.toX === "number" &&
        typeof msg.toY === "number" &&
        Number.isFinite(msg.toX) &&
        Number.isFinite(msg.toY)
      ) {
        if (now - state.lastTransitAt < 600) return;
        const tx = Math.round(msg.toX);
        const ty = Math.round(msg.toY);
        const inBounds =
          tx >= this.grid.originX &&
          tx < this.grid.originX + this.grid.width &&
          ty >= this.grid.originY &&
          ty < this.grid.originY + this.grid.height;
        if (!inBounds) return;
        state.lastTransitAt = now;
        this.releaseTalk(state, now);
        const dest =
          this.stands(tx, ty, now) && !this.grid.isTaken(tx, ty, state.id)
            ? { x: tx, y: ty }
            : this.grid.randomWalkableNear(tx, ty, 4, state.id);
        this.grid.release(state.cellX, state.cellY, state.id);
        state.x = dest.x;
        state.y = dest.y;
        state.cellX = dest.x;
        state.cellY = dest.y;
        state.lastPosAt = now;
        state.moveBudget = 4.0;
        this.grid.claim(dest.x, dest.y, state.id);
        this.hashUpdate(state.id, OUTSIDE_IDX, state.x, state.y);
        this.store.setPose(state.id, state.x, state.y, state.dir, state.flags, state.skinIdx);
      } else if (msg.t === "enter" && typeof msg.buildingId === "string" && !state.spectating) {
        // Extra entrances (`doors`) must be used from right in front of them; main doors allow 8 tiles
        const viaDoor = typeof msg.door === "string" ? getInteriorDoor(msg.door) : undefined;
        const def = viaDoor ? viaDoor.def : getInteriorForBuilding(msg.buildingId);
        const moved = viaDoor ? null : this.games.legs.places.door(msg.buildingId);
        const doorX = viaDoor ? viaDoor.door.x : (moved ?? def?.returnDoor)?.x;
        const doorY = viaDoor ? viaDoor.door.y : (moved ?? def?.returnDoor)?.y;
        const maxDistSq = viaDoor ? 9 : 64;
        const dx = def && doorX !== undefined ? state.x - doorX : Infinity;
        const dy = def && doorY !== undefined ? state.y - doorY : Infinity;
        if (!def || state.roomId !== OUTSIDE || now - state.lastRoomSwitchAt < 300 || this.games.legs.places.away(msg.buildingId) || dx * dx + dy * dy > maxDistSq) {
          // Resync client to authoritative room so optimistic clients never desync on rejected enter
          this.resyncRoom(state, now);
          return;
        }
        state.lastRoomSwitchAt = now;
        state.returnX = state.cellX;
        state.returnY = state.cellY;
        if (viaDoor) {
          const d = viaDoor.door;
          this.movePlayerToRoom(sock, state, def.id, d.spawnX, d.spawnY, (d.dir & 3) as Dir, now);
        } else {
          this.movePlayerToRoom(sock, state, def.id, def.spawn.x, def.spawn.y, Dir.Up, now);
        }
      } else if (msg.t === "exit" && !state.spectating) {
        if (state.roomId !== OUTSIDE) {
          state.lastRoomSwitchAt = now;
          const def = getInteriorById(state.roomId);
          const rx = Number.isFinite(state.returnX) ? state.returnX : (def?.returnDoor.x ?? this.world.spawn.x);
          const ry = Number.isFinite(state.returnY) ? state.returnY : (def?.returnDoor.y ?? this.world.spawn.y);
          const out = this.games.legs.wayOut(def?.buildingId, { x: rx, y: ry }) ?? { x: rx, y: ry };
          this.movePlayerToRoom(sock, state, OUTSIDE, out.x, out.y, Dir.Down, now);
        }
      } else if (msg.t === "portal" && typeof msg.id === "string" && !state.spectating) {
        // Interior zone transitions (stairs, hatches) and extra exits; must stand on/next to a trigger tile
        const def = getInteriorById(state.roomId);
        const portal = def ? getInteriorPortal(def, msg.id) : undefined;
        // The corridor lets one out anywhere, and so does Eirin
        const near = ((state.roomId === CORRIDOR || state.roomId === FUTONS) && msg.id === "out") || (inMansion(state.roomId) && this.mansion.anywhere(state.id, msg.id)) || (portal?.tiles.some((t) => (t.x - state.x) ** 2 + (t.y - state.y) ** 2 <= 2.25) ?? false);
        const up = stairLoops(state.roomId, state.y);
        if (msg.id === "loop" && (up || mayLoop(state.roomId, state.x))) {
          // One corridor, and one flight of stairs, over and over. Nothing is said about it to anybody
          const room = this.roomOf(state.roomId);
          room.grid.release(state.cellX, state.cellY, state.id);
          if (up) state.y -= STAIR_PERIOD;
          else state.x -= PERIOD;
          state.cellX = Math.round(state.x);
          state.cellY = Math.round(state.y);
          room.grid.claim(state.cellX, state.cellY, state.id);
          this.hashUpdate(state.id, state.roomIdx, state.x, state.y);
          this.store.setPose(state.id, state.x, state.y, state.dir, state.flags, state.skinIdx);
          return;
        }
        // In the bamboo it depends on the day where that leads
        const turn = portal ? stray(state.roomId, portal.id, campusDay((now - this.startTime) / 1000)) : null;
        const dest = turn ? turn.room : portal ? (portal.to === OUTSIDE ? OUTSIDE : getInteriorById(portal.to)?.id) : undefined;
        if (!portal || !near || !dest || (inMansion(state.roomId) && this.mansion.bars(state.id, portal.id)) || now - state.lastRoomSwitchAt < 300) {
          this.resyncRoom(state, now);
          return;
        }
        state.lastRoomSwitchAt = now;
        this.movePlayerToRoom(sock, state, dest, turn?.x ?? portal.toX, turn?.y ?? portal.toY, (portal.dir & 3) as Dir, now);
      } else if (msg.t === "room_action" && state.roomId !== OUTSIDE && !state.spectating) {
        if (now - state.lastRoomActionAt < 350) return;
        const def = getInteriorById(state.roomId);
        const activity = this.interiorActivities.get(state.roomId);
        if (!def || !activity) return;
        state.lastRoomActionAt = now;
        let updated = false;
        if (
          msg.action === "note" &&
          typeof msg.text === "string" &&
          def.stations.some((s) => s.kind === "whiteboard" || s.kind === "guestbook")
        ) {
          const clean = msg.text
            .replace(/\r\n?/g, "\n")
            .replace(/[\x00-\x09\x0b-\x1f\x7f]/g, "")
            .split("\n")
            .slice(0, 3)
            .join("\n")
            .trim()
            .slice(0, 120);
          if (clean) {
            activity.notes.push({ author: state.name, text: clean });
            if (activity.notes.length > 8) activity.notes.shift();
            if (activity.counterLabel === "signatures") activity.counter++;
            updated = true;
          }
        } else if (
          msg.action === "score" &&
          typeof msg.value === "number" &&
          Number.isFinite(msg.value) &&
          def.stations.some((s) => s.kind === "tetris")
        ) {
          const score = Math.max(0, Math.min(999999, Math.floor(msg.value)));
          activity.counter++;
          if (score > activity.highScore) {
            activity.highScore = score;
            activity.highScoreBy = state.name;
            this.broadcastToRoom(state.roomId, {
              t: "chat",
              id: state.id,
              name: state.name,
              text: `New spell card record: ${score} points!`,
            });
          }
          updated = true;
        } else if (
          msg.action === "counter" &&
          def.stations.some((s) => s.kind === "coffee" || s.kind === "banana" || s.kind === "ai_train" || s.kind === "hbs_quiz")
        ) {
          activity.counter++;
          updated = true;
        }
        if (updated) this.scheduleRoomState(state.roomId, now);
      }
      return;
    }

    const u8 = data instanceof Uint8Array ? data : new Uint8Array(data);
    if (u8.byteLength === 0) return;

    if (u8[0] === BinOp.Ping) {
      if (u8.byteLength >= 10) {
        // Direct raw 8-byte clientSendMs echo (zero scratch buffer, zero float64 decode/re-encode)
        const pb = this.pongBuf;
        pb[0] = BinOp.Pong;
        pb[1] = u8[1] & 15;
        pb[2] = u8[2];
        pb[3] = u8[3];
        pb[4] = u8[4];
        pb[5] = u8[5];
        pb[6] = u8[6];
        pb[7] = u8[7];
        pb[8] = u8[8];
        pb[9] = u8[9];
        this.pongView.setFloat64(10, this.serverTimeMs(), true);
        sock.sendBinary(pb);
      }
      return;
    }

    if (u8[0] === BinOp.Pos && !state.spectating) {
      if (u8.byteLength < POS_BYTES) return;
      // Zero-allocation inline little-endian int16 decode (no DataView or wrapper object)
      const px = (((u8[1] | (u8[2] << 8)) << 16) >> 16) / COORD_SCALE;
      const py = (((u8[3] | (u8[4] << 8)) << 16) >> 16) / COORD_SCALE;
      const pdir = (u8[5] & 3) as Dir;
      const pride = rideOf(u8[5]);
      const pflags = u8[6];
      const roomGrid = this.gridFor(state.roomId);
      const cx = Math.round(px);
      const cy = Math.round(py);
      const dx = px - state.x;
      const dy = py - state.y;
      const distSq = dx * dx + dy * dy;
      // Allow headroom for temporary herbal tea/lamprey speed boost (1.4x) and outdoor rides (Broom / Scooter / Hover-Orb).
      // Also honor previous-packet vehicle flags so dismounting mid-stride never triggers a false snapback.
      const isOutside = state.roomId === OUTSIDE;
      // Sitting is allowed outdoors and in interiors that define seat props
      const canSit = isOutside || this.rooms[state.roomIdx].seats.size > 0;
      const isSitting = canSit && (pflags & FLAG_SITTING) !== 0;
      const wasSitting = canSit && (state.flags & FLAG_SITTING) !== 0;
      const ride = !isOutside || isSitting || (pride === Ride.Tow && !this.towed(state)) ? 0 : pride;
      const spec = rideSpec(ride);
      const maxSpeed = isOutside && !isSitting ? Math.max(spec.cap, rideSpec(state.ride).cap) : rideSpec(0).cap;
      // Token-bucket headroom: refills continuously with elapsed time and absorbs bursty packet arrival after brief stalls
      const elapsedSec = Math.max(0, Math.min(1.5, (now - state.lastPosAt) / 1000));
      const maxBucket = Math.max(4.0, maxSpeed * 1.0 + 1.5);
      const budget = Math.min(maxBucket, state.moveBudget + maxSpeed * elapsedSec);
      // Sitting down onto a bench or standing up back to seatReturnPos can legitimately snap up to ~4.5 tiles;
      // right after a room switch, optimistic spawn/returnDoor can also differ by a few tiles if occupied.
      const sitTransition = isSitting !== wasSitting;
      const roomSwitchGrace = now - state.lastRoomSwitchAt < 350;
      const maxAllowed = Math.max(budget, sitTransition || roomSwitchGrace ? 4.5 : 0);

      let seatFull = false;
      const onSeat = isSitting && !roomGrid.isWalkable(cx, cy) && this.isSeatTile(state.roomIdx, cx, cy);
      if (onSeat) {
        // Enforce the 2-seat cap only when sitting down on a new seat (already-seated updates hold their slot)
        const alreadySeatedHere = wasSitting && state.cellX === cx && state.cellY === cy;
        if (!alreadySeatedHere) seatFull = this.seatOccupancy(state.roomIdx, cx, cy, state.id) >= 2;
      }
      const tileOk = (isOutside ? this.stands(cx, cy, now) || (this.games.aloof.lets(state.id, now) && this.grid.has(cx, cy)) : roomGrid.isWalkable(cx, cy)) || (onSeat && !seatFull) || (spec.water && roomGrid.isWater(cx, cy)) || (ride === Ride.Tow && (state.hitch === GIANT_ID || isCarrier(state.hitch) || benchOf(state.hitch) >= 0));
      if (!tileOk || distSq > maxAllowed * maxAllowed) {
        writeCorrectInto(this.correctView, state.x, state.y, state.dir);
        sock.sendBinary(this.correctBuf);
        return;
      }

      state.lastPosAt = now;
      const dist = distSq > 0 ? Math.sqrt(distSq) : 0;
      state.moveBudget = sitTransition
        ? Math.max(1.5, budget - Math.min(dist, budget))
        : Math.max(0, budget - dist);
      if (isSitting && !roomGrid.isWalkable(cx, cy)) {
        // Release previous walkable tile so passersby aren't blocked and two friends can share a bench
        roomGrid.release(state.cellX, state.cellY, state.id);
        state.cellX = cx;
        state.cellY = cy;
      } else if (cx !== state.cellX || cy !== state.cellY) {
        roomGrid.release(state.cellX, state.cellY, state.id);
        roomGrid.claim(cx, cy, state.id);
        state.cellX = cx;
        state.cellY = cy;
      }
      state.x = px;
      state.y = py;
      state.dir = pdir;
      state.ride = ride;
      state.flags = pflags & ~(FLAG_IS_NPC | FLAG_RIDE_BIKE | FLAG_RIDE_MOTO | (canSit ? 0 : FLAG_SITTING));
      this.hashUpdate(state.id, state.roomIdx, state.x, state.y);
      this.store.setPose(state.id, state.x, state.y, packDir(pdir, ride, trickOf(u8[5])), state.flags, state.skinIdx);
    }
  }

  onClose(sock: RoomSocket): void {
    const state = this.clients.get(sock);
    if (!state) return;
    this.clients.delete(sock);
    this.unstick(state, Mochi.Off);
    if (inNether(state.roomId)) this.nether.left(state.id);
    if (inHouse(state.roomId)) this.household.left(state.id, state.roomId, OUTSIDE);
    this.mats.left(state.id);
    for (const h of this.halls) h.left(state.id, this.nowFn());
    if (inMansion(state.roomId)) this.mansion.left(state.id, state.roomId, OUTSIDE);
    this.mansion.gone(state.id);
    this.spring.left(state.id);
    this.games.left(state.id, this.nowFn());
    if (this.clients.size === 0) this.games.emptied();
    // O(1) swap-remove from dense clientList
    const idx = state.listIdx;
    if (idx >= 0 && idx < this.clientList.length) {
      const last = this.clientList.pop()!;
      if (idx < this.clientList.length) {
        this.clientList[idx] = last;
        last.listIdx = idx;
      }
      state.listIdx = -1;
    }
    this.spectators.delete(sock);
    this.roomSockets.get(state.roomId)?.delete(sock);
    if (this.stateAt(state.id) === state) this.stateById[state.id] = undefined;
    this.activeIds.delete(state.id);
    this.traps.delete(state.id);
    this.seekSeen.delete(state.id);
    if (state.sessionId && this.sessionIndex.get(state.sessionId) === sock) {
      this.sessionIndex.delete(state.sessionId);
    }
    if (state.metaBroadcastPending) {
      state.metaBroadcastPending = false;
      this.pendingMetaCount = Math.max(0, this.pendingMetaCount - 1);
    }
    if (!state.spectating) {
      this.activeHumanCount = Math.max(0, this.activeHumanCount - 1);
      this.gridFor(state.roomId).release(state.cellX, state.cellY, state.id);
      this.aoi.remove(state.id);
      // Wake watchers in the departed area so the next tick emits their unwatch
      this.markEncodedArea(state.id);
      if (state.id < this.stagingCap) this.entityEncoded[state.id] = 0;
      this.store.removeEntity(state.id);
    }
    this.releaseTalk(state, this.nowFn());
  }

  /**
   * Pass a toy on to whoever can see it. Nothing here changes anybody's position: a prank is a picture.
   * Everything is a bounded number, so there is no text to moderate.
   */
  private relayToy(state: PlayerState, msg: ToyAsk, now: number): void {
    if (state.roomId === OUTSIDE && !state.spectating) this.games.tv.saw(msg.k, state);
    if (msg.k === "ram") {
      this.ram(state, msg, now);
      return;
    }
    if (msg.k === "sumo") return;
    if (msg.k === "basin") return this.pullRope(state, now);
    if (msg.k === "poke") return this.poke(state, msg, now);
    if (msg.k === "bench") return this.bolt(state, now);
    if (msg.k === "praise") return this.praise(state, now);
    if (msg.k === "hour") return this.claimHour(state, now);
    if (msg.k === "somen") return this.slurp(state, now);
    if (msg.k === "bell") return this.ringBell(state, now);
    if (msg.k === "mochi") return this.mochi(state, msg, now);
    if (msg.k === "spring") {
      if (state.roomId === OUTSIDE && !state.spectating) this.spring.give(state);
      return;
    }
    if (msg.k === "aloof" && inShrine(state.roomId)) {
      if (!state.spectating) this.games.aloof.cup(state, now);
      return;
    }
    if (msg.k === "tale" && inShop(state.roomId)) {
      if (!state.spectating) this.games.library.borrow(state, now);
      return;
    }
    if (msg.k === "scroll" && inClassroom(state.roomId)) {
      if (!state.spectating && Math.hypot(state.x - LONG_ONE.x, state.y - LONG_ONE.y) <= LONG_REACH + 0.4 && this.games.scroll.loose(now)) this.tellRoom(CLASSROOM, { k: "scroll", id: state.id, skin: state.skinIdx, x: LONG_ONE.x, y: LONG_ONE.y, a: Crowd.Act, to: Did.Loose });
      return;
    }
    if (GAME_KINDS.has(msg.k)) {
      // There is a terminal in the workshop, too, and a television can be watched from anywhere
      if ((state.roomId === OUTSIDE || msg.k === "tty" || msg.k === "hand" || msg.k === "tv") && !state.spectating) this.games.ask(state, msg, (now - this.startTime) / 1000, now);
      return;
    }
    if (msg.k === "ghost" || msg.k === "tray" || msg.k === "trim" || msg.k === "sheet" || msg.k === "feast" || msg.k === "myon") {
      if (!state.spectating && inNether(state.roomId)) this.nether.ask(state, msg, now);
      return;
    }
    if (HOUSE_KINDS.has(msg.k)) {
      if (!state.spectating && inHouse(state.roomId)) this.household.ask(state, msg, (now - this.startTime) / 1000, now);
      return;
    }
    if (MAT_KINDS.has(msg.k)) {
      if (!state.spectating && inMayohiga(state.roomId)) this.mats.ask(state, msg, now);
      return;
    }
    if (MANSION_KINDS.has(msg.k)) {
      if (!state.spectating && inMansion(state.roomId)) this.mansion.ask(state, msg, (now - this.startTime) / 1000, now);
      return;
    }
    const hall = this.halls.find((h) => h.kinds.has(msg.k));
    if (hall) {
      if (!state.spectating && state.roomId === hall.room) hall.ask(state, msg, now);
      return;
    }
    if (msg.k === "jizo") return this.offer(state, msg.a !== 0, now);
    if (msg.k === "spud") {
      if (state.roomId === OUTSIDE && !state.spectating && Math.hypot(state.x - BONFIRE.x, state.y - BONFIRE.y) <= SPUD_REACH) this.potato.take(state.id, now);
      return;
    }
    // A flight often belongs to something else that was just announced, so it has its own allowance
    if (!isToyKind(msg.k) || msg.k === "fell" || msg.k === "crash" || (msg.k === "horn" && state.ride === 0) || (msg.k === "hitch" && this.hitch(state, msg, now)) || (msg.k === "seek" && this.seek.busy) || now - (msg.k === "fly" ? state.lastFlightAt : state.lastToyAt) < TOY_INTERVAL_MS) return;
    const inMap = (x: unknown, y: unknown): boolean =>
      typeof x === "number" && typeof y === "number" && Number.isFinite(x) && Number.isFinite(y) && Math.abs(x) < 200 && Math.abs(y) < 200;
    if (!inMap(msg.x, msg.y)) return;
    const q = (n: number) => Math.round(n * 10) / 10;
    const ev: ToyEvent = { k: msg.k, id: state.id, skin: state.skinIdx, x: q(msg.x), y: q(msg.y) };
    if (typeof msg.a === "number" && Number.isFinite(msg.a)) ev.a = Math.floor(msg.a) & 255;
    if (msg.k === "fly") {
      if (state.roomId !== OUTSIDE || !inMap(msg.tx, msg.ty)) return;
      ev.tx = q(msg.tx!);
      ev.ty = q(msg.ty!);
    } else {
      ev.x = q(state.x);
      ev.y = q(state.y);
    }
    if (msg.k === "boo" && msg.to) {
      const to = typeof msg.to === "number" ? msg.to | 0 : 0;
      const at = this.victimAt(to, state.roomId);
      if (!at || Math.hypot(at.x - state.x, at.y - state.y) > BOO_REACH) return;
      const last = this.booedAt.get(to) ?? -Infinity;
      if (now - last < BOO_REST_MS) return;
      if (this.booedAt.size > 256) this.booedAt.clear();
      this.booedAt.set(to, now);
      ev.to = to;
      this.spring.bumped(this.stateAt(to), now);
      this.games.slips.nudge(to, When.Bumped, now);
      this.games.seeds.bumped(to, now);
    }
    if ((msg.k === "sig" || msg.k === "spell" || msg.k === "horn") && state.roomId === OUTSIDE) {
      this.games.dreamer.noise(msg.k === "horn" ? Noise.Wheels : Noise.Spell, state.x, state.y, state.id, now);
      this.games.slips.notice(msg.k === "sig" ? When.Magic : When.Noise, state.x, state.y, state.id, now);
    }
    if (msg.k === "bump") {
      const at = this.victimAt(typeof msg.to === "number" ? msg.to | 0 : 0, state.roomId);
      if (!at || Math.hypot(at.x - state.x, at.y - state.y) > BOO_REACH) return;
      ev.to = msg.to! | 0;
      this.spring.bumped(this.stateAt(ev.to), now);
      this.games.slips.nudge(ev.to, When.Bumped, now);
      this.games.seeds.bumped(ev.to, now);
    }
    if ((msg.k === "shoot" || msg.k === "husk" || msg.k === "lob" || msg.k === "bend" || msg.k === "nerve") && (state.roomId !== OUTSIDE || state.spectating || !inGrove(state.x, state.y))) return;
    if (msg.k === "leaf" && (state.roomId !== OUTSIDE || state.spectating)) return;
    if (msg.k === "wani") {
      if (state.roomId !== OUTSIDE || state.spectating || !mayTell(state.x, state.y) || now - this.toldAt < SULK_SEC * 1000) return;
      this.toldAt = now;
    }
    if (msg.k === "horn") ev.a = hornOf(state.kit);
    if (msg.k === "giant") {
      state.lastToyAt = now;
      this.pump(state, now);
      return;
    }
    if (msg.k === "dig") {
      state.lastToyAt = now;
      const x = Math.round(state.x);
      const y = Math.round(state.y);
      ev.a = state.roomId === OUTSIDE && this.mayDig(x, y) ? 1 : 0;
      if (ev.a) this.traps.set(state.id, { x, y, until: now + TRAP_MS });
      // Between the digger and the ground
      state.events.push(JSON.stringify({ t: "play", ...ev, x, y } satisfies ServerJsonMsg));
      return;
    }
    if (msg.k === "seek") {
      state.lastToyAt = now;
      if (state.roomId === OUTSIDE) this.startSeek(state, ev.a === 2, now);
      return;
    }
    if (msg.k === "tag") {
      state.lastToyAt = now;
      this.seek.point(state.id, typeof msg.to === "number" ? msg.to | 0 : 0);
      return;
    }
    if (msg.k === "sig") {
      if (now - state.lastSignatureAt < SIGNATURE_INTERVAL_MS) return;
      state.lastSignatureAt = now;
    }
    if (msg.k === "fly") state.lastFlightAt = now;
    else state.lastToyAt = now;
    const json = JSON.stringify({ t: "play", ...ev } satisfies ServerJsonMsg);
    this.queueAoiEvent(state.roomId, ev.x, ev.y, json, state.sock);
    // A flight is worth watching from where it comes down, too
    if (ev.tx !== undefined && ev.ty !== undefined) this.queueAoiEvent(OUTSIDE, ev.tx, ev.ty, json, state.sock);
  }

  /** When a pair last ran into each other, by `from * 2^20 + to`. */
  private readonly rammedAt = new Map<number, number>();

  /** Somebody rode into somebody. All we do is check that they could have, and tell everybody who can see it. */
  private ram(state: PlayerState, msg: ToyAsk, now: number): void {
    const to = typeof msg.to === "number" ? msg.to | 0 : 0;
    const moon = state.roomId === MOON;
    if (state.spectating || (state.roomId !== OUTSIDE && !moon) || to === state.id || typeof msg.a !== "number" || !Number.isFinite(msg.a)) return;
    const hands = moon || this.sumo.engaged(state.id, to);
    if (!hands && (state.ride === Ride.Foot || state.ride >= Ride.Ski)) return;
    const at = this.victimAt(to, state.roomId);
    if (!at || Math.hypot(at.x - state.x, at.y - state.y) > RAM_REACH) return;
    const pair = state.id * 1048576 + to;
    if (now - (this.rammedAt.get(pair) ?? -Infinity) < RAM_REST_MS * 0.9) return;
    if (this.rammedAt.size > 512) this.rammedAt.clear();
    this.rammedAt.set(pair, now);
    let a = Math.floor(msg.a) & 255;
    const r = ramOf(a);
    // Nobody runs faster than that on their own feet
    if (hands && r.speed > 9) a = packRam(r.dx * 9, r.dy * 9);
    this.tellRam(state.id, state.skinIdx, state.x, state.y, to, a, state.ride, state.sock, state.roomId);
    if (moon) return;
    if (hands) {
      const p = ramOf(a);
      if (this.npcSystem.npcs.has(to)) this.sumo.shoved(p.dx * p.speed, p.dy * p.speed);
    } else this.sumo.bumped(state.id, to, now);
    this.potato.bumped(state.id, to, now);
    this.spring.bumped(this.stateAt(to), now);
    this.games.slips.nudge(to, When.Bumped, now);
    this.games.seeds.bumped(to, now);
  }

  private tellRam(id: number, skin: number, x: number, y: number, to: number, a: number, ride: number, except?: RoomSocket, roomId = OUTSIDE): void {
    const q = (n: number) => Math.round(n * 10) / 10;
    const ev: ToyEvent = { k: "ram", id, skin, x: q(x), y: q(y), a, to, ride };
    this.queueAoiEvent(roomId, x, y, JSON.stringify({ t: "play", ...ev } satisfies ServerJsonMsg), except);
  }

  private readonly sumo: SumoReferee = new SumoReferee({
    at: (id) => this.victimAt(id, OUTSIDE),
    open: (x, y) => this.grid.isWalkable(x, y),
    resident: (id) => this.npcSystem.npcs.has(id),
    enlist: (id) => {
      const npc = this.npcSystem.npcs.get(id);
      if (!npc) return true;
      if (!this.npcSystem.pickUp(id, WRESTLING, this.grid)) return false;
      return true;
    },
    place: (id, x, y, tx) => this.npcSystem.carryTo(id, x, y, tx < x ? Dir.Left : Dir.Right, this.lastTickAt),
    dismiss: (id) => this.npcSystem.putDown(id, this.grid, this.lastTickAt),
    ram: (by, to, vx, vy) => {
      const npc = this.npcSystem.npcs.get(by)!;
      this.tellRam(by, npc.skinIdx, npc.x, npc.y, to, packRam(vx, vy), 0);
    },
    tell: (phase, a, b, x, y) => this.tellGame("sumo", phase, a, b, x, y),
  });

  private readonly potato = new HotPotato({
    at: (id) => this.bodyOf(id),
    around: (x, y, r) => {
      const out: SpudBody[] = [];
      for (const c of this.clientList) if (Math.abs(c.x - x) < r && Math.abs(c.y - y) < r && !this.sumo.has(c.id)) {
        const b = this.bodyOf(c.id);
        if (b) out.push(b);
      }
      for (const n of this.npcSystem.npcs.values()) if (Math.abs(n.x - x) < r && Math.abs(n.y - y) < r && !this.npcSystem.carried.has(n.id)) {
        const b = this.bodyOf(n.id);
        if (b) out.push(b);
      }
      return out;
    },
    send: (id, x, y, pace) => {
      const npc = this.npcSystem.npcs.get(id);
      if (npc && (this.npcSystem.errands.has(id) || this.npcSystem.isFree(npc)) && !this.commuters.has(id)) this.npcSystem.errand(id, x, y, pace);
    },
    dismiss: (id) => {
      if (!this.commuters.has(id)) this.npcSystem.errands.delete(id);
    },
    tell: (phase, holder, from, x, y, coolAt) => this.tellGame("spud", phase, holder, from, x, y, coolAt ? (coolAt - this.startTime) / 1000 : undefined),
  });

  private bodyOf(id: number): SpudBody | null {
    const at = this.victimAt(id, OUTSIDE);
    if (!at) return null;
    const npc = this.npcSystem.npcs.get(id);
    return { id, x: at.x, y: at.y, resident: Boolean(npc), who: npc?.charId ?? "" };
  }

  private readonly frost = new Frost();

  /** When somebody last told the crocodiles the truth. */
  private toldAt = -Infinity;

  /** Ground, or ice, or a crocodile, which are ground for the time being. */
  private stands(x: number, y: number, now: number): boolean {
    if (this.grid.isWalkable(x, y) || (this.games.ladle.high(now) && this.grid.isWater(x, y))) return true;
    const clock = (now - this.startTime) / 1000;
    return this.grid.isWater(x, y) && (this.frost.frozen(clock, THAW_GRACE_SEC) || (crocOn(x, y) >= 0 && crocsOut(clock, 5)));
  }

  private praise(state: PlayerState, now: number): void {
    if (state.spectating || state.roomId !== OUTSIDE || now - state.lastToyAt < TOY_INTERVAL_MS) return;
    const cirno = this.npcSystem.byChar("cirno").find((n) => !n.absent && Math.hypot(n.x - state.x, n.y - state.y) <= PRAISE_REACH);
    if (!cirno) return;
    state.lastToyAt = now;
    const froze = this.frost.praise(now, (now - this.startTime) / 1000);
    if (froze) this.broadcastEvent(this.frostJson(cirno.x, cirno.y, state.id));
    else this.queueAoiEvent(OUTSIDE, cirno.x, cirno.y, JSON.stringify({ t: "play", k: "praise", id: state.id, skin: state.skinIdx, x: cirno.x, y: cirno.y, a: this.frost.count } satisfies ServerJsonMsg));
  }

  /** `id`: whose compliment did it. */
  private frostJson(x: number, y: number, id = 0): string {
    return JSON.stringify({ t: "play", k: "praise", id, skin: 0, x: Math.round(x), y: Math.round(y), a: 9, at: this.frost.at } satisfies ServerJsonMsg);
  }

  // ── Lunch ──

  private readonly lunch = new Lunch();

  private slurp(state: PlayerState, now: number): void {
    if (state.spectating || state.roomId !== OUTSIDE || now - state.lastToyAt < TOY_INTERVAL_MS) return;
    state.lastToyAt = now;
    const n = this.lunch.claim((now - this.startTime) / 1000, state.x, state.y);
    if (n >= 0) this.tellNear(state, { k: "somen", id: state.id, skin: state.skinIdx, x: Math.round(state.x), y: Math.round(state.y), a: n });
  }

  /** Everybody about, whoever did it included. */
  private tellNear(state: PlayerState, ev: ToyEvent): void {
    const json = JSON.stringify({ t: "play", ...ev } satisfies ServerJsonMsg);
    this.queueAoiEvent(state.roomId, state.x, state.y, json, state.sock);
    state.events.push(json);
  }

  // ── Spring ──

  /** Everywhere one can walk to from the plaza. */
  private reachable: Array<{ x: number; y: number }> | null = null;

  private get ashore(): Array<{ x: number; y: number }> {
    if (this.reachable) return this.reachable;
    const seen = new Set<number>();
    const out = [this.grid.findNearestWalkable(0, 0, 12) ?? { x: 0, y: 0 }];
    for (let i = 0; i < out.length; i++) {
      const { x, y } = out[i]!;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
        const key = (x + dx + 512) * 1024 + y + dy + 512;
        if (seen.has(key) || !this.grid.isWalkable(x + dx, y + dy)) continue;
        seen.add(key);
        out.push({ x: x + dx, y: y + dy });
      }
    }
    return (this.reachable = out);
  }

  private readonly spring = new StolenSpring({
    walkers: () => this.clientList.filter((c) => c.roomId === OUTSIDE && !c.spectating),
    spot: () => this.ashore[Math.floor(Math.random() * this.ashore.length)]!,
    open: (x, y) => this.grid.isWalkable(x, y),
    tell: (ev) => this.broadcastEvent(JSON.stringify({ t: "play", ...ev } satisfies ServerJsonMsg)),
  });

  // ── University life ──

  private readonly outdoors = (c: PlayerState): boolean => c.roomId === OUTSIDE && !c.spectating;

  /** Nobody would see Koishi coming, and whoever is late for work has no time for this. */
  private residents(): Resident[] {
    return [...this.npcSystem.npcs.values()].filter((n) => this.npcSystem.isFree(n) && n.charId !== "koishi" && !this.commuters.has(n.id));
  }

  private get posts(): ReadonlyArray<{ x: number; y: number }> {
    return [this.world.spawn, ...this.config.fixedNpcs, ...(this.config.transitStops ?? []), ...(this.config.pois ?? []), ...PHYSICAL_CABLE_TOWERS.map((c) => ({ x: c.dropX, y: c.dropY }))];
  }

  private readonly campusField: CampusField = {
    players: () => this.clientList.filter(this.outdoors),
    free: () => this.residents(),
    near: (x, y, r) => [...this.clientList.filter(this.outdoors), ...this.npcSystem.npcs.values()].filter((b) => Math.hypot(b.x - x, b.y - y) <= r && this.victimAt(b.id, OUTSIDE) !== null),
    find: (charId) => this.npcSystem.byChar(charId).find((n) => this.victimAt(n.id, OUTSIDE) !== null) ?? null,
    fetch: (charId) => this.haveOut(charId),
    at: (id) => (this.victimAt(id, OUTSIDE) ? (this.npcSystem.npcs.get(id) ?? this.stateAt(id) ?? null) : null),
    charOf: (id, skin) => this.config.playableSkins[skin ?? this.npcSystem.npcs.get(id)?.skinIdx ?? this.stateAt(id)?.skinIdx ?? -1]?.id ?? "",
    send: (id, x, y, pace) => {
      const npc = this.npcSystem.npcs.get(id);
      if (npc && (this.npcSystem.errands.has(id) || this.npcSystem.isFree(npc)) && !this.commuters.has(id)) this.npcSystem.errand(id, x, y, pace);
    },
    dismiss: (id) => {
      if (!this.commuters.has(id)) this.npcSystem.errands.delete(id);
      const npc = this.npcSystem.npcs.get(id);
      if (npc?.stationary) npc.dir = npc.restDir;
    },
    coax: (id, x, y, pace) => {
      const npc = this.npcSystem.npcs.get(id);
      if (!npc || this.commuters.has(id) || !(this.npcSystem.errands.has(id) || this.npcSystem.canRide(npc))) return false;
      this.npcSystem.errand(id, x, y, pace);
      return true;
    },
    posted: (id) => this.npcSystem.npcs.get(id)?.stationary ?? false,
    rides: (id) => {
      if (this.games.aloof.has(id)) return true;
      const ride = this.npcSystem.npcs.has(id) ? this.npcSystem.rideOf(id) : (this.stateAt(id)?.ride ?? 0);
      return ride > 0 && ride <= Ride.Motorcycle;
    },
    open: (x, y) => this.grid.isWalkable(x, y),
    wet: (x, y) => this.grid.isWater(x, y),
    cover: (tiles, on) => this.grid.cover(tiles, on),
    posts: () => this.posts,
    place: (id, x, y) => {
      if (!this.npcSystem.pickUp(id, WRESTLING, this.grid, true)) return;
      this.npcSystem.carryTo(id, x, y, Dir.Down, this.lastTickAt);
      this.npcSystem.putDown(id, this.grid, this.lastTickAt);
    },
    lift: (id, posted) => this.npcSystem.pickUp(id, WRESTLING, this.grid, posted),
    carry: (id, x, y) => this.npcSystem.carryTo(id, x, y, this.npcSystem.npcs.get(id)?.dir ?? Dir.Down, this.lastTickAt),
    drop: (id) => this.npcSystem.putDown(id, this.grid, this.lastTickAt),
    face: (id, dir) => {
      const npc = this.npcSystem.npcs.get(id);
      if (npc) this.npcSystem.carryTo(id, npc.x, npc.y, dir, this.lastTickAt);
    },
    tell: (ev) => {
      const json = JSON.stringify({ t: "play", ...ev } satisfies ServerJsonMsg);
      if (FAR_KINDS.has(ev.k)) this.broadcastEvent(json);
      else this.queueAoiEvent(OUTSIDE, ev.x, ev.y, json);
    },
    whisper: (id, ev) => void this.stateAt(id)?.events.push(JSON.stringify({ t: "play", ...ev } satisfies ServerJsonMsg)),
  };
  private readonly games = new CampusGames(this.campusField, () => this.season(), () => this.grid, (ev) => this.tellRoom(ROOFTOP, ev));

  /** Where people keep walking. Whoever runs the room may keep it while nobody is here. */
  get trails(): Trails {
    return this.games.trails;
  }

  // ── The bell ──

  /** What time of year it is. Whoever runs the room knows; a room by itself does not. */
  season: () => Season = () => Season.None;
  /** Null until the first look, so that a new room always says it: the last one may have closed in the middle of the holidays. */
  private wasNewYear: boolean | null = null;
  private readonly vigil = new Vigil();
  /** Residents who have come to lend a hand. */
  /** And where each of them has been told to stand. */
  private readonly ringers = new Map<number, { x: number; y: number }>();
  private ringersAt = -Infinity;

  // ── The Netherworld ──

  private readonly nether = new Nether({
    souls: (roomId) => this.soulsIn(roomId),
    tell: (roomId, ev) => this.tellRoom(roomId, ev),
    host: (charId) => this.atHome(HOUSE, charId),
  });

  // ── Eientei ──

  private readonly household = new Household({
    souls: (roomId) => this.soulsIn(roomId),
    tell: (roomId, ev) => this.tellRoom(roomId, ev),
    host: (charId) => this.atHome(GARDEN, charId),
  });

  // ── Yukari's house ──

  private readonly mats = new Mats({
    souls: (roomId) => this.soulsIn(roomId),
    tell: (roomId, ev) => this.tellRoom(roomId, ev),
  });

  // ── The old halls ──

  private roomField(roomId: string): RoomField {
    return {
      souls: () => this.soulsIn(roomId),
      tell: (ev) => this.tellRoom(roomId, ev),
      at: (charId) => this.atHome(roomId, charId),
      open: (x, y) => this.gridFor(roomId).isWalkable(x, y),
      clock: () => (this.nowFn() - this.startTime) / 1000,
    };
  }

  private hallOf(roomId: string): OldHall | undefined {
    return this.halls.find((h) => h.room === roomId);
  }

  private readonly shrine = new Shrine({
    ...this.roomField(HALL),
    patched: (n) => this.broadcastEvent(JSON.stringify({ t: "play", ...thatch(n) } satisfies ServerJsonMsg)),
  });

  /** What was printed last, for whoever comes late. */
  private hung: number[] | null = null;

  private readonly shop = new Bookshop({
    ...this.roomField(SHOP),
    wet: (s, ink, now) => {
      this.games.ink.dip(s, ink, now);
      this.tellRoom(SHOP, { k: "ink", id: s.id, skin: s.skinIdx, x: s.x, y: s.y, a: Wet.Is, to: ink, at: WET_SEC });
    },
    hang: (list) => {
      this.hung = list;
      this.broadcastEvent(JSON.stringify({ t: "play", ...this.hangs(list) } satisfies ServerJsonMsg));
    },
  });

  private hangs(list: number[]): ToyEvent {
    return { k: "hung", id: 0, skin: 0, x: 8, y: -21, list };
  }

  private readonly terakoya = new Terakoya({
    ...this.roomField(CLASSROOM),
    fling: (by) => {
      // Whoever is nearest to the door has not done anything to deserve it
      const { x, y } = WAY[0], near = this.campusField.near(x, y, 13).sort((p, q) => Math.hypot(p.x - x, p.y - y) - Math.hypot(q.x - x, q.y - y))[0];
      this.campusField.tell({ k: "card", id: near?.id ?? 0, skin: by.skinIdx, x, y, tx: near?.x ?? x - 2, ty: near?.y ?? y - 4 });
    },
  });

  private readonly halls: readonly OldHall[] = [
    this.shrine, this.shop, this.terakoya,
    new OneRite(PRESSROOM, "lead", new Composing(this.roomField(PRESSROOM))),
    new OneRite(MEZZANINE, "half", new Halves(this.roomField(MEZZANINE))),
    new OneRite(ROOFTOP, "ahem", this.games.shouts.roof),
    new OneRite(LECTURE, "late", new Lecture(this.roomField(LECTURE))),
    new OneRite(LAB, "heap", new Tidiness(this.roomField(LAB))),
    new OneRite(DINER, "pot", new DarkPot(this.roomField(DINER), (id, ev) => this.campusField.whisper(id, ev))),
    new OneRite(WORKSHOP, "claw", new Crane(this.roomField(WORKSHOP), () => this.config.playableSkins.length)),
    new OneRite(LIBRARY, "choo", new Sneeze(this.roomField(LIBRARY))),
    new OneRite(KOURINDOU, "price", new Auction(this.roomField(KOURINDOU))),
  ];

  // ── The Scarlet Devil Mansion ──

  private readonly mansion = new Mansion({
    souls: (roomId) => this.soulsIn(roomId),
    tell: (roomId, ev) => this.tellRoom(roomId, ev),
    host: (roomId, charId) => this.atHome(roomId, charId),
    open: (roomId, x, y) => this.gridFor(roomId).isWalkable(x, y),
    rooms: INTERIORS.flatMap((d) => (inMansion(d.id) ? [d.id] : [])),
  });

  private tellRoom(roomId: string, ev: ToyEvent): void {
    const json = JSON.stringify({ t: "play", ...ev } satisfies ServerJsonMsg);
    for (const sock of this.roomSockets.get(roomId) ?? []) this.clients.get(sock)?.events.push(json);
  }

  /** Whoever lives there, if they are in. */
  private atHome(roomId: string, charId: string): { x: number; y: number } | null {
    for (const n of this.indoorNpcs.list) if (!n.absent && n.roomId === roomId && n.def.sprite === `characters/${charId}.png`) return n;
    return null;
  }

  private *soulsIn(roomId: string): Generator<PlayerState> {
    for (const sock of this.roomSockets.get(roomId) ?? []) {
      const s = this.clients.get(sock);
      if (s && !s.spectating) yield s;
    }
  }

  /** Until when a lump of mochi is fit to be stuck on anything, by who is holding it. */
  private readonly lumps = new Map<number, number>();
  /** Mochi stuck to something, by whoever stuck it: who or what has the other end. Nobody is on two. */
  private readonly strands = new Map<number, number>();

  /** Nobody is ever stuck to a player who is not holding out a lump of their own. */
  private mochi(state: PlayerState, msg: ToyAsk, now: number): void {
    const a = msg.a;
    const tell = (more: Partial<ToyEvent>, at: { x: number; y: number } = state) =>
      this.queueAoiEvent(OUTSIDE, at.x, at.y, JSON.stringify({ t: "play", k: "mochi", id: state.id, skin: state.skinIdx, x: Math.round(state.x * 10) / 10, y: Math.round(state.y * 10) / 10, ...more } satisfies ServerJsonMsg));
    if (a === Mochi.Off || a === Mochi.Snapped) return this.unstick(state, a);
    if (state.roomId !== OUTSIDE || state.spectating || now - state.lastToyAt < TOY_INTERVAL_MS || this.strandOf(state.id) !== 0) return;
    if (a === Mochi.Lump) {
      if (!nearMortar(state.x, state.y, 4)) return;
      state.lastToyAt = now;
      this.lumps.set(state.id, now + FRESH_MS);
      return tell({ a });
    }
    if (a !== Mochi.Stuck) return;
    const has = (id: number) => now < (this.lumps.get(id) ?? 0);
    const reach = STICK_REACH + 2;
    const near = (p: { x: number; y: number }) => Math.hypot(p.x - state.x, p.y - state.y) <= reach;
    const to = typeof msg.to === "number" ? msg.to | 0 : 0;
    let ends: Partial<ToyEvent>;
    if (to === 0) {
      if (typeof msg.tx !== "number" || typeof msg.ty !== "number" || !has(state.id) || !near({ x: msg.tx, y: msg.ty })) return;
      ends = { tx: Math.round(msg.tx * 10) / 10, ty: Math.round(msg.ty * 10) / 10 };
    } else if (to < 0) {
      const bus = anchorBus(to);
      if (bus < 0 || !has(state.id) || !near(busPlace((now - this.startTime) / 1000, bus))) return;
      ends = { to };
    } else {
      const at = this.victimAt(to, OUTSIDE);
      const player = this.stateAt(to) !== undefined;
      if (!at || to === state.id || !near(at) || !has(player ? to : state.id) || (player && this.strandOf(to) !== 0)) return;
      ends = { to };
      if (player) this.lumps.delete(to);
    }
    state.lastToyAt = now;
    this.lumps.delete(state.id);
    this.strands.set(state.id, to || NO_ID);
    tell({ a, ...ends });
  }

  /** Whose strand somebody is on, or 0. */
  private strandOf(id: number): number {
    if (this.strands.has(id)) return id;
    for (const [by, to] of this.strands) if (to === id) return by;
    return 0;
  }

  /** Either end may let go, at any time. */
  private unstick(state: PlayerState, a: number): void {
    const by = this.strandOf(state.id);
    if (!by && !this.lumps.delete(state.id)) return;
    const to = this.strands.get(by);
    this.strands.delete(by);
    const json = JSON.stringify({ t: "play", k: "mochi", id: state.id, skin: state.skinIdx, x: Math.round(state.x * 10) / 10, y: Math.round(state.y * 10) / 10, a } satisfies ServerJsonMsg);
    this.queueAoiEvent(OUTSIDE, state.x, state.y, json, state.sock);
    state.events.push(json);
    // However far away they have got
    const other = this.stateAt(by === state.id ? (to ?? 0) : by);
    if (other && Math.hypot(other.x - state.x, other.y - state.y) > SNAPS) other.events.push(json);
  }

  private ringBell(state: PlayerState, now: number): void {
    if (state.spectating || state.roomId !== OUTSIDE || Math.hypot(state.x - BELL.x, state.y - BELL.y) > BELL_REACH) return;
    const flags = this.vigil.ring(state.id, now, this.wasNewYear ? (now - this.startTime) / 1000 : null);
    if (flags === null) return;
    if (flags & Peal.Last) this.games.eve.struck = (now - this.startTime) / 1000;
    this.peal(state.id, state.skinIdx, flags);
  }

  private peal(id: number, skin: number, a: number): void {
    this.broadcastEvent(this.bellJson(id, skin, a));
  }

  private bellJson(id: number, skin: number, a: number): string {
    return JSON.stringify({ t: "play", k: "bell", id, skin, ...BELL, a, to: this.vigil.count } satisfies ServerJsonMsg);
  }

  private newYear(): boolean {
    const on = this.season() === Season.NewYear;
    if (on !== this.wasNewYear) hushNights((this.wasNewYear = on));
    return on;
  }

  private tickBell(now: number): void {
    const on = this.newYear();
    const clock = (now - this.startTime) / 1000;
    if (!on || !vigilAt(clock) || this.vigil.done) {
      for (const id of this.ringers.keys()) if (this.isRinger(id)) this.npcSystem.errands.delete(id);
      this.ringers.clear();
      if (!on) return;
    } else if (now - this.ringersAt > 4000) {
      this.ringersAt = now;
      this.callRingers();
    }
    const flags = this.vigil.tick(clock, now);
    if (flags === null) return;
    if (flags & Peal.Last) this.games.eve.struck = clock;
    const near = [...this.ringers.keys()].filter((id) => {
      const n = this.npcSystem.npcs.get(id);
      return n && Math.hypot(n.x - ROPE_END.x, n.y - ROPE_END.y) < 5;
    });
    const by = near.length > 0 ? near[this.vigil.count % near.length]! : 0;
    this.peal(by, this.npcSystem.npcs.get(by)?.skinIdx ?? 0, flags);
  }

  /** Whoever is up and has nothing better to do, in two rows in front of it. */
  private callRingers(): void {
    for (const id of [...this.ringers.keys()]) if (!this.isRinger(id)) this.ringers.delete(id);
    const taken = [...this.ringers.values()], spots = Array.from({ length: RINGERS }, (_, i) => ({ x: ROPE_END.x - 3 + (i % 4) * 2, y: ROPE_END.y - 1 - Math.floor(i / 4) }));
    const left = spots.filter((p) => !taken.some((q) => q.x === p.x && q.y === p.y));
    const free = [...this.npcSystem.npcs.values()].filter((n) => this.npcSystem.isFree(n)).sort((a, b) => Math.hypot(a.x - BELL.x, a.y - BELL.y) - Math.hypot(b.x - BELL.x, b.y - BELL.y));
    for (const n of free.slice(0, left.length)) {
      const at = left.shift()!;
      this.ringers.set(n.id, at);
      this.npcSystem.errand(n.id, at.x, at.y, 3);
    }
  }

  /** Still on our errand, and not on somebody else's. */
  private isRinger(id: number): boolean {
    const at = this.ringers.get(id), e = this.npcSystem.errands.get(id);
    return at !== undefined && e !== undefined && e.x === at.x && e.y === at.y;
  }

  // ── The night that does not end ──

  private readonly longNight = new LongNight();

  private claimHour(state: PlayerState, now: number): void {
    if (state.spectating || state.roomId !== OUTSIDE || now - state.lastToyAt < TOY_INTERVAL_MS) return;
    state.lastToyAt = now;
    const real = this.longNight.claim((now - this.startTime) / 1000, now, state.x, state.y, (x, y) => this.grid.isWalkable(x, y));
    if (real === null) return;
    const json = this.hourJson(state, real ? this.longNight.got : 0);
    if (real) this.broadcastEvent(json);
    else {
      this.queueAoiEvent(OUTSIDE, state.x, state.y, json, state.sock);
      state.events.push(json);
    }
  }

  private hourJson(by: { id: number; skinIdx: number; x: number; y: number }, a: number): string {
    return JSON.stringify({ t: "play", k: "hour", id: by.id, skin: by.skinIdx, x: Math.round(by.x), y: Math.round(by.y), a, to: this.longNight.night } satisfies ServerJsonMsg);
  }

  // ── Things that are not as still as they look ──

  private readonly benchLeft = new Map<number, number>();
  private readonly laps = new Map<number, Gallop>();
  /** Whose jizo, which, and until when. */
  private readonly jizo = new Map<number, { i: number; until: number }>();

  private benchPose(i: number): BenchPose | null {
    const at = this.benchLeft.get(i);
    if (at === undefined) return null;
    let lap = this.laps.get(i);
    if (!lap) this.laps.set(i, (lap = gallopOf(i, (x, y) => this.grid.isWalkable(x, y))));
    return benchAt(lap, (this.nowFn() - at) / 1000);
  }

  private onBench(id: number, x: number, y: number, reach: number): boolean {
    const p = this.benchPose(benchOf(id));
    return p !== null && Math.hypot(p.x - x, p.y - y) < reach;
  }

  /** It has been sat on for long enough, says whoever is sitting on it. */
  private bolt(state: PlayerState, now: number): void {
    const i = BENCHES.findIndex((b) => Math.hypot(b.x - state.x, b.y - state.y) < 1);
    if (i < 0 || state.spectating || state.roomId !== OUTSIDE || (state.flags & FLAG_SITTING) === 0 || now - (this.benchLeft.get(i) ?? -Infinity) < BENCH_REST_MS) return;
    this.benchLeft.set(i, now);
    this.broadcastEvent(this.benchJson(i, now));
  }

  private benchJson(i: number, at: number): string {
    return JSON.stringify({ t: "play", k: "bench", id: 0, skin: 0, ...BENCHES[i]!, a: i, at: (at - this.startTime) / 1000 } satisfies ServerJsonMsg);
  }

  /** A dumpling for the jizo, or enough of its company. */
  private offer(state: PlayerState, on: boolean, now: number): void {
    if (!on) return this.jizoHome(state.id);
    if (state.spectating || state.roomId !== OUTSIDE || this.jizo.has(state.id)) return;
    const i = JIZO.findIndex((j) => Math.hypot(j.x - state.x, j.y - state.y) <= JIZO_REACH);
    if (i < 0) return;
    for (const j of this.jizo.values()) if (j.i === i) return;
    this.jizo.set(state.id, { i, until: now + JIZO_MS });
    this.broadcastEvent(this.jizoJson(state.id, i, true));
  }

  private jizoHome(id: number): void {
    const j = this.jizo.get(id);
    if (!j) return;
    this.jizo.delete(id);
    this.broadcastEvent(this.jizoJson(id, j.i, false));
  }

  private jizoJson(id: number, i: number, on: boolean): string {
    return JSON.stringify({ t: "play", k: "jizo", id, skin: 0, ...JIZO[i]!, a: on ? i + 1 : 0 } satisfies ServerJsonMsg);
  }

  /** Something is missing from its place, and that is so for everybody. */
  private broadcastEvent(json: string): void {
    for (const c of this.clientList) c.events.push(json);
  }

  private ropeAt = -Infinity;
  private readonly pokedAt = new Map<number, number>();

  /** Somebody could not leave it alone. */
  private pullRope(state: PlayerState, now: number): void {
    if (state.spectating || state.roomId !== OUTSIDE || now - this.ropeAt < ROPE_REST_MS || Math.hypot(state.x - ROPE.x, state.y - ROPE.y) > REACH) return;
    this.ropeAt = now;
    const near = (b: SpudBody | null) => b !== null && b.id !== state.id && Math.hypot(b.x - ROPE.x, b.y - ROPE.y) < BASIN_RANGE;
    const others: number[] = [];
    for (const c of this.clientList) if (near(this.bodyOf(c.id)) && c.ride === Ride.Foot) others.push(c.id);
    for (const n of this.npcSystem.npcs.values()) if (near(this.bodyOf(n.id)) && !this.npcSystem.carried.has(n.id)) others.push(n.id);
    const to = unlucky(state.id, others, Math.random);
    const at = this.bodyOf(to)!;
    this.tellGame("basin", 0, state.id, to, at.x, at.y);
  }

  /** A finger on the tiny campus is a finger on the large one. */
  private poke(state: PlayerState, msg: ToyAsk, now: number): void {
    if (state.spectating || state.roomId !== OUTSIDE || now - (this.pokedAt.get(state.id) ?? -Infinity) < POKE_REST_MS || Math.hypot(state.x - TABLE.x, state.y - TABLE.y) > REACH) return;
    const { tx, ty } = msg;
    if (typeof tx !== "number" || typeof ty !== "number" || !Number.isFinite(tx) || !Number.isFinite(ty)) return;
    const { originX, originY, width, height } = this.grid;
    if (tx < originX || ty < originY || tx > originX + width - 1 || ty > originY + height - 1) return;
    if (this.pokedAt.size > 256) this.pokedAt.clear();
    this.pokedAt.set(state.id, now);
    const self = Math.hypot(tx - state.x, ty - state.y) < FINGER_SELF;
    const q = (n: number) => Math.round(n * 10) / 10;
    const ev: ToyEvent = { k: "poke", id: state.id, skin: state.skinIdx, x: q(self ? state.x : tx), y: q(self ? state.y : ty), to: self ? state.id : 0 };
    const json = JSON.stringify({ t: "play", ...ev } satisfies ServerJsonMsg);
    this.queueAoiEvent(OUTSIDE, ev.x, ev.y, json, state.sock);
    // Whoever did it hears of it wherever it was
    state.events.push(json);
  }

  /** What a referee has to say, to everybody within sight. */
  private tellGame(k: "sumo" | "spud" | "basin", a: number, id: number, to: number, x: number, y: number, at?: number): void {
    const q = (n: number) => Math.round(n * 10) / 10;
    const skin = this.npcSystem.npcs.get(id)?.skinIdx ?? this.stateAt(id)?.skinIdx ?? 0;
    const ev: ToyEvent = { k, id, skin, x: q(x), y: q(y), a, to };
    if (at !== undefined) ev.at = q(at);
    this.queueAoiEvent(OUTSIDE, x, y, JSON.stringify({ t: "play", ...ev } satisfies ServerJsonMsg));
  }

  private readonly commuters = new Commuters(this.npcSystem, {
    say: (id, text) => {
      const n = this.npcSystem.npcs.get(id);
      if (n) this.onNpcPeerChat(id, n.name, text, n.x, n.y);
    },
    crash: (id, x, y) => this.queueAoiEvent(OUTSIDE, x, y, JSON.stringify({ t: "play", k: "crash", id, skin: 0, x, y } satisfies ServerJsonMsg)),
  });

  private readonly seekSeen = new Map<number, Hider>();
  private readonly seek = new HideSeek({
    players: () => {
      const now = this.lastTickAt;
      const out: Hider[] = [];
      for (const c of this.clientList) {
        if (c.spectating || c.roomId !== OUTSIDE) continue;
        let h = this.seekSeen.get(c.id);
        if (!h) this.seekSeen.set(c.id, (h = { id: c.id, x: c.x, y: c.y, disguised: false, movedAt: 0 }));
        if (Math.abs(h.x - c.x) + Math.abs(h.y - c.y) > 0.02) h.movedAt = now;
        h.x = c.x;
        h.y = c.y;
        h.disguised = c.skinIdx >= DISGUISE_BASE;
        out.push(h);
      }
      return out;
    },
    seekerAt: (id) => this.victimAt(id, OUTSIDE),
    send: (id, x, y) => this.npcSystem.errand(id, Math.round(x), Math.round(y), 3),
    dismiss: (id) => this.npcSystem.errands.delete(id),
    tell: (phase, seeker, x, y) => {
      const q = (n: number) => Math.round(n * 10) / 10;
      const json = JSON.stringify({ t: "play", k: "seek", id: seeker, skin: this.npcSystem.npcs.get(seeker)?.skinIdx ?? 0, x: q(x), y: q(y), a: phase } satisfies ServerJsonMsg);
      for (const c of this.clientList) {
        if (c.roomId === OUTSIDE && (c.id === seeker || this.seek.hiding.has(c.id) || Math.hypot(c.x - x, c.y - y) < SEEK_RANGE + 8)) c.events.push(json);
      }
    },
    tag: (seeker, victim, x, y) => {
      const json = JSON.stringify({ t: "play", k: "tag", id: seeker, skin: 0, x, y, to: victim } satisfies ServerJsonMsg);
      const v = this.stateAt(victim);
      v?.events.push(json);
      this.queueAoiEvent(OUTSIDE, x, y, json, v?.sock);
    },
  });

  /** Chen seeks if she is about; otherwise whoever is nearest and has nothing on. */
  private startSeek(state: PlayerState, myself: boolean, now: number): void {
    if (myself) {
      this.seek.start(state.id, false, now, state.x, state.y);
      return;
    }
    let best: number | null = null;
    let bestD = 90;
    for (const n of this.npcSystem.npcs.values()) {
      // Nobody would see Koishi coming
      if (!this.npcSystem.isFree(n) || n.charId === "koishi") continue;
      const d = Math.hypot(n.x - state.x, n.y - state.y) - (n.charId === "chen" ? 25 : 0);
      if (d >= bestD) continue;
      best = n.id;
      bestD = d;
    }
    if (best !== null) this.seek.start(best, true, now, state.x, state.y);
    // Everybody has a class, a bus or a conversation. Say so, to whoever asked
    else state.events.push(JSON.stringify({ t: "play", k: "seek", id: 0, skin: 0, x: state.x, y: state.y, a: Seek.Off } satisfies ServerJsonMsg));
  }

  /** One pitfall each, by who dug it. */
  private readonly traps = new Map<number, { x: number; y: number; until: number }>();

  /** Nobody should fall into anything on their way out of a door, off a bus or into the world. */
  private mayDig(x: number, y: number): boolean {
    const near = (p: { x: number; y: number }, d: number) => Math.hypot(p.x - x, p.y - y) < d;
    if (!this.grid.isWalkable(x, y) || near(this.world.spawn, 5)) return false;
    if (INTERIOR_DOORS.some((d) => near(d.returnDoor, 3)) || BUS_STOPS.some((s) => near(s, 3))) return false;
    if (this.config.fixedNpcs.some((n) => near(n, 2))) return false;
    for (const t of this.traps.values()) if (near(t, 2)) return false;
    return true;
  }

  /** Has anybody just put a foot in one? The digger never does. */
  private springTraps(now: number): void {
    for (const [owner, trap] of this.traps) {
      if (now >= trap.until) {
        this.traps.delete(owner);
        continue;
      }
      let victim = 0;
      let skin = 0;
      for (const c of this.clientList) {
        if (c.id !== owner && !c.spectating && c.roomId === OUTSIDE && c.cellX === trap.x && c.cellY === trap.y && (c.flags & FLAG_SITTING) === 0) {
          victim = c.id;
          skin = c.skinIdx;
          break;
        }
      }
      if (!victim) {
        for (const n of this.npcSystem.npcs.values()) {
          if (n.absent || n.busState === "riding" || n.cableState === "riding") continue;
          if (Math.round(n.x) === trap.x && Math.round(n.y) === trap.y) {
            victim = n.id;
            skin = n.skinIdx;
            break;
          }
        }
      }
      if (!victim) continue;
      this.traps.delete(owner);
      const json = JSON.stringify({ t: "play", k: "fell", id: victim, skin, x: trap.x, y: trap.y, to: owner } satisfies ServerJsonMsg);
      const digger = this.stateAt(owner);
      this.queueAoiEvent(OUTSIDE, trap.x, trap.y, json, digger?.sock);
      // Wherever they are by now, the digger hears about it
      digger?.events.push(json);
    }
  }

  private readonly giant = new GiantPump();

  /** Somebody leans on Hisoutensoku's pump. Near it everybody hears the strokes; when it wakes, the whole campus does. */
  private pump(state: PlayerState, now: number): void {
    if (state.roomId !== OUTSIDE || Math.hypot(state.x - GIANT_AT.x, state.y - GIANT_AT.y) > PUMP_REACH) return;
    if (!this.giant.stroke((now - this.startTime) / 1000)) return;
    const json = this.giantJson(state);
    if (this.giant.pumps === 0) this.broadcastJson(JSON.parse(json) as ServerJsonMsg);
    else {
      this.queueAoiEvent(OUTSIDE, GIANT_AT.x, GIANT_AT.y, json, state.sock);
      state.events.push(json);
    }
  }

  private giantJson(by: { id: number; skinIdx: number }): string {
    const { pumps, trips, wokeAt } = this.giant;
    return JSON.stringify({ t: "play", k: "giant", id: by.id, skin: by.skinIdx, ...GIANT_AT, a: pumps, to: trips, at: Math.round(wokeAt * 100) / 100 } satisfies ServerJsonMsg);
  }

  private readonly booedAt = new Map<number, number>();

  /** Is there still somebody to hold on to? */
  private towed(state: PlayerState): boolean {
    if (state.hitch === TRAIN_ID) return onTrain((this.nowFn() - this.startTime) / 1000, state.x, state.y, 5);
    if (state.hitch === GIANT_ID) return onGiant(this.giant.since((this.nowFn() - this.startTime) / 1000), state.x, state.y, 6);
    if (benchOf(state.hitch) >= 0) return this.onBench(state.hitch, state.x, state.y, 6);
    const crowd = this.games.carrier(state.hitch);
    if (crowd) return crowd.carries(state);
    const by = state.hitch ? this.stateAt(state.hitch) : undefined;
    return Boolean(by && by.roomId === OUTSIDE && !by.spectating && by.ride !== 0 && Math.hypot(by.x - state.x, by.y - state.y) <= TOW_REACH);
  }

  /** Taking hold of a ride, or letting go. Always the passenger's own doing. */
  private hitch(state: PlayerState, msg: ToyAsk, now: number): true {
    const on = msg.a !== 0;
    if (now - state.lastHitchAt < (on && !isCarrier(msg.to ?? 0) ? 300 : 60) || state.spectating) return true;
    state.lastHitchAt = now;
    if (msg.a === 3) {
      this.load(state, typeof msg.to === "number" ? msg.to | 0 : 0, now);
      return true;
    }
    const to = on && typeof msg.to === "number" ? msg.to | 0 : 0;
    if (!on && state.hitch === 0) return true;
    if (!on) this.games.carrier(state.hitch)?.left(state.id);
    if (to === TRAIN_ID) {
      if (state.roomId !== OUTSIDE || !onTrain((now - this.startTime) / 1000, state.x, state.y, state.hitch === to ? 6 : 3)) return true;
    } else if (benchOf(to) >= 0) {
      if (state.roomId !== OUTSIDE || !this.onBench(to, state.x, state.y, state.hitch === to ? 6 : 3)) return true;
    } else if (isCarrier(to)) {
      if (state.roomId !== OUTSIDE || !this.games.carrier(to)?.carries(state)) return true;
    } else if (to === GIANT_ID) {
      if (state.roomId !== OUTSIDE || !onGiant(this.giant.since((now - this.startTime) / 1000), state.x, state.y, state.hitch === to ? 6 : 3)) return true;
    } else if (on) {
      const by = this.stateAt(to);
      if (!by || by === state || by.roomId !== OUTSIDE || state.roomId !== OUTSIDE || by.spectating || by.ride === 0) return true;
      if (Math.hypot(by.x - state.x, by.y - state.y) > (state.hitch === to ? TOW_REACH : 5)) return true;
      // Nobody may end up behind themselves
      for (let up: PlayerState | undefined = by, n = 0; up && up.ride === Ride.Tow && up.hitch !== 0; up = this.stateAt(up.hitch)) if (up.hitch === state.id || ++n > 64) return true;
    }
    const ev: ToyEvent = { k: "hitch", id: state.id, skin: state.skinIdx, x: Math.round(state.x * 10) / 10, y: Math.round(state.y * 10) / 10, a: !on ? 0 : state.hitch === to ? 2 : 1, to: on ? to : state.hitch };
    state.hitch = to;
    this.queueAoiEvent(OUTSIDE, state.x, state.y, JSON.stringify({ t: "play", ...ev } satisfies ServerJsonMsg), state.sock);
    return true;
  }

  /** A resident into the barrow, or (`id` 0) everybody out of it. */
  private load(state: PlayerState, id: number, now: number): void {
    const { carried, npcs } = this.npcSystem;
    if (id === 0) {
      for (const [n, by] of [...carried]) if (by === state.id) this.unload(n, now);
      return;
    }
    const npc = npcs.get(id);
    let n = 0;
    for (const by of carried.values()) if (by === state.id) n++;
    if (!npc || state.ride !== Ride.Barrow || n >= LOAD_MAX || Math.hypot(npc.x - state.x, npc.y - state.y) > 3.5) return;
    if (this.npcSystem.pickUp(id, state.id, this.grid)) this.tellHitch(npc, 1, state.id);
  }

  private unload(id: number, now: number): void {
    this.npcSystem.putDown(id, this.grid, now);
    this.tellHitch(this.npcSystem.npcs.get(id)!, 0, 0);
  }

  private tellHitch(npc: { id: number; skinIdx: number; x: number; y: number }, a: number, to: number): void {
    this.queueAoiEvent(OUTSIDE, npc.x, npc.y, JSON.stringify({ t: "play", k: "hitch", id: npc.id, skin: npc.skinIdx, x: Math.round(npc.x * 10) / 10, y: Math.round(npc.y * 10) / 10, a, to } satisfies ServerJsonMsg));
  }

  private carriedToldAt = 0;

  private carryResidents(now: number): void {
    const { carried, npcs } = this.npcSystem;
    if (carried.size === 0) return;
    const tell = now - this.carriedToldAt > 4000;
    if (tell) this.carriedToldAt = now;
    for (const [id, by] of [...carried]) {
      if (by === WRESTLING) continue;
      const state = this.stateAt(by);
      if (!state || state.spectating || state.roomId !== OUTSIDE || state.ride !== Ride.Barrow) {
        this.unload(id, now);
        continue;
      }
      this.npcSystem.carryTo(id, state.x, state.y, state.dir, now);
      if (tell) this.tellHitch(npcs.get(id)!, 2, by);
    }
  }

  private victimAt(id: number, roomId: string): { x: number; y: number } | null {
    const indoor = this.indoorNpcs.npcs.get(id);
    if (indoor) return indoor.absent || indoor.roomId !== roomId ? null : indoor;
    const npc = this.npcSystem.npcs.get(id);
    if (npc) return roomId !== OUTSIDE || npc.absent || npc.busState === "riding" || npc.cableState === "riding" ? null : npc;
    const player = this.stateAt(id);
    return player && player.roomId === roomId && !player.spectating ? player : null;
  }

  private broadcastMeta(state: PlayerState): void {
    this.queueAoiEvent(state.roomId, state.x, state.y, this.metaJsonOf(state), state.sock);
  }

  broadcastJson(msg: ServerJsonMsg, except?: RoomSocket): void {
    const str = JSON.stringify(msg);
    const list = this.clientList;
    for (let i = 0, len = list.length; i < len; i++) {
      const sock = list[i].sock;
      if (sock !== except) sock.sendText(str);
    }
  }

  tick(dtOverride?: number, nowOverride?: number): void {
    const now = nowOverride ?? this.nowFn();
    const dt = dtOverride ?? Math.min(0.1, (now - this.lastTick) / 1000);
    this.lastTick = now;

    if (this.clients.size === 0) return;
    const tickStart = performance.now();

    if (now - this.lastIdleCheck > 15000) {
      this.lastIdleCheck = now;
      const list = this.clientList;
      for (let i = list.length - 1; i >= 0; i--) {
        const c = list[i];
        if (now - c.lastActiveAt > this.idleTimeoutMs) c.sock.close(CLOSE_IDLE, "idle");
      }
    }

    // Flush coalesced appearance updates only when any are actually pending
    if (this.pendingMetaCount > 0) {
      const list = this.clientList;
      for (let i = 0, len = list.length; i < len; i++) {
        const c = list[i];
        if (c.metaBroadcastPending && now - c.lastMetaAt >= 300) {
          c.lastMetaAt = now;
          c.metaBroadcastPending = false;
          this.pendingMetaCount = Math.max(0, this.pendingMetaCount - 1);
          this.broadcastMeta(c);
        }
      }
    }

    if (this.roomStatePending.size > 0) {
      for (const roomId of this.roomStatePending) {
        if (now - (this.roomStateLastAt.get(roomId) ?? -Infinity) >= ROOM_STATE_MIN_INTERVAL_MS) {
          this.sendRoomState(roomId, now);
        }
      }
    }

    // Throttled channel population broadcast (replaces per-join/leave O(N) broadcasts)
    if (this.activeHumanCount !== this.lastOnlineSent && now - this.lastOnlineAt >= ONLINE_BROADCAST_MS) {
      this.lastOnlineAt = now;
      this.lastOnlineSent = this.activeHumanCount;
      const onlineJson = `{"t":"online","n":${this.activeHumanCount}}`;
      const list = this.clientList;
      for (let i = 0, len = list.length; i < len; i++) list[i].events.push(onlineJson);
    }

    const serverMs = now - this.startTime;
    this.updatePresence(now);
    this.carryResidents(now);
    this.commuters.tick(campusDay(serverMs / 1000), campusMinute(serverMs / 1000), now, this.grid);
    this.npcSystem.tick(dt, now, this.grid, this.onNpcPeerChat, serverMs);
    if (this.traps.size > 0) this.springTraps(now);
    this.lastTickAt = now;
    if (this.seek.busy) this.seek.tick(now);
    this.sumo.tick(now, dt);
    this.potato.tick(now);
    this.tickBell(now);
    this.nether.tick(dt, now);
    this.mansion.tick((now - this.startTime) / 1000);
    this.household.tick(dt, (now - this.startTime) / 1000, now);
    this.mats.tick(now);
    for (const h of this.halls) h.tick(dt, now);
    this.spring.tick((now - this.startTime) / 1000, now);
    this.games.tick(dt, (now - this.startTime) / 1000, now);
    for (const [id, j] of this.jizo) if (now >= j.until || !this.stateAt(id)) this.jizoHome(id);
    if (this.indoorNpcs.list.length > 0) this.indoorNpcs.tick(dt, now, this.indoorHooks);

    // Encode each dirty entity ONCE per tick into the shared staging table (also marks dirty cells)
    const dirtyEpoch = this.flushDirtyStaging();
    const tickNo = this.tickNo;
    const farDiv = this.farUpdateDivisor;
    const unwatch = this.unwatchScratch;
    const store = this.store;
    const nearby = this.ensureNearbyCap();
    const maxEntries = this.maxSnapshotEntities;
    const dirtyStamp = store.poseDirtyStamp;
    const dirtyLen = dirtyStamp.length;
    const poseActive = store.poseActive;
    const poseX = store.poseX;
    const poseY = store.poseY;

    const list = this.clientList;
    let skipped = 0;
    for (let ci = 0, cLen = list.length; ci < cLen; ci++) {
      const c = list[ci];
      if (c.roomResyncDue && now - c.lastRoomResyncAt >= ROOM_RESYNC_MIN_MS) this.resyncRoom(c, now);
      const cx = c.x;
      const cy = c.y;
      const room = this.rooms[c.roomIdx] ?? this.rooms[OUTSIDE_IDX];
      const farTick = farDiv <= 1 || (tickNo + c.id) % farDiv === 0;
      const defPrev = c.deferred;
      const leaveRx = c.aoiRx + AOI_HYSTERESIS;
      const leaveRy = c.aoiRy + AOI_HYSTERESIS;
      const acx = this.aoiCenterX(c);
      const acy = this.aoiCenterY(c);

      // Idle skip: client didn't move, has no backlog, and nothing changed in the cells/room it can see
      if (
        !c.resync &&
        defPrev.length === 0 &&
        !(farTick && c.farPending.length > 0) &&
        cx === c.lastAoiX &&
        cy === c.lastAoiY &&
        !this.areaDirty(acx + room.offX, acy + room.offY, leaveRx, leaveRy)
      ) {
        if (c.events.length > 0) {
          this.beginFrame();
          this.flushFrame(c, serverMs);
        }
        skipped++;
        continue;
      }
      c.lastAoiX = cx;
      c.lastAoiY = cy;

      const n = this.queryRoomNearby(c, nearby);
      const watchPrev = this.watchPrevStamp;
      const watchNext = this.watchNextStamp;
      const sentStamp = this.sentStamp;
      const prevWatched = c.watched;
      const prevLen = c.watchedLen;
      const needWatchedCap = n + prevLen;
      if (needWatchedCap > c.nextWatched.length) {
        let cap = c.nextWatched.length;
        while (cap < needWatchedCap) cap <<= 1;
        c.nextWatched = new Uint16Array(cap);
      }
      const nextWatched = c.nextWatched;
      let nextLen = 0;
      const cand = this.ensureCandCap(needWatchedCap);
      let m = 0;

      if (this.watchEpoch >= 0x7ffffff0) {
        watchPrev.fill(0);
        watchNext.fill(0);
        sentStamp.fill(0);
        this.watchEpoch = 1;
      }
      const stamp = ++this.watchEpoch;
      const resyncing = c.resync;
      if (resyncing) {
        // A frame was dropped: treat every visible entity as newly watched (entries + metas re-sent,
        // budgeted), while the prevWatched pass below still emits unwatch for departed ones
        c.resync = false;
        if (c.sentMetaKeys) c.sentMetaKeys.fill(0);
        c.sentMetaCount = 0;
      } else {
        for (let i = 0; i < prevLen; i++) watchPrev[prevWatched[i]] = stamp;
      }

      const selfId = c.id;
      // 1. Mark the AOI set; collect newly watched & dirty entities as send candidates
      for (let i = 0; i < n; i++) {
        const id = nearby[i];
        if (id === selfId) continue;
        watchNext[id] = stamp;
        nextWatched[nextLen++] = id;
        if (watchPrev[id] !== stamp) {
          cand[m++] = id;
          if (id >= FIRST_PLAYER_ID) {
            const other = this.stateAt(id);
            if (other) this.pushMetaOnce(c, other);
          }
        } else if (id < dirtyLen && dirtyStamp[id] === dirtyEpoch) {
          cand[m++] = id;
        }
      }

      // 2. Previously watched entities outside the AOI: keep within the +2 hysteresis band, else unwatch
      unwatch.length = 0;
      for (let i = 0; i < prevLen; i++) {
        const prevId = prevWatched[i];
        if (watchNext[prevId] === stamp) continue;
        if (!poseActive[prevId]) {
          // Entity disconnected or was removed
          unwatch.push(prevId);
          continue;
        }
        if (this.roomIdxById[prevId] !== c.roomIdx) {
          // Moved to another room (players) — entities never share coordinates across rooms
          unwatch.push(prevId);
          continue;
        }
        if (Math.abs(poseX[prevId] - acx) <= leaveRx && Math.abs(poseY[prevId] - acy) <= leaveRy) {
          watchNext[prevId] = stamp;
          nextWatched[nextLen++] = prevId;
          if (resyncing || (prevId < dirtyLen && dirtyStamp[prevId] === dirtyEpoch)) cand[m++] = prevId;
        } else {
          unwatch.push(prevId);
        }
      }

      this.ensureTxCapacity(maxEntries);
      this.beginFrame();
      const defNext = c.deferredNext;
      defNext.length = 0;

      // 3. Crowd backlog first (fairness): budget-deferred entities, then due margin-band refreshes
      for (let i = 0, len = defPrev.length; i < len; i++) {
        const id = defPrev[i];
        if (watchNext[id] !== stamp || sentStamp[id] === stamp) continue;
        if (this.txCount < maxEntries) {
          if (this.pushEntry(id)) sentStamp[id] = stamp;
        } else {
          defNext.push(id);
        }
      }
      const farPending = c.farPending;
      if (farTick && farPending.length > 0) {
        for (let i = 0, len = farPending.length; i < len; i++) {
          const id = farPending[i];
          if (watchNext[id] !== stamp || sentStamp[id] === stamp) continue;
          if (this.txCount < maxEntries) {
            if (this.pushEntry(id)) sentStamp[id] = stamp;
          } else {
            defNext.push(id);
          }
        }
        farPending.length = 0;
      }

      // 4. New & dirty candidates (rotating start for fairness under the per-tick budget)
      if (m > 0) {
        const tiered = farDiv > 1 && !farTick;
        const nearRx = c.nearRx;
        const nearRy = c.nearRy;
        const startIdx = c.scanCursor % m;
        let budgetHit = false;
        let visited = 0;
        for (let k = 0; k < m; k++) {
          const id = cand[startIdx + k < m ? startIdx + k : startIdx + k - m];
          if (sentStamp[id] === stamp) continue;
          // Off-screen margin band refreshes at 1/farDiv rate (new entities always appear immediately)
          if (
            tiered &&
            watchPrev[id] === stamp &&
            (Math.abs(poseX[id] - acx) > nearRx || Math.abs(poseY[id] - acy) > nearRy)
          ) {
            farPending.push(id);
            continue;
          }
          if (this.txCount < maxEntries) {
            if (this.pushEntry(id)) sentStamp[id] = stamp;
            visited = k + 1;
          } else {
            defNext.push(id);
            budgetHit = true;
          }
        }
        if (budgetHit) c.scanCursor = (startIdx + visited) % m;
      }

      // Swap watched & deferred double-buffers (zero array allocation)
      c.watched = nextWatched;
      c.watchedLen = nextLen;
      c.nextWatched = prevWatched;
      c.deferred = defNext;
      c.deferredNext = defPrev;

      if (unwatch.length > 0) c.events.push(`{"t":"unwatch","ids":[${unwatch.join(",")}]}`);
      this.flushFrame(c, serverMs);
    }
    this.tickNo = tickNo + 1;
    const st = this.stats;
    st.ticks++;
    st.skippedClients += skipped;
    st.processedClients += list.length - skipped;
    st.lastTickMs = performance.now() - tickStart;
    if (st.lastTickMs > st.maxTickMs) st.maxTickMs = st.lastTickMs;
  }
}
