/**
 * How rides handle (`drive.ts`). Free movement with weight, instead of the tile by tile walk. Everything runs on the
 * fixed step and nothing else, so it can be tested without a browser.
 */
import { Ride, rideSpec, type RideSpec } from "../shared/rides";

export interface DriveWorld {
  /** Can somebody stand here? */
  land(x: number, y: number): boolean;
  /** Water, its banks, and the rails of bridges. */
  water(x: number, y: number): boolean;
  /** Frozen, and there is only so much steering one can do. */
  ice?(x: number, y: number): boolean;
  /** A sixth of the usual weight. */
  light?: boolean;
}

export const enum DriveEvent {
  /** Hit something at speed. */
  Bump,
  Bounce,
  /** The trick went off. `power` says how well. */
  Launch,
  /** Too much steam. */
  Burst,
  /** Off the land, or back on it. */
  OverWater,
  Ashore,
  /** Stopped over water. */
  Sink,
  /** Genjii has remembered something. */
  Story,
  /** Unzan has let fly. */
  Punch,
}

/** After this many bounces in a row the orb has had enough. */
export const TILT = 9;
/** Half a body. Less than half a tile, so that one-tile gaps can be ridden through. */
const BODY = 0.3;
const SHOULDER = 0.2;
/** Slower than this over water and a broom comes down. */
const HOVER = 3;
export const STEAM_GREEN: readonly [number, number] = [0.76, 0.97];
export const STEAM_LIMIT = 1.08;

export class Drive {
  x = 0;
  y = 0;
  vx = 0;
  vy = 0;
  /** 0 to 1, or a little over for steam. */
  charge = 0;
  /** Seconds left of a dash or a jet. */
  boost = 0;
  /** Seconds before it listens again. */
  stall = 0;
  /** Bounces in a row. */
  combo = 0;
  power = 0;
  overWater = false;
  private slow = 0;
  private air = 0;
  private sinceBounce = 9;
  readonly events: DriveEvent[] = [];

  get speed(): number {
    return Math.hypot(this.vx, this.vy);
  }

  /** Still rolling, still charging, still smoking. */
  get active(): boolean {
    return this.speed > 0.05 || this.charge > 0 || this.stall > 0 || this.boost > 0;
  }

  /** How much of the motion is sideways to where it points, in tiles a second. */
  slide = 0;

  start(x: number, y: number, vx = 0, vy = 0): void {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
  }

  stop(): void {
    this.vx = this.vy = this.charge = this.boost = this.stall = this.combo = this.slide = this.air = this.slow = 0;
    this.overWater = false;
  }

  /** `ix, iy`: where the keys point. `fx, fy`: which way the rider faces. `hold`: the trick key. */
  step(dt: number, ride: number, ix: number, iy: number, fx: number, fy: number, hold: boolean, world: DriveWorld, haste = 1): void {
    const solid = rideSpec(ride);
    const ice = world.ice?.(this.x, this.y) ?? false;
    const spec: RideSpec = world.light ? { ...solid, top: 5.4, accel: 5, grip: 0.7, brake: 0.45, bounce: 0.75 } : ice ? { ...solid, grip: solid.grip * 0.12, brake: solid.brake * 0.1, accel: solid.accel * 0.55, bounce: Math.max(solid.bounce, 0.6) } : solid;
    this.events.length = 0;
    this.boost = Math.max(0, this.boost - dt);
    this.stall = Math.max(0, this.stall - dt);
    this.air = Math.max(0, this.air - dt);
    this.sinceBounce += dt;
    if (this.sinceBounce > 1.6) this.combo = 0;
    if (this.stall > 0) ix = iy = 0;
    const len = Math.hypot(ix, iy);
    if (len > 0) {
      ix /= len;
      iy /= len;
    }
    const swims = spec.swim !== undefined;
    const swimming = swims && this.overWater;
    this.trick(dt, ride, len > 0 ? ix : fx, len > 0 ? iy : fy, hold);

    let top = (swimming ? spec.swim! : spec.top) * haste;
    if (this.charge > 0 && ride !== Ride.Scooter) top *= 0.45;
    if (this.stall > 0) top = 0;
    const loose = this.boost > 0;
    if (len > 0 && loose && spec.zigzag) {
      const v = this.speed;
      this.vx = ix * v;
      this.vy = iy * v;
      this.slide = 0;
    } else if (len > 0) {
      const along = this.vx * ix + this.vy * iy;
      let sx = this.vx - along * ix;
      let sy = this.vy - along * iy;
      const keep = Math.exp(-(loose ? 1.6 : spec.grip) * dt);
      sx *= keep;
      sy *= keep;
      const next = along < top ? Math.min(top, along + (swimming ? 12 : spec.accel) * dt) : loose ? along : Math.max(top, along - (2.2 + spec.grip * 0.7) * dt);
      this.vx = ix * next + sx;
      this.vy = iy * next + sy;
      this.slide = Math.hypot(sx, sy);
    } else {
      const drag = loose ? 0.5 : this.stall > 0 ? 7 : this.overWater ? (swims ? 1.6 : 0.9) : this.combo > 0 ? 0.3 : spec.brake;
      const k = Math.exp(-drag * dt);
      this.vx *= k;
      this.vy *= k;
      this.slide = 0;
      if (this.speed < 0.12) this.vx = this.vy = 0;
    }
    this.move(dt, spec, world);

    const wet = !world.land(this.x, this.y) && world.water(this.x, this.y);
    if (wet !== this.overWater) {
      this.overWater = wet;
      this.events.push(wet ? DriveEvent.OverWater : DriveEvent.Ashore);
      if (!wet) this.air = 0.7;
    }
    this.slow = wet && !swims && this.speed < HOVER ? this.slow + dt : 0;
    if (this.slow > 0.22) {
      this.slow = 0;
      this.events.push(DriveEvent.Sink);
    }
  }

  private told = false;

  private trick(dt: number, ride: number, dx: number, dy: number, hold: boolean): void {
    if (ride === Ride.Genjii && !this.overWater) {
      if (hold && !this.told) this.events.push(DriveEvent.Story);
      this.told = hold;
      this.charge = 0;
      return;
    }
    if (hold && this.stall <= 0 && this.boost <= 0) {
      this.charge += dt / (ride === Ride.Scooter ? 1.25 : 0.75);
      if (ride !== Ride.Scooter) this.charge = Math.min(1, this.charge);
      else if (this.charge >= STEAM_LIMIT) {
        this.charge = 0;
        this.stall = 1.5;
        this.events.push(DriveEvent.Burst);
      }
      return;
    }
    if (this.charge <= 0) return;
    const c = this.charge;
    this.charge = 0;
    if (c < 0.12 || this.stall > 0) return;
    let v: number;
    if (ride === Ride.Scooter) {
      const green = c >= STEAM_GREEN[0] && c <= STEAM_GREEN[1];
      this.power = green ? 1 : c * 0.6;
      v = green ? 15.5 : 7.5 + c * 3.5;
      this.boost = green ? 0.85 : 0.3 + c * 0.2;
    } else {
      this.power = c;
      v = ride === Ride.Feet ? 5 + c * 2.8 : ride === Ride.Orb ? 7 + c * 7 : ride === Ride.Barrow || ride === Ride.Bowl ? 7 + c * 3 : ride === Ride.Motorcycle ? 11 + c * 6 : 8 + c * 6;
      this.boost = ride === Ride.Feet ? 0.22 : ride === Ride.Orb ? 0.4 : 0.3 + c * 0.7;
    }
    if (ride === Ride.Unzan) {
      // The fist is a flight, and flights are not ours
      this.boost = 0;
      this.events.push(DriveEvent.Punch);
      return;
    }
    const n = Math.hypot(dx, dy) || 1;
    this.vx = (dx / n) * v;
    this.vy = (dy / n) * v;
    this.events.push(DriveEvent.Launch);
  }

  /** Water is a wall, unless we are already flying. */
  private free(x: number, y: number, spec: RideSpec, world: DriveWorld): boolean {
    if (world.land(x, y)) return true;
    return spec.water && (spec.swim !== undefined || this.boost > 0 || this.air > 0 || this.overWater) && world.water(x, y);
  }

  private move(dt: number, spec: RideSpec, world: DriveWorld): void {
    const n = Math.max(1, Math.ceil((this.speed * dt) / 0.15));
    const h = dt / n;
    for (let i = 0; i < n; i++) {
      this.axis(this.vx * h, 0, spec, world);
      this.axis(0, this.vy * h, spec, world);
    }
  }

  private axis(dx: number, dy: number, spec: RideSpec, world: DriveWorld): void {
    if (dx === 0 && dy === 0) return;
    const nx = this.x + dx;
    const ny = this.y + dy;
    const ex = nx + Math.sign(dx) * BODY;
    const ey = ny + Math.sign(dy) * BODY;
    const px = dx ? 0 : SHOULDER;
    const py = dx ? SHOULDER : 0;
    const a = this.free(ex + px, ey + py, spec, world);
    const b = this.free(ex - px, ey - py, spec, world);
    if (a && b) {
      this.x = nx;
      this.y = ny;
      return;
    }
    if (a || b) {
      // Clipped a corner: slip round it rather than stop dead
      const s = (a ? 1 : -1) * Math.min(0.06, Math.abs(dx + dy));
      if (this.free(this.x + px * Math.sign(s) + Math.sign(px * s) * BODY, this.y + py * Math.sign(s) + Math.sign(py * s) * BODY, spec, world)) {
        if (dx) this.y += s;
        else this.x += s;
        return;
      }
    }
    const v = Math.abs(dx ? this.vx : this.vy);
    const back = v > 1.6 ? -(this.combo >= TILT ? Math.min(0.7, spec.bounce) : spec.bounce) : 0;
    if (spec.bounce > 1 && v > 1.6) {
      const lim = spec.cap - 2.5;
      const k = Math.min(1, lim / (v * Math.abs(back)));
      if (dx) this.vx *= back * k;
      else this.vy *= back * k;
      // A pinball goes on for a while whatever the keys say
      this.boost = Math.max(this.boost, 0.16);
      this.combo++;
      this.sinceBounce = 0;
      this.power = Math.min(1, v / 12);
      this.events.push(DriveEvent.Bounce);
      return;
    }
    if (v > 4.5) {
      this.power = Math.min(1, v / 14);
      this.events.push(DriveEvent.Bump);
      this.boost = 0;
    }
    if (dx) this.vx *= back;
    else this.vy *= back;
  }
}
