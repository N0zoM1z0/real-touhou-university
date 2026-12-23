/**
 * Living Gensokyo Ambient Critters & Micro-Life Engine (`critters.ts`).
 *
 * Brings all districts of Real Touhou University to life at 60 FPS with zero per-frame
 * heap allocations, strict viewport culling, and full Sakuya Time Stop freeze support:
 *   1. Hopping White Lunar Rabbits in the Bamboo Forest (dart away playfully when approached)
 *   2. Swimming Misty Lake Koi Fish + Wakasagihime Mermaid Ripples + Kappa Submarine Periscope
 *   3. Hovering Miniature Shanghai & Hourai Dolls patrolling Alice's Dollhouse (`-34, -2`)
 *   4. Drifting Pale-Blue Myon (Half-Phantom) Spirits orbiting Saigyou Sakura Gazebo (`-17, -11`)
 *   5. High-Altitude Tengu Crow Shadows & feathers gliding across Youkai Mountain (`16..46, 6..26`)
 */
import { DOLL_SAYS, drawDoll } from "./dolls";
import type { TownGrid } from "../shared/grid";
import { getTileCode, type TileMapData } from "../shared/tiles";
import type { ViewRect } from "./interiorart/types";

const TS = 32;

export const ALICE_DOLLHOUSE_TILE = { x: -34, y: -2 } as const;
export const SAIGYOU_GAZEBO_TILE = { x: -17, y: -11 } as const;

export const RABBIT_HOMES: ReadonlyArray<{ x: number; y: number }> = [
  { x: 19, y: -20 },
  { x: 25, y: -18 },
  { x: 30, y: -24 },
  { x: 33, y: -18 },
  { x: 27, y: -22 },
  { x: 32, y: -23 },
  { x: 39, y: -16 },
];

export const KOI_HOMES: ReadonlyArray<{ x: number; y: number; rx: number; ry: number; color: string; accent: string }> = [
  { x: -19, y: 0, rx: 2.2, ry: 1.4, color: "#ef4444", accent: "#fef2f2" },
  { x: -13, y: 1, rx: 2.6, ry: 1.6, color: "#f59e0b", accent: "#fef9c3" },
  { x: -8, y: -1, rx: 2.1, ry: 1.2, color: "#f8fafc", accent: "#dc2626" },
  { x: -15, y: -2, rx: 2.4, ry: 1.1, color: "#fb923c", accent: "#1c1917" },
  { x: -11, y: 5, rx: 2.0, ry: 1.5, color: "#ef4444", accent: "#fef2f2" },
  { x: -10, y: 8, rx: 2.2, ry: 1.2, color: "#facc15", accent: "#ffffff" },
  { x: -22.2, y: 5, rx: 0.72, ry: 2.1, color: "#f8fafc", accent: "#ef4444" },
  { x: -12, y: 3, rx: 2.4, ry: 1.2, color: "#fb923c", accent: "#fef3c7" },
];

export const LAKE_EVENT_SPOTS: ReadonlyArray<{ x: number; y: number }> = [
  { x: -13, y: 5 },
  { x: -14, y: 0 },
  { x: -11, y: 1 },
  { x: -12, y: 7 },
  { x: -18, y: -1 },
];

interface LunarRabbit {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  facingX: number;
  hopping: boolean;
  hopAge: number;
  hopDur: number;
  idleLeft: number;
  fleeHopsLeft: number;
  strollHopsLeft: number;
  scaredUntil: number;
  alertUntil: number;
  earPhase: number;
}

interface LakeKoi {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  heading: number;
  phase: number;
  speed: number;
  rx: number;
  ry: number;
  color: string;
  accent: string;
  dartUntil: number;
}

interface LakeCameo {
  kind: "wakasagi" | "periscope";
  active: boolean;
  x: number;
  y: number;
  age: number;
  dur: number;
  nextAt: number;
  spotIdx: number;
}

interface PatrolDoll {
  name: "Shanghai" | "Hourai";
  x: number;
  y: number;
  phase: number;
  radiusX: number;
  radiusY: number;
  speed: number;
  bobZ: number;
  /** Along the ground, in tiles a second. */
  vx: number;
  pace: number;
  saluting: boolean;
  sparkleTimer: number;
}

interface MyonSpirit {
  x: number;
  y: number;
  angle: number;
  radius: number;
  speed: number;
  alt: number;
  phase: number;
  size: number;
}

interface TenguCrow {
  x: number;
  y: number;
  vx: number;
  vy: number;
  flapPhase: number;
  scale: number;
}

interface MicroMote {
  active: boolean;
  px: number;
  py: number;
  vx: number;
  vy: number;
  age: number;
  maxAge: number;
  color: string;
  size: number;
}

const MAX_MOTES = 40;

// Pre-baked 16-bit pixel-art Lunar Rabbit sprite sheet (4 frames x 2 facing rows, 16x18px each!)
// Frames: 0 = calm idle sit, 1 = ear-perk/sniff idle, 2 = mid-hop leap, 3 = soft landing crouch
const RABBIT_W = 16;
const RABBIT_H = 18;
const RABBIT_PALETTE: Record<string, string> = {
  ".": "",
  "o": "#473c54", // soft warm-plum 16-bit outline
  "w": "#fffdf7", // warm cream-white fur
  "s": "#dce5f2", // gentle cool-lavender belly shading
  "p": "#f9a8d4", // sakura-pink inner ear
  "c": "#fbcfe8", // rosy cheek blush
  "r": "#be123c", // ruby Touhou rabbit eye
  "h": "#ffffff", // bright eye highlight / fluffy tail highlight
};

const RABBIT_FRAMES: ReadonlyArray<ReadonlyArray<string>> = [
  // Frame 0: Calm plump sitting Lunar Rabbit (facing right)
  [
    ".........oo.....",
    "........owpo....",
    "........owpooo..",
    "........owowpo..",
    ".........oowpo..",
    "........oowwo...",
    ".......owwwwwho.",
    "......owwwwwrwo.",
    ".....owwwwwwcwo.",
    "...ooowwwwwwwo..",
    "..owhwwwwwwwo...",
    ".owhwwwwwwwso...",
    ".owwwwwwwwwso...",
    "..oowwwsssswo...",
    "...owwsssswwo...",
    "...oowwooowwo...",
    "....ooo...oo....",
    "................",
  ],
  // Frame 1: Perked ears + gentle sniff (facing right)
  [
    "........oo..oo..",
    ".......owpoowpo.",
    ".......owpoowpo.",
    "........owpowpo.",
    "........oowwwo..",
    "........owwwwo..",
    ".......owwwwwho.",
    "......owwwwwrwo.",
    ".....owwwwwwcwo.",
    "...ooowwwwwwwo..",
    "..owhwwwwwwwo...",
    ".owhwwwwwwwso...",
    ".owwwwwwwwwso...",
    "..oowwwsssswo...",
    "...owwsssswwo...",
    "...oowwooowwo...",
    "....ooo...oo....",
    "................",
  ],
  // Frame 2: Nimble mid-hop stretched leap (ears swept back, paws tucked!)
  [
    "................",
    "......ooo.......",
    ".....owppoo.....",
    "......oowppoo...",
    "........oowwo...",
    "........owwwwho.",
    ".......owwwwrwo.",
    ".....oowwwwwcwo.",
    "...oowwwwwwwwo..",
    "..owhwwwwwwwso..",
    ".owhwwwwwwwsso..",
    "..oowwwwwwsswo..",
    "...owwsssswwo...",
    "..owwo...owwo...",
    "..ooo.....oo....",
    "................",
    "................",
    "................",
  ],
  // Frame 3: Soft crouched landing / takeoff anticipation (paws planted cleanly on row 16!)
  [
    "................",
    "................",
    "................",
    "........oo..oo..",
    ".......owpoowpo.",
    "........owpowpo.",
    "........oowwwo..",
    ".......owwwwwho.",
    "......owwwwwrwo.",
    "....oowwwwwwcwo.",
    "..oowwwwwwwwwo..",
    ".owhwwwwwwwwso..",
    ".owhwwwwwwwsso..",
    "..oowwwwsssswo..",
    "..owwsssssswwo..",
    "..ooowwooowwoo..",
    "....ooo...ooo...",
    "................",
  ],
];

let rabbitSheetCache: HTMLCanvasElement | null = null;

export function getRabbitSheet(): HTMLCanvasElement | null {
  if (rabbitSheetCache) return rabbitSheetCache;
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas");
  c.width = RABBIT_W * 4;
  c.height = RABBIT_H * 2; // Row 0 = right-facing, Row 1 = left-facing
  const gctx = c.getContext("2d");
  if (!gctx) return null;

  for (let f = 0; f < RABBIT_FRAMES.length; f++) {
    const rows = RABBIT_FRAMES[f]!;
    const fx = f * RABBIT_W;
    for (let y = 0; y < rows.length; y++) {
      const line = rows[y]!;
      for (let x = 0; x < line.length; x++) {
        const col = RABBIT_PALETTE[line[x]!];
        if (!col) continue;
        gctx.fillStyle = col;
        // Row 0: facing right
        gctx.fillRect(fx + x, y, 1, 1);
        // Row 1: mirrored cleanly facing left
        gctx.fillRect(fx + (RABBIT_W - 1 - x), RABBIT_H + y, 1, 1);
      }
    }
  }
  rabbitSheetCache = c;
  return c;
}

function isOpenLake(tileData: TileMapData | null, gx: number, gy: number): boolean {
  if (!tileData) return true;
  return getTileCode(tileData, Math.round(gx), Math.round(gy)) === "W";
}

function snapWalkableNear(grid: TownGrid | null, gx: number, gy: number): { x: number; y: number } {
  if (!grid) return { x: gx, y: gy };
  if (grid.isWalkable(gx, gy)) return { x: gx, y: gy };
  for (let r = 1; r <= 4; r++) {
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
        if (grid.isWalkable(gx + dx, gy + dy)) return { x: gx + dx, y: gy + dy };
      }
    }
  }
  return { x: gx, y: gy };
}

export class AmbientCrittersController {
  readonly rabbits: LunarRabbit[] = [];
  readonly koi: LakeKoi[] = [];
  readonly dolls: PatrolDoll[] = [];
  private dollsSawAt = -Infinity;
  private dollsMetAt = -Infinity;
  readonly myons: MyonSpirit[] = [];
  readonly crows: TenguCrow[] = [];
  readonly wakasagi: LakeCameo;
  readonly periscope: LakeCameo;
  private readonly motes: MicroMote[] = [];
  private moteCursor = 0;
  private initializedGrid = false;
  private simTime = 0;

  constructor() {
    for (let i = 0; i < RABBIT_HOMES.length; i++) {
      const h = RABBIT_HOMES[i]!;
      this.rabbits.push({
        homeX: h.x,
        homeY: h.y,
        x: h.x,
        y: h.y,
        fromX: h.x,
        fromY: h.y,
        toX: h.x,
        toY: h.y,
        facingX: i % 2 === 0 ? 1 : -1,
        hopping: false,
        hopAge: 0,
        hopDur: 0.42,
        idleLeft: 0.9 + (i % 4) * 0.75,
        fleeHopsLeft: 0,
        strollHopsLeft: 0,
        scaredUntil: 0,
        alertUntil: 0,
        earPhase: i * 1.37,
      });
    }

    for (let i = 0; i < KOI_HOMES.length; i++) {
      const k = KOI_HOMES[i]!;
      this.koi.push({
        homeX: k.x,
        homeY: k.y,
        x: k.x,
        y: k.y,
        heading: i * 0.9,
        phase: i * 1.15,
        speed: 0.48 + (i % 3) * 0.14,
        rx: k.rx,
        ry: k.ry,
        color: k.color,
        accent: k.accent,
        dartUntil: 0,
      });
    }

    this.wakasagi = {
      kind: "wakasagi",
      active: false,
      x: LAKE_EVENT_SPOTS[0]!.x,
      y: LAKE_EVENT_SPOTS[0]!.y,
      age: 0,
      dur: 3.4,
      nextAt: 4.5,
      spotIdx: 0,
    };

    this.periscope = {
      kind: "periscope",
      active: false,
      x: LAKE_EVENT_SPOTS[1]!.x,
      y: LAKE_EVENT_SPOTS[1]!.y,
      age: 0,
      dur: 4.4,
      nextAt: 9.5,
      spotIdx: 1,
    };

    this.dolls.push(
      {
        name: "Shanghai",
        x: ALICE_DOLLHOUSE_TILE.x + 2.4,
        y: ALICE_DOLLHOUSE_TILE.y - 1.2,
        phase: 0,
        radiusX: 2.9,
        radiusY: 1.15,
        speed: 0.62,
        bobZ: 10,
        vx: 0,
        pace: 1,
        saluting: false,
        sparkleTimer: 0.25,
      },
      {
        name: "Hourai",
        x: ALICE_DOLLHOUSE_TILE.x - 2.4,
        y: ALICE_DOLLHOUSE_TILE.y - 1.2,
        phase: Math.PI,
        radiusX: 2.6,
        radiusY: 1.15,
        speed: -0.54,
        bobZ: 12,
        vx: 0,
        pace: 1,
        saluting: false,
        sparkleTimer: 0.55,
      },
    );

    for (let i = 0; i < 4; i++) {
      this.myons.push({
        x: SAIGYOU_GAZEBO_TILE.x,
        y: SAIGYOU_GAZEBO_TILE.y,
        angle: (i / 4) * Math.PI * 2,
        radius: 2.1 + (i % 2) * 1.15,
        speed: (i % 2 === 0 ? 1 : -1) * (0.42 + i * 0.06),
        alt: 12 + (i % 3) * 5,
        phase: i * 1.7,
        size: 4.6 + (i % 2) * 1.1,
      });
    }

    const crowSeeds: Array<{ x: number; y: number; vx: number; vy: number; sc: number }> = [
      { x: 20, y: 23, vx: 2.1, vy: -0.75, sc: 1.05 },
      { x: 42, y: 18, vx: -2.4, vy: 0.6, sc: 0.9 },
      { x: 32, y: 9, vx: 1.7, vy: 1.1, sc: 1.15 },
      { x: 26, y: 14, vx: -1.9, vy: -0.85, sc: 0.85 },
    ];
    for (let i = 0; i < crowSeeds.length; i++) {
      const s = crowSeeds[i]!;
      this.crows.push({
        x: s.x,
        y: s.y,
        vx: s.vx,
        vy: s.vy,
        flapPhase: i * 1.6,
        scale: s.sc,
      });
    }

    for (let i = 0; i < MAX_MOTES; i++) {
      this.motes.push({
        active: false,
        px: 0,
        py: 0,
        vx: 0,
        vy: 0,
        age: 0,
        maxAge: 0.8,
        color: "#ffffff",
        size: 2,
      });
    }
  }

  private spawnMote(px: number, py: number, vx: number, vy: number, color: string, maxAge = 0.65, size = 2): void {
    const m = this.motes[this.moteCursor]!;
    this.moteCursor = (this.moteCursor + 1) % MAX_MOTES;
    m.active = true;
    m.px = px;
    m.py = py;
    m.vx = vx;
    m.vy = vy;
    m.age = 0;
    m.maxAge = maxAge;
    m.color = color;
    m.size = size;
  }

  private ensureValidSpawns(grid: TownGrid | null): void {
    if (this.initializedGrid || !grid) return;
    this.initializedGrid = true;
    for (let i = 0; i < this.rabbits.length; i++) {
      const r = this.rabbits[i]!;
      const ok = snapWalkableNear(grid, r.homeX, r.homeY);
      r.homeX = ok.x;
      r.homeY = ok.y;
      r.x = ok.x;
      r.y = ok.y;
      r.fromX = ok.x;
      r.fromY = ok.y;
      r.toX = ok.x;
      r.toY = ok.y;
    }
  }

  private canRabbitHopTo(r: LunarRabbit, cx: number, cy: number, grid: TownGrid | null): boolean {
    if (!grid) return true;
    const rx = Math.round(cx);
    const ry = Math.round(cy);
    const sx = Math.round(r.x);
    const sy = Math.round(r.y);
    if (!grid.isWalkable(rx, ry)) return false;
    const mx = Math.round((r.x + cx) * 0.5);
    const my = Math.round((r.y + cy) * 0.5);
    if (!grid.isWalkable(mx, my)) return false;
    // Prevent diagonal corner-cutting between two blocked tiles
    if (rx !== sx && ry !== sy && (!grid.isWalkable(rx, sy) || !grid.isWalkable(sx, ry))) return false;
    return true;
  }

  private launchRabbitShortFleeHop(
    r: LunarRabbit,
    dxP: number,
    dyP: number,
    playerX: number,
    playerY: number,
    grid: TownGrid | null,
  ): boolean {
    const awayAngle = Math.atan2(dyP, dxP);
    let bestX = r.x;
    let bestY = r.y;
    let bestScore = -999;
    // Short, natural 0.65..0.95 tile bunny hop away from player
    for (let step = 0; step < 9; step++) {
      const ang = awayAngle + (step - 4) * 0.34;
      const d = 0.7 + (step % 2) * 0.22;
      const cx = r.x + Math.cos(ang) * d;
      const cy = r.y + Math.sin(ang) * d;
      if (!this.canRabbitHopTo(r, cx, cy, grid)) continue;
      if (Math.hypot(cx - r.homeX, cy - r.homeY) > 6.5) continue;
      const sc = Math.hypot(cx - playerX, cy - playerY);
      if (sc > bestScore) {
        bestScore = sc;
        bestX = cx;
        bestY = cy;
      }
    }
    // 360° corner-escape fallback (respecting home clearing leash so rabbits never get herded out of Bamboo Forest!)
    if (bestX === r.x && bestY === r.y) {
      for (let step = 0; step < 12; step++) {
        const ang = (step / 12) * Math.PI * 2;
        const cx = r.x + Math.cos(ang) * 0.78;
        const cy = r.y + Math.sin(ang) * 0.78;
        if (!this.canRabbitHopTo(r, cx, cy, grid)) continue;
        if (Math.hypot(cx - r.homeX, cy - r.homeY) > 6.8) continue;
        const sc = Math.hypot(cx - playerX, cy - playerY);
        if (sc > bestScore) {
          bestScore = sc;
          bestX = cx;
          bestY = cy;
        }
      }
    }
    if (bestX === r.x && bestY === r.y) return false;
    r.fromX = r.x;
    r.fromY = r.y;
    r.toX = bestX;
    r.toY = bestY;
    r.facingX = bestX >= r.x ? 1 : -1;
    r.hopping = true;
    r.hopAge = 0;
    r.hopDur = 0.3;
    if (grid) {
      const px = (r.x + 0.5 - grid.originX) * TS;
      const py = (grid.originY + grid.height - 1 - r.y + 0.5) * TS;
      this.spawnMote(px, py + 4, -r.facingX * 10, -8, "#e7e5e4", 0.4, 2);
    }
    return true;
  }

  /** Something went by underneath. */
  jolt(x: number, y: number): void {
    for (const r of this.rabbits) {
      if (r.hopping || Math.abs(r.x - x) > 0.9 || Math.abs(r.y - y) > 0.9) continue;
      r.fromX = r.toX = r.x;
      r.fromY = r.toY = r.y;
      r.hopping = true;
      r.hopAge = 0;
      r.hopDur = 0.5;
      r.alertUntil = this.simTime + 1.2;
    }
  }

  /** Advance all 5 living micro-life layers cleanly. Pass `dt = 0` when Sakuya Time Stop is active! */
  tick(
    dt: number,
    grid: TownGrid | null,
    tileData: TileMapData | null,
    playerX: number,
    playerY: number,
    playerActive: boolean,
  ): void {
    this.ensureValidSpawns(grid);
    if (dt <= 0) return;
    this.simTime += dt;
    const t = this.simTime;

    // 1. Bamboo Forest Lunar Rabbits — natural short bouncy hops (zero giant teleports!)
    for (let i = 0; i < this.rabbits.length; i++) {
      const r = this.rabbits[i]!;
      const dxP = r.x - playerX;
      const dyP = r.y - playerY;
      const distP = playerActive ? Math.hypot(dxP, dyP) : 99;

      if (r.hopping) {
        r.hopAge += dt;
        const u = Math.min(1, r.hopAge / r.hopDur);
        // Smooth ease-in-out curve blended with linear so every hop feels springy and organic
        const smooth = u * u * (3 - 2 * u);
        const p = u * 0.35 + smooth * 0.65;
        r.x = r.fromX + (r.toX - r.fromX) * p;
        r.y = r.fromY + (r.toY - r.fromY) * p;
        if (u >= 1) {
          r.hopping = false;
          r.x = r.toX;
          r.y = r.toY;
          if (r.fleeHopsLeft > 0) {
            r.idleLeft = 0.07; // brief springy crouch between chained flee hops
          } else if (r.strollHopsLeft > 0) {
            r.idleLeft = 0.16; // gentle pause between cozy stroll hops
          } else {
            r.idleLeft = 1.8 + ((i * 37 + Math.floor(t * 7)) % 24) * 0.12;
          }
        }
      } else {
        // Start a playful 3-hop flee chain when player walks close!
        if (distP < 3.1 && r.fleeHopsLeft === 0 && t >= r.scaredUntil) {
          r.fleeHopsLeft = 3;
          r.strollHopsLeft = 0;
          r.scaredUntil = t + 2.2;
          r.alertUntil = t + 0.95;
          r.idleLeft = 0;
        }

        r.idleLeft -= dt;
        if (r.idleLeft > 0) continue;

        if (r.fleeHopsLeft > 0) {
          r.fleeHopsLeft--;
          if (this.launchRabbitShortFleeHop(r, dxP, dyP, playerX, playerY, grid)) continue;
          r.fleeHopsLeft = 0;
        }

        // Cozy short idle hop (0.55..0.92 tiles, gently drifting near home clearing)
        if (r.strollHopsLeft <= 0) {
          r.strollHopsLeft = ((i + Math.floor(t)) % 3 === 0) ? 2 : 1;
        }
        r.strollHopsLeft--;
        const pullHome = Math.hypot(r.homeX - r.x, r.homeY - r.y) > 2.6;
        const baseAng = pullHome
          ? Math.atan2(r.homeY - r.y, r.homeX - r.x)
          : ((i * 2.31 + t * 1.47) % (Math.PI * 2));
        let hopped = false;
        for (let attempt = 0; attempt < 3; attempt++) {
          const ang = baseAng + (attempt === 0 ? 0 : attempt === 1 ? 0.65 : -0.65);
          const stepDist = 0.58 + ((i + attempt + Math.floor(t * 2)) % 3) * 0.16;
          const cx = r.x + Math.cos(ang) * stepDist;
          const cy = r.y + Math.sin(ang) * stepDist;
          const safeFromPlayer = !playerActive || Math.hypot(cx - playerX, cy - playerY) >= Math.min(distP, 3.2);
          if (safeFromPlayer && this.canRabbitHopTo(r, cx, cy, grid)) {
            r.fromX = r.x;
            r.fromY = r.y;
            r.toX = cx;
            r.toY = cy;
            r.facingX = cx >= r.x ? 1 : -1;
            r.hopping = true;
            r.hopAge = 0;
            r.hopDur = 0.42;
            hopped = true;
            break;
          }
        }
        if (!hopped) {
          r.strollHopsLeft = 0;
          r.idleLeft = 1.1;
        }
      }
    }

    // 2. Swimming Misty Lake Koi Fish
    for (let i = 0; i < this.koi.length; i++) {
      const k = this.koi[i]!;
      const spdMult = t < k.dartUntil ? 2.1 : 1.0;
      k.phase += dt * k.speed * spdMult;
      const targetX = k.homeX + Math.cos(k.phase) * k.rx;
      const targetY = k.homeY + Math.sin(k.phase * 1.35) * k.ry;

      // Gently scatter if a Lotus Rowboat or lakeside visitor approaches close!
      if (playerActive && t >= k.dartUntil) {
        const dp = Math.hypot(k.x - playerX, k.y - playerY);
        if (dp < 2.6) {
          k.dartUntil = t + 1.2;
        }
      }

      if (isOpenLake(tileData, targetX, targetY)) {
        const dx = targetX - k.x;
        const dy = targetY - k.y;
        const step = Math.min(1, dt * (t < k.dartUntil ? 4.2 : 2.2));
        k.x += dx * step;
        k.y += dy * step;
        if (Math.hypot(dx, dy) > 0.02) {
          k.heading = Math.atan2(-dy, dx);
        }
      }
    }

    // 2b. Periodic Wakasagihime Mermaid Ripples & Nitori's Kappa Periscope (never overlap same tile!)
    this.tickLakeCameo(this.wakasagi, this.periscope, dt, t, tileData, 8.5, 13.5);
    this.tickLakeCameo(this.periscope, this.wakasagi, dt, t, tileData, 11.5, 17.5);

    // 3. Shanghai & Hourai Dolls patrolling Alice's Dollhouse front garden (shadows stay clear of wall!)
    const nearAlice = playerActive && Math.hypot(playerX - ALICE_DOLLHOUSE_TILE.x, playerY - (ALICE_DOLLHOUSE_TILE.y - 1.2)) < 4.5;
    // A curtsey for whoever has just come, and then back to work
    if (nearAlice) {
      if (t - this.dollsSawAt > 8) this.dollsMetAt = t;
      this.dollsSawAt = t;
    }
    const greeting = nearAlice && t - this.dollsMetAt < 5.2;
    for (let i = 0; i < this.dolls.length; i++) {
      const d = this.dolls[i]!;
      const pace = greeting ? 0 : 1;
      d.pace += (pace - d.pace) * Math.min(1, dt * 5);
      d.phase += dt * d.speed * d.pace;
      d.vx = -Math.sin(d.phase) * d.radiusX * d.speed * d.pace;
      d.x = ALICE_DOLLHOUSE_TILE.x + Math.cos(d.phase) * d.radiusX;
      d.y = ALICE_DOLLHOUSE_TILE.y - 1.2 + Math.sin(d.phase * 2) * d.radiusY * 0.55;
      d.bobZ = 8 + Math.sin(t * 2.4 + i * 2.1) * 2.6;
      d.saluting = greeting;
      d.sparkleTimer -= dt;
      if (d.sparkleTimer <= 0) {
        d.sparkleTimer = 0.45 + i * 0.14;
        if (grid) {
          const px = (d.x + 0.5 - grid.originX) * TS;
          const py = (grid.originY + grid.height - 1 - d.y + 0.5) * TS - d.bobZ;
          this.spawnMote(px, py + 4, (i === 0 ? -6 : 6), -8, i === 0 ? "#93c5fd" : "#fda4af", 0.65, 2);
        }
      }
    }

    // 4. Drifting Myon Half-Phantom Spirits orbiting Saigyou Sakura Gazebo
    for (let i = 0; i < this.myons.length; i++) {
      const m = this.myons[i]!;
      m.angle += dt * m.speed;
      m.x = SAIGYOU_GAZEBO_TILE.x + Math.cos(m.angle) * m.radius;
      m.y = SAIGYOU_GAZEBO_TILE.y + Math.sin(m.angle) * (m.radius * 0.72);
    }

    // 5. High-Altitude Tengu Crow Shadows gliding strictly inside Youkai Mountain bounds (`x: 16..45, y: 6..25`)
    for (let i = 0; i < this.crows.length; i++) {
      const c = this.crows[i]!;
      c.x += c.vx * dt;
      c.y += c.vy * dt;
      c.flapPhase += dt * 6.5;
      if (c.x > 45.5) c.x = 16.5;
      else if (c.x < 16) c.x = 45;
      if (c.y > 25.5) c.y = 6.5;
      else if (c.y < 6) c.y = 25;
    }

    // Update tiny ambient motes (rabbit hop dust & doll pixie sparkles)
    for (let i = 0; i < MAX_MOTES; i++) {
      const m = this.motes[i]!;
      if (!m.active) continue;
      m.age += dt;
      if (m.age >= m.maxAge) {
        m.active = false;
        continue;
      }
      m.px += m.vx * dt;
      m.py += m.vy * dt;
    }
  }

  private tickLakeCameo(
    cameo: LakeCameo,
    other: LakeCameo,
    dt: number,
    t: number,
    tileData: TileMapData | null,
    minGap: number,
    maxGap: number,
  ): void {
    if (cameo.active) {
      cameo.age += dt;
      if (cameo.age >= cameo.dur) {
        cameo.active = false;
        cameo.nextAt = t + minGap + ((cameo.spotIdx * 3.1 + t) % (maxGap - minGap));
      }
    } else if (t >= cameo.nextAt) {
      for (let tries = 0; tries < LAKE_EVENT_SPOTS.length; tries++) {
        cameo.spotIdx = (cameo.spotIdx + 1) % LAKE_EVENT_SPOTS.length;
        const spot = LAKE_EVENT_SPOTS[cameo.spotIdx]!;
        if (other.active && other.x === spot.x && other.y === spot.y) continue;
        if (isOpenLake(tileData, spot.x, spot.y)) {
          cameo.x = spot.x;
          cameo.y = spot.y;
          cameo.age = 0;
          cameo.active = true;
          return;
        }
      }
      cameo.nextAt = t + 2;
    }
  }

  /** Report active rare cameos (Periscope, Wakasagihime) first for Bunbunmaru headline priority! */
  describeRareCameosInBounds(minX: number, maxX: number, minY: number, maxY: number): string[] {
    const hits: string[] = [];
    if (this.periscope.active && this.periscope.x >= minX && this.periscope.x <= maxX && this.periscope.y >= minY && this.periscope.y <= maxY) {
      hits.push("Nitori's Kappa Submarine Periscope");
    }
    if (this.wakasagi.active && this.wakasagi.x >= minX && this.wakasagi.x <= maxX && this.wakasagi.y >= minY && this.wakasagi.y <= maxY) {
      hits.push("Wakasagihime's Misty Lake Ripples");
    }
    return hits;
  }

  /** Report any living critters currently framed inside a world tile rectangle (for Bunbunmaru Camera!). */
  /** Read-only snapshot of living ambient critters for the 3D HD-2D renderer (`fx3d.ts`). */
  get3DState() {
    return {
      rabbits: this.rabbits,
      kois: this.koi,
      wakasagi: this.wakasagi,
      periscope: this.periscope,
      dolls: this.dolls,
      myons: this.myons,
      crows: this.crows,
    };
  }

  describeInBounds(minX: number, maxX: number, minY: number, maxY: number): string[] {
    const hits = this.describeRareCameosInBounds(minX, maxX, minY, maxY);
    if (this.dolls.some((d) => d.x >= minX && d.x <= maxX && d.y >= minY && d.y <= maxY)) {
      hits.push("Shanghai & Hourai Mini Dolls");
    }
    if (this.rabbits.some((r) => r.x >= minX && r.x <= maxX && r.y >= minY && r.y <= maxY)) {
      hits.push("Bamboo Forest Lunar Rabbits");
    }
    if (this.myons.some((m) => m.x >= minX && m.x <= maxX && m.y >= minY && m.y <= maxY)) {
      hits.push("Saigyou Myon Half-Phantoms");
    }
    if (this.koi.some((k) => k.x >= minX && k.x <= maxX && k.y >= minY && k.y <= maxY)) {
      hits.push("Misty Lake Tricolor Koi");
    }
    if (this.crows.some((c) => c.x >= minX && c.x <= maxX && c.y >= minY && c.y <= maxY)) {
      hits.push("Youkai Mountain Tengu Crows");
    }
    return hits;
  }

  /** Under-world pass: Misty Lake Koi fish, Wakasagihime ripples, Kappa periscope, and Youkai Mountain crow ground shadows! */
  drawUnderWorld(ctx: CanvasRenderingContext2D, now: number, view: ViewRect, grid: TownGrid): void {
    const ox = grid.originX;
    const maxY = grid.originY + grid.height - 1;
    const t = now * 0.001;

    ctx.save();

    // 1. Swimming Misty Lake Koi Fish
    for (let i = 0; i < this.koi.length; i++) {
      const k = this.koi[i]!;
      const px = (k.x + 0.5 - ox) * TS;
      const py = (maxY - k.y + 0.5) * TS;
      if (px + 20 < view.minX || px - 20 > view.maxX || py + 20 < view.minY || py - 20 > view.maxY) continue;

      const wag = Math.sin(t * 9 + k.phase * 2) * 2.1;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(k.heading);

      // Subtle underwater shimmer ring
      ctx.fillStyle = "#bae6fd";
      ctx.globalAlpha = 0.16;
      ctx.beginPath();
      ctx.ellipse(0, 0, 8, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Tail fin + plump koi body + tricolored accent spot
      ctx.globalAlpha = 0.78;
      ctx.fillStyle = k.accent;
      ctx.beginPath();
      ctx.moveTo(-5, 0);
      ctx.lineTo(-9.5, -2.8 + wag * 0.7);
      ctx.lineTo(-9.5, 2.8 + wag * 0.7);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = k.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, 5.5, 2.4, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = k.accent;
      ctx.fillRect(-1, -1.3, 2.6, 2.2);
      ctx.restore();
    }

    // 2. Wakasagihime Mermaid Ripples + Fin + Musical Note
    if (this.wakasagi.active) {
      const w = this.wakasagi;
      const px = (w.x + 0.5 - ox) * TS;
      const py = (maxY - w.y + 0.5) * TS;
      if (px + 42 >= view.minX && px - 42 <= view.maxX && py + 42 >= view.minY && py - 42 <= view.maxY) {
        const u = w.age / w.dur;
        const env = Math.sin(u * Math.PI);
        // Concentric shimmering mermaid water ripples
        ctx.strokeStyle = "#67e8f9";
        ctx.lineWidth = 1.4;
        for (let ring = 0; ring < 2; ring++) {
          const ru = (u * 1.4 + ring * 0.45) % 1;
          ctx.globalAlpha = (1 - ru) * env * 0.78;
          ctx.beginPath();
          ctx.ellipse(px, py, 6 + ru * 24, 3.5 + ru * 13, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        // Emerging iridescent cyan-teal mermaid fin arc
        if (u > 0.14 && u < 0.86) {
          const finH = Math.sin(((u - 0.14) / 0.72) * Math.PI) * 10;
          ctx.globalAlpha = env * 0.92;
          ctx.fillStyle = "#22d3ee";
          ctx.beginPath();
          ctx.moveTo(px - 7, py + 1);
          ctx.quadraticCurveTo(px, py - finH - 4, px + 7, py + 1);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = "#cffafe";
          ctx.fillRect(Math.round(px - 2), Math.round(py - finH * 0.65), 4, 2);
          // Floating musical note ♪
          ctx.fillStyle = "#fef08a";
          ctx.font = "bold 10px system-ui, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("♪", px + 10, py - finH - 3 - Math.sin(t * 5) * 2);
        }
      }
    }

    // 3. Nitori's Kappa Submarine Periscope!
    if (this.periscope.active) {
      const p = this.periscope;
      const px = (p.x + 0.5 - ox) * TS;
      const py = (maxY - p.y + 0.5) * TS;
      if (px + 36 >= view.minX && px - 36 <= view.maxX && py + 36 >= view.minY && py - 36 <= view.maxY) {
        const u = p.age / p.dur;
        const rise = u < 0.18 ? u / 0.18 : u > 0.82 ? (1 - u) / 0.18 : 1;
        const h = Math.round(rise * 14);
        const panDir = Math.sin(u * Math.PI * 3) >= 0 ? 1 : -1;

        // Bubbling wake ring
        ctx.strokeStyle = "#e0f2fe";
        ctx.globalAlpha = 0.68 * rise;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(px, py + 1, 9 + Math.sin(t * 7) * 2, 4.5, 0, 0, Math.PI * 2);
        ctx.stroke();

        // Brass/emerald periscope shaft + panning visor head
        ctx.globalAlpha = 0.95;
        ctx.fillStyle = "#15803d";
        ctx.fillRect(Math.round(px - 2), Math.round(py - h), 4, h + 1);
        ctx.fillStyle = "#eab308";
        ctx.fillRect(Math.round(px - 3), Math.round(py - h - 3), 6, 4);
        ctx.fillStyle = "#38bdf8";
        ctx.fillRect(Math.round(px + (panDir > 0 ? 2 : -4)), Math.round(py - h - 2), 2, 2);
      }
    }

    ctx.restore();
  }

  /** Draw a single Y-sorted 16-bit pixel-art Bamboo Forest Lunar Rabbit (single cached blit, zero alloc!). */
  drawSingleRabbit(ctx: CanvasRenderingContext2D, idx: number, now: number, grid: TownGrid): void {
    const r = this.rabbits[idx];
    if (!r) return;
    const sheet = getRabbitSheet();
    const ox = grid.originX;
    const maxY = grid.originY + grid.height - 1;
    const t = now * 0.001;
    const px = (r.x + 0.5 - ox) * TS;
    const py = (maxY - r.y + 0.5) * TS;

    const hopU = r.hopping ? Math.min(1, r.hopAge / r.hopDur) : 0;
    const hopZ = r.hopping ? Math.sin(hopU * Math.PI) * 6.2 : 0;

    // Select expressive 4-frame animation (crouch -> mid-hop leap -> crouch -> idle sit/ear-perk)
    let frame = 0;
    if (r.hopping) {
      frame = hopU < 0.16 || hopU > 0.84 ? 3 : 2;
    } else if (r.fleeHopsLeft > 0 || r.idleLeft < 0.14) {
      frame = 3;
    } else {
      frame = Math.sin(t * 2.4 + r.earPhase) > 0.45 ? 1 : 0;
    }
    const row = r.facingX >= 0 ? 0 : 1;

    // Soft ground shadow (shrinks subtly at hop apex)
    const prevAlpha = ctx.globalAlpha;
    ctx.fillStyle = "#18181b";
    ctx.globalAlpha = 0.25 * (1 - hopZ * 0.04);
    ctx.beginPath();
    ctx.ellipse(px, py + 4.5, 5.2 - hopZ * 0.18, 2.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = prevAlpha;

    const drawX = Math.round(px - RABBIT_W * 0.5);
    const drawY = Math.round(py + 6 - RABBIT_H - hopZ);
    if (sheet) {
      ctx.drawImage(sheet, frame * RABBIT_W, row * RABBIT_H, RABBIT_W, RABBIT_H, drawX, drawY, RABBIT_W, RABBIT_H);
    }

    // Soft alert `!` pill when first startled by the player
    if (this.simTime < r.alertUntil) {
      const prevAlign = ctx.textAlign;
      ctx.fillStyle = "#fef08a";
      ctx.font = "bold 9px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("!", Math.round(px), drawY - 2);
      ctx.textAlign = prevAlign;
    }
  }

  /** Over-world pass (drawn before weather wash): Shanghai & Hourai Dolls, Youkai Mountain Tengu Crow Shadows, and motes! */
  drawOverWorld(ctx: CanvasRenderingContext2D, now: number, view: ViewRect, grid: TownGrid): void {
    const ox = grid.originX;
    const maxY = grid.originY + grid.height - 1;

    ctx.save();

    // 1. High-Altitude Tengu Crow Shadows sweeping across Youkai Mountain paths & rooftops!
    ctx.fillStyle = "#0f172a";
    for (let i = 0; i < this.crows.length; i++) {
      const c = this.crows[i]!;
      const px = (c.x + 0.5 - ox) * TS;
      const py = (maxY - c.y + 0.5) * TS;
      if (px + 34 < view.minX || px - 34 > view.maxX || py + 34 < view.minY || py - 34 > view.maxY) continue;
      const flap = Math.sin(c.flapPhase) * 4;
      const ang = Math.atan2(-c.vy, c.vx);
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(ang);
      ctx.scale(c.scale, c.scale);
      ctx.globalAlpha = 0.17;
      ctx.beginPath();
      ctx.moveTo(10, 0);
      ctx.lineTo(-2, -13 + flap);
      ctx.lineTo(-7, -3);
      ctx.lineTo(-10, 0);
      ctx.lineTo(-7, 3);
      ctx.lineTo(-2, 13 - flap);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // 2. Hovering Miniature Shanghai & Hourai Dolls patrolling Alice's Dollhouse!
    for (let i = 0; i < this.dolls.length; i++) {
      const d = this.dolls[i]!;
      const px = (d.x + 0.5 - ox) * TS;
      const py = (maxY - d.y + 0.5) * TS;
      if (px + 22 < view.minX || px - 22 > view.maxX || py + 24 < view.minY || py - 24 > view.maxY) continue;

      const k = 1 - d.bobZ * 0.02;
      ctx.fillStyle = "#09090b";
      ctx.globalAlpha = 0.24;
      ctx.beginPath();
      ctx.ellipse(px, py + 5, 6.5 * k, 2.6 * k, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      const x = Math.round(px);
      const y = Math.round(py + 4 - d.bobZ);
      drawDoll(ctx, i, x, y, d.vx, d.saluting, now);
      if (d.saluting && Math.floor(now / 2600) % 2 === i) this.dollSays(ctx, DOLL_SAYS[i]!, x, y - 28);
    }

    // 3. Ambient micro-motes (rabbit hop dust & doll pixie sparkles)
    for (let i = 0; i < MAX_MOTES; i++) {
      const m = this.motes[i]!;
      if (!m.active) continue;
      if (m.px + 6 < view.minX || m.px - 6 > view.maxX || m.py + 6 < view.minY || m.py - 6 > view.maxY) continue;
      ctx.globalAlpha = Math.max(0, 1 - m.age / m.maxAge) * 0.82;
      ctx.fillStyle = m.color;
      ctx.fillRect(Math.round(m.px), Math.round(m.py), m.size, m.size);
    }

    ctx.restore();
  }

  private dollSays(ctx: CanvasRenderingContext2D, text: string, x: number, y: number): void {
    ctx.font = "700 6px ui-monospace, Menlo, monospace";
    ctx.textAlign = "center";
    const w = Math.ceil(ctx.measureText(text).width) + 8;
    ctx.fillStyle = "#3a2430";
    ctx.fillRect(x - w / 2 - 0.5, y - 7.5, w + 1, 11);
    ctx.fillRect(x - 1.5, y + 3, 3, 3);
    ctx.fillStyle = "#f8f0dc";
    ctx.fillRect(x - w / 2, y - 7, w, 10);
    ctx.fillRect(x - 1, y + 3, 2, 2);
    ctx.fillStyle = "#3a2430";
    ctx.fillText(text, x, y);
  }

  /** Luminous over-weather pass: Glowing Myon Half-Phantoms + Night highlights for Lake Cameos! */
  drawGlowOverWorld(ctx: CanvasRenderingContext2D, now: number, view: ViewRect, grid: TownGrid): void {
    const ox = grid.originX;
    const maxY = grid.originY + grid.height - 1;
    const t = now * 0.001;

    ctx.save();
    for (let i = 0; i < this.myons.length; i++) {
      const m = this.myons[i]!;
      const px = (m.x + 0.5 - ox) * TS;
      const py = (maxY - m.y + 0.5) * TS - m.alt - Math.sin(t * 2.8 + m.phase) * 3.5;
      if (px + 20 < view.minX || px - 20 > view.maxX || py + 20 < view.minY || py - 20 > view.maxY) continue;

      // Exact backward trailing vector (-velocity in screen space)
      const dirSign = m.speed >= 0 ? 1 : -1;
      const tailX = Math.sin(m.angle) * dirSign * 9.5;
      const tailY = Math.cos(m.angle) * dirSign * 6.5;
      const tLen = Math.hypot(tailX, tailY) || 1;
      const perpX = (-tailY / tLen) * (m.size * 0.55);
      const perpY = (tailX / tLen) * (m.size * 0.55);
      const pulse = 0.72 + 0.22 * Math.sin(t * 3.6 + m.phase);

      // Soft outer spectral aura
      ctx.fillStyle = "#bae6fd";
      ctx.globalAlpha = pulse * 0.36;
      ctx.beginPath();
      ctx.arc(px, py, m.size * 1.85, 0, Math.PI * 2);
      ctx.fill();

      // Undulating half-phantom tail perpendicular to velocity
      ctx.fillStyle = "#e0f2fe";
      ctx.globalAlpha = pulse * 0.88;
      ctx.beginPath();
      ctx.moveTo(px + perpX, py + perpY);
      ctx.quadraticCurveTo(px + tailX * 0.55 + perpX * 0.35, py + tailY * 0.55 + perpY * 0.35, px + tailX, py + tailY);
      ctx.quadraticCurveTo(px + tailX * 0.45 - perpX * 0.35, py + tailY * 0.45 - perpY * 0.35, px - perpX, py - perpY);
      ctx.closePath();
      ctx.fill();

      // Crisp pale-mint core + cyan rim so Myon pops cleanly in Day, Snow, Scarlet & Night!
      ctx.fillStyle = "#f0fdfa";
      ctx.globalAlpha = pulse;
      ctx.beginPath();
      ctx.arc(px, py, m.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#38bdf8";
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Subtle luminous lens glint for Periscope & musical glint for Wakasagihime so they remain readable at Night!
    if (this.periscope.active) {
      const p = this.periscope;
      const px = (p.x + 0.5 - ox) * TS;
      const py = (maxY - p.y + 0.5) * TS;
      if (px + 24 >= view.minX && px - 24 <= view.maxX && py + 24 >= view.minY && py - 24 <= view.maxY) {
        const u = p.age / p.dur;
        const rise = u < 0.18 ? u / 0.18 : u > 0.82 ? (1 - u) / 0.18 : 1;
        const h = Math.round(rise * 14);
        const panDir = Math.sin(u * Math.PI * 3) >= 0 ? 1 : -1;
        ctx.globalAlpha = 0.72 * rise;
        ctx.fillStyle = "#7dd3fc";
        ctx.fillRect(Math.round(px + (panDir > 0 ? 2 : -4)), Math.round(py - h - 2), 2, 2);
      }
    }
    if (this.wakasagi.active) {
      const w = this.wakasagi;
      const px = (w.x + 0.5 - ox) * TS;
      const py = (maxY - w.y + 0.5) * TS;
      if (px + 30 >= view.minX && px - 30 <= view.maxX && py + 30 >= view.minY && py - 30 <= view.maxY) {
        const u = w.age / w.dur;
        if (u > 0.16 && u < 0.84) {
          const finH = Math.sin(((u - 0.14) / 0.72) * Math.PI) * 10;
          ctx.globalAlpha = 0.88 * Math.sin(u * Math.PI);
          ctx.fillStyle = "#fef08a";
          ctx.font = "bold 10px system-ui, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText("♪", px + 10, py - finH - 3 - Math.sin(t * 5) * 2);
        }
      }
    }

    ctx.restore();
  }
}
