/**
 * Spawn-inspired lightweight ECS store:
 *  - Strict separation of plain typed component data from behavior functions
 *  - Single-source-of-truth SoA TypedArray storage for high-frequency `pose` updates
 *    (generic `get`/`set`/`entries` for `"pose"` transparently read/write the same SoA arrays)
 *  - Per-entity dirty tracking & zero-allocation dirty pose queue
 *  - In-place live schema migration (`migrateSchema`) preserving existing entity values
 *  - Cooperative gas-metered behavior runner (`runGasMetered`) preventing runaway live scripts
 */

export type FieldType = "f32" | "i32" | "u16" | "u8" | "bool" | "str";
export type ComponentSchema = Record<string, FieldType>;
export type ComponentRow = Record<string, number | boolean | string>;

const MAX_ENTITY_ID = 65536;
const INITIAL_POSE_CAP = 8192; // Starts at ~144 KB instead of 1.18 MB per DO; grows lazily up to 65536

function isBuiltinPoseSchema(schema: ComponentSchema): boolean {
  const keys = Object.keys(schema);
  return (
    keys.length === 5 &&
    schema.x === "f32" &&
    schema.y === "f32" &&
    schema.dir === "u8" &&
    schema.flags === "u8" &&
    schema.skinIdx === "u8"
  );
}

function defaultFor(t: FieldType): number | boolean | string {
  if (t === "bool") return false;
  if (t === "str") return "";
  return 0;
}

function coerce(val: unknown, t: FieldType): number | boolean | string {
  if (t === "bool") return Boolean(val);
  if (t === "str") return val == null ? "" : String(val);
  const n = Number(val ?? 0);
  if (!Number.isFinite(n)) return 0;
  if (t === "u8") return Math.max(0, Math.min(255, Math.round(n)));
  if (t === "u16") return Math.max(0, Math.min(65535, Math.round(n)));
  if (t === "i32") return n | 0;
  return n; // f32
}

interface ComponentTable {
  name: string;
  bit: number;
  schema: ComponentSchema;
  rows: Map<number, ComponentRow>;
}

export class WorldStore {
  private tables = new Map<string, ComponentTable>();
  private dirtyBits = new Map<number, number>();
  private nextBit = 0;

  // Lazy-growing SoA TypedArray storage for entity poses (indexed by u16 entity ID)
  poseActive = new Uint8Array(INITIAL_POSE_CAP);
  poseX = new Float32Array(INITIAL_POSE_CAP);
  poseY = new Float32Array(INITIAL_POSE_CAP);
  poseDir = new Uint8Array(INITIAL_POSE_CAP);
  poseFlags = new Uint8Array(INITIAL_POSE_CAP);
  poseSkin = new Uint8Array(INITIAL_POSE_CAP);
  private poseCap = INITIAL_POSE_CAP;
  private poseIds = new Set<number>();
  private poseUsesSoa = false;

  // Zero-allocation dirty pose queue + per-tick stamp deduplication
  // (spatial dirtiness is tracked per 16x16 cell by TownRoomEngine, which knows each entity's room)
  poseDirtyStamp = new Uint32Array(INITIAL_POSE_CAP);
  private poseDirtyEpoch = 1;
  private poseDirtyList = new Uint16Array(INITIAL_POSE_CAP);
  private poseDirtyCount = 0;
  private readonly dirtyResult = {
    ids: this.poseDirtyList,
    count: 0,
    epoch: 0,
  };

  private ensurePoseCap(id: number): void {
    if (id < this.poseCap) return;
    let nextCap = this.poseCap;
    while (nextCap <= id && nextCap < MAX_ENTITY_ID) nextCap = Math.min(MAX_ENTITY_ID, nextCap * 2);
    const growU8 = (src: Uint8Array) => { const d = new Uint8Array(nextCap); d.set(src); return d; };
    const growF32 = (src: Float32Array) => { const d = new Float32Array(nextCap); d.set(src); return d; };
    const growU16 = (src: Uint16Array) => { const d = new Uint16Array(nextCap); d.set(src); return d; };
    const growU32 = (src: Uint32Array) => { const d = new Uint32Array(nextCap); d.set(src); return d; };
    this.poseActive = growU8(this.poseActive);
    this.poseX = growF32(this.poseX);
    this.poseY = growF32(this.poseY);
    this.poseDir = growU8(this.poseDir);
    this.poseFlags = growU8(this.poseFlags);
    this.poseSkin = growU8(this.poseSkin);
    this.poseDirtyStamp = growU32(this.poseDirtyStamp);
    this.poseDirtyList = growU16(this.poseDirtyList);
    this.poseCap = nextCap;
  }

  defineComponent(name: string, schema: ComponentSchema): void {
    if (this.tables.has(name)) {
      this.migrateSchema(name, schema);
      return;
    }
    if (name === "pose" && isBuiltinPoseSchema(schema)) {
      this.poseUsesSoa = true;
    }
    this.tables.set(name, {
      name,
      bit: 1 << this.nextBit++,
      schema: { ...schema },
      rows: new Map(),
    });
  }

  /**
   * Spawn-style in-place live schema migration:
   * Adds new fields with defaults, coerces widened/changed types, drops removed fields,
   * and preserves all existing live entity data without resetting the room.
   */
  migrateSchema(name: string, nextSchema: ComponentSchema): number {
    const tbl = this.tables.get(name);
    if (!tbl) {
      this.defineComponent(name, nextSchema);
      return 0;
    }
    if (name === "pose" && this.poseUsesSoa) {
      for (const id of this.poseIds) {
        tbl.rows.set(id, {
          x: this.poseX[id],
          y: this.poseY[id],
          dir: this.poseDir[id],
          flags: this.poseFlags[id],
          skinIdx: this.poseSkin[id],
        });
      }
      this.poseUsesSoa = isBuiltinPoseSchema(nextSchema);
    }
    let migrated = 0;
    for (const [id, oldRow] of tbl.rows) {
      const nextRow: ComponentRow = {};
      for (const [field, ftype] of Object.entries(nextSchema)) {
        nextRow[field] = field in oldRow ? coerce(oldRow[field], ftype) : defaultFor(ftype);
      }
      tbl.rows.set(id, nextRow);
      this.markDirty(id, tbl.bit);
      migrated++;
    }
    tbl.schema = { ...nextSchema };
    return migrated;
  }

  /** Zero-allocation fast path for high-frequency pose updates (players & NPCs). */
  setPose(id: number, x: number, y: number, dir: number, flags: number, skinIdx: number): void {
    if (id < 0 || id >= MAX_ENTITY_ID) return;
    this.ensurePoseCap(id);
    const fx = Math.fround(x);
    const fy = Math.fround(y);
    // Direction, ride and trick share the byte
    const d = dir & 255;
    const f = flags & 255;
    const s = skinIdx & 255;
    const wasActive = this.poseActive[id] !== 0;
    const oldX = this.poseX[id];
    const oldY = this.poseY[id];
    if (
      wasActive &&
      oldX === fx &&
      oldY === fy &&
      this.poseDir[id] === d &&
      this.poseFlags[id] === f &&
      this.poseSkin[id] === s
    ) {
      return;
    }
    if (!wasActive) {
      this.poseActive[id] = 1;
      this.poseIds.add(id);
    }
    this.poseX[id] = fx;
    this.poseY[id] = fy;
    this.poseDir[id] = d;
    this.poseFlags[id] = f;
    this.poseSkin[id] = s;
    this.markPoseDirty(id);
  }

  setPoseSkin(id: number, skinIdx: number): void {
    if (id < 0 || id >= this.poseCap || this.poseActive[id] === 0) return;
    const s = skinIdx & 255;
    if (this.poseSkin[id] === s) return;
    this.poseSkin[id] = s;
    this.markPoseDirty(id);
  }

  /** Consume all entity IDs whose SoA pose changed since the last tick (zero allocations). */
  consumeDirtyPoseIds(): { ids: Uint16Array; count: number; epoch: number } {
    const count = this.poseDirtyCount;
    const epoch = this.poseDirtyEpoch;
    this.poseDirtyCount = 0;
    this.poseDirtyEpoch++;
    if (this.poseDirtyEpoch >= 0xfffffff0) {
      this.poseDirtyStamp.fill(0);
      this.poseDirtyEpoch = 1;
    }
    this.dirtyResult.ids = this.poseDirtyList;
    this.dirtyResult.count = count;
    this.dirtyResult.epoch = epoch;
    return this.dirtyResult;
  }

  /** Check whether `id` was marked pose-dirty in the consumed `epoch`. */
  isPoseDirtyInEpoch(id: number, epoch: number): boolean {
    return id >= 0 && id < this.poseCap && this.poseDirtyStamp[id] === epoch;
  }

  set(id: number, comp: string, patch: Partial<ComponentRow>): void {
    const tbl = this.tables.get(comp);
    if (!tbl) throw new Error(`Unknown component: ${comp}`);
    if (comp === "pose" && this.poseUsesSoa && id >= 0 && id < MAX_ENTITY_ID) {
      const active = id < this.poseCap && this.poseActive[id] !== 0;
      const nx = patch.x !== undefined ? Number(coerce(patch.x, "f32")) : active ? this.poseX[id] : 0;
      const ny = patch.y !== undefined ? Number(coerce(patch.y, "f32")) : active ? this.poseY[id] : 0;
      const nd = patch.dir !== undefined ? Number(coerce(patch.dir, "u8")) : active ? this.poseDir[id] : 0;
      const nf = patch.flags !== undefined ? Number(coerce(patch.flags, "u8")) : active ? this.poseFlags[id] : 0;
      const ns = patch.skinIdx !== undefined ? Number(coerce(patch.skinIdx, "u8")) : active ? this.poseSkin[id] : 0;
      this.setPose(id, nx, ny, nd, nf, ns);
      this.markDirty(id, tbl.bit);
      return;
    }
    let row = tbl.rows.get(id);
    if (!row) {
      row = {};
      for (const [f, ft] of Object.entries(tbl.schema)) row[f] = defaultFor(ft);
      tbl.rows.set(id, row);
    }
    let changed = false;
    for (const [k, v] of Object.entries(patch)) {
      const ft = tbl.schema[k];
      if (!ft) continue;
      const cv = coerce(v, ft);
      if (row[k] !== cv) {
        row[k] = cv;
        changed = true;
      }
    }
    if (changed) this.markDirty(id, tbl.bit);
  }

  get<T extends ComponentRow = ComponentRow>(id: number, comp: string): T | undefined {
    if (comp === "pose" && this.poseUsesSoa && id >= 0 && id < MAX_ENTITY_ID) {
      if (id >= this.poseCap || this.poseActive[id] === 0) return undefined;
      return {
        x: this.poseX[id],
        y: this.poseY[id],
        dir: this.poseDir[id],
        flags: this.poseFlags[id],
        skinIdx: this.poseSkin[id],
      } as unknown as T;
    }
    return this.tables.get(comp)?.rows.get(id) as T | undefined;
  }

  removeEntity(id: number): void {
    for (const tbl of this.tables.values()) tbl.rows.delete(id);
    this.dirtyBits.delete(id);
    if (id >= 0 && id < this.poseCap && this.poseActive[id] !== 0) {
      this.poseActive[id] = 0;
      this.poseIds.delete(id);
    }
  }

  entries(comp: string): IterableIterator<[number, ComponentRow]> {
    if (comp === "pose" && this.poseUsesSoa) {
      const snap = new Map<number, ComponentRow>();
      for (const id of this.poseIds) {
        snap.set(id, {
          x: this.poseX[id],
          y: this.poseY[id],
          dir: this.poseDir[id],
          flags: this.poseFlags[id],
          skinIdx: this.poseSkin[id],
        });
      }
      return snap.entries();
    }
    const tbl = this.tables.get(comp);
    return tbl ? tbl.rows.entries() : new Map<number, ComponentRow>().entries();
  }

  consumeDirty(): Map<number, number> {
    const snap = new Map(this.dirtyBits);
    this.dirtyBits.clear();
    return snap;
  }

  private markPoseDirty(id: number): void {
    if (this.poseDirtyStamp[id] !== this.poseDirtyEpoch) {
      this.poseDirtyStamp[id] = this.poseDirtyEpoch;
      this.poseDirtyList[this.poseDirtyCount++] = id;
    }
  }

  private markDirty(id: number, bit: number): void {
    this.dirtyBits.set(id, (this.dirtyBits.get(id) ?? 0) | bit);
  }
}

/**
 * Cooperative gas-metered behavior runner (inspired by Spawn's `--__.n > 0 || __.c()`).
 * Prevents a live-edited behavior or infinite loop from hanging the server tick or browser tab.
 */
export interface GasContext {
  stepsLeft: number;
  step(): void;
}

export class GasExhaustedError extends Error {
  constructor(label: string) {
    super(`Behavior '${label}' exceeded gas budget`);
  }
}

export function runGasMetered(
  label: string,
  budgetSteps: number,
  maxMs: number,
  fn: (gas: GasContext) => void
): { ok: boolean; error?: string } {
  const deadline = performance.now() + maxMs;
  const gas: GasContext = {
    stepsLeft: budgetSteps,
    step() {
      if (--this.stepsLeft <= 0 || ((this.stepsLeft & 255) === 0 && performance.now() > deadline)) {
        throw new GasExhaustedError(label);
      }
    },
  };
  try {
    fn(gas);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
}
